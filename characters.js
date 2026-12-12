const regions = ['eu', 'nae', 'naw', 'la', 'as'];

async function request(base, parameters) {
  const url = new URL(base);
  url.search = new URLSearchParams(parameters);
  const response = await fetch(url, { signal: AbortSignal.timeout(6000) });
  if (!response.ok) throw new Error(`NCSOFT returned HTTP ${response.status}`);
  return response.json();
}

async function searchRegion(keyword, region) {
  const results = [];
  let page = 1;
  let lastPage;
  do {
    const data = await request('https://api-search.plaync.com/aion2global/search/v2/character', {
      keyword, region, localeInfo: 'en-US', page, size: 25,
    });
    if (!Array.isArray(data.list)) throw new Error('Invalid character search response');
    for (const item of data.list) {
      if (!item.characterId || !item.serverId || typeof item.name !== 'string') continue;
      results.push({
        region: item.region || region,
        serverId: String(item.serverId),
        id: decodeURIComponent(item.characterId),
        name: item.name.replace(/<\/?strong>/gi, ''),
        server: item.serverName,
      });
    }
    lastPage = Number(data.pagination?.endPage ?? page);
    page++;
  } while (page <= lastPage);
  return results;
}

export function characterKey(character) {
  return JSON.stringify([character.region, character.serverId, character.id]);
}

export async function searchCharacters(keyword) {
  const searches = await Promise.allSettled(regions.map(region => searchRegion(keyword, region)));
  const completed = searches.filter(result => result.status === 'fulfilled');
  if (!completed.length) throw new Error('All regions failed character search');
  const results = completed.flatMap(result => result.value);
  return {
    results: [...new Map(results.map(character => [characterKey(character), character])).values()],
    partial: completed.length !== regions.length,
  };
}

export async function characterProfile(character) {
  const { profile } = await request('https://aion2.plaync.com/api/character/info', {
    region: character.region, lang: 'en-US', serverId: character.serverId, characterId: character.id,
  });
  if (!profile?.characterName || !profile.className) throw new Error('Missing character profile');
  return {
    ...character,
    name: profile.characterName,
    className: profile.className,
    cp: typeof profile.combatPower === 'number' && Number.isFinite(profile.combatPower)
      ? profile.combatPower : null,
  };
}
