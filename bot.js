import { randomInt, randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import {
  ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType, Client, EmbedBuilder,
  Events, GatewayIntentBits, MessageFlags, ModalBuilder, Partials, PermissionFlagsBits,
  StringSelectMenuBuilder, TextInputBuilder, TextInputStyle,
} from 'discord.js';
import { characterKey, characterProfile, searchCharacters } from './characters.js';

const config = {
  guild: process.env.DISCORD_GUILD_ID || '1569797746016264223',
  member: '1580949435524063413',
  names: '1580975559805116416',
  characters: '1580975479031206159',
  raids: '1580975602918228008',
  tickets: '1580975954623209574',
  classes: '1581122746086199418',
  announcements: '1581122859596513371',
  ticketCategory: '1581123148760223754',
  raidCategory: '1581123267538976820',
};
const classes = [
  ['Spiritmaster', '1580948782235783178', '🌪️'],
  ['Ranger', '1580948739256881212', '🏹'],
  ['Assassin', '1580948525003313314', '🗡️'],
  ['Cleric', '1580948475233960028', '❤️'],
  ['Chanter', '1580948428186451978', '🎶'],
  ['Sorcerer', '1580948313992200373', '🔮'],
  ['Gladiator', '1580948248716120286', '⚔️'],
  ['Templar', '1580946514799497216', '🛡️'],
  ['Brawler', '1580954811631800451', '🥊'],
];
const token = process.env.DISCORD_TOKEN;
if (!token) throw new Error('DISCORD_TOKEN is required');

mkdirSync('data', { recursive: true });
const db = new DatabaseSync('data/raidstatic.sqlite');
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS records (
    kind TEXT NOT NULL, id TEXT NOT NULL, value TEXT NOT NULL, PRIMARY KEY (kind, id)
  );
`);
const select = db.prepare('SELECT value FROM records WHERE kind = ? AND id = ?');
const list = db.prepare('SELECT id, value FROM records WHERE kind = ?');
const upsert = db.prepare('INSERT OR REPLACE INTO records VALUES (?, ?, ?)');
const remove = db.prepare('DELETE FROM records WHERE kind = ? AND id = ?');
const get = (kind, id) => JSON.parse(select.get(kind, id)?.value ?? 'null');
const all = kind => list.all(kind).map(record => ({ ...JSON.parse(record.value), id: record.id }));
const save = (kind, id, value) => upsert.run(kind, id, JSON.stringify(value));

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages, GatewayIntentBits.GuildMessageReactions],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction, Partials.User],
  allowedMentions: { parse: [] },
});
const row = (...components) => new ActionRowBuilder().addComponents(components);
const button = (id, label, style = ButtonStyle.Secondary) =>
  new ButtonBuilder().setCustomId(id).setLabel(label).setStyle(style);
const embed = (title, description) => new EmbedBuilder()
  .setColor(0x4478a8).setTitle(title).setDescription(description);
const onlyMe = MessageFlags.Ephemeral;
const isAdmin = interaction => interaction.memberPermissions?.has(PermissionFlagsBits.Administrator);
const isMember = interaction => interaction.member.roles.cache?.has(config.member)
  || interaction.member.roles.includes?.(config.member) || isAdmin(interaction);
const emojiKey = emoji => emoji.replace(/\uFE0F/g, '');
const panelIds = ['names', 'characters', 'raids', 'tickets', 'classes'];
const searches = new Map();
let queue = Promise.resolve();

function serialized(work) {
  const result = queue.then(work);
  queue = result.catch(() => {});
  return result;
}

function panel(key) {
  switch (key) {
    case 'names': return {
      embeds: [embed('Discord naming convention', 'Set your server nickname to `IngameName[ServerTag] | Class`.\nExample: `risay29[PHE] | Cleric`.')],
    };
    case 'characters': return {
      embeds: [embed('Character linking', 'Link one AION 2 Global character to create or join raids.')],
      components: [row(button('character:search', 'Link or change character', ButtonStyle.Primary),
        button('character:unlink', 'Unlink character'))],
    };
    case 'raids': return {
      embeds: [embed('AION 2 raids', 'Select a raid to create a group.')],
      components: [row(new StringSelectMenuBuilder().setCustomId(`raid:new:${randomUUID()}`)
        .setPlaceholder('Select a raid').addOptions({ label: 'Ludra', value: 'ludra' }))],
    };
    case 'tickets': return {
      embeds: [embed('Tickets', 'Open a private ticket to contact the server team.')],
      components: [row(button('ticket:new', 'Open ticket', ButtonStyle.Primary))],
    };
    case 'classes': return {
      embeds: [embed('Class roles', classes.map(([name, , emoji]) => `${emoji} ${name}`).join('\n'))],
    };
  }
}

async function fetchChannel(guild, id) {
  try {
    return await guild.channels.fetch(id, { force: true });
  } catch (error) {
    if (error.code === 10003) return null;
    throw error;
  }
}

async function ensureMessage(channel, messageId, payload) {
  if (messageId) {
    try {
      return await channel.messages.fetch({ message: messageId, force: true });
    } catch (error) {
      if (error.code !== 10008) throw error;
    }
  }
  return channel.send(payload);
}

function channelName(name, fallback) {
  return name.normalize('NFKC').toLowerCase().trim().replace(/\s+/gu, '-')
    .replace(/[^\p{L}\p{N}_-]/gu, '').slice(0, 100) || fallback;
}

function raidMembership(userId, type) {
  return all('raid').find(raid => (!type || raid.type === type)
    && raid.participants.some(person => person.userId === userId));
}

function raidMessage(raid) {
  const people = raid.participants.map((person, index) => {
    const emoji = classes.find(([name]) => name.toLowerCase() === person.className.toLowerCase()
      || (name === 'Spiritmaster' && person.className.toLowerCase() === 'elementalist'))?.[2] || '❔';
    const cp = person.cp == null ? '' : ` - ${new Intl.NumberFormat('en', {
      notation: 'compact', maximumFractionDigits: 1,
    }).format(person.cp).toLowerCase()}${person.cached ? ' (last known)' : ''}`;
    return `${index + 1}. ${person.name} ${emoji}${cp}${person.userId === raid.leader ? ' · Leader' : ''}`;
  });
  return {
    embeds: [embed(raid.title, [raid.description, `**Players (${people.length}/10)**\n${people.join('\n')}`]
      .filter(Boolean).join('\n\n'))],
    components: [row(button('raid:join', 'Join', ButtonStyle.Success), button('raid:leave', 'Leave'),
      button('raid:manage', 'Remove player'), button('raid:confirm-close', 'Close group', ButtonStyle.Danger))],
  };
}

async function refreshRaid(channel, raid) {
  const payload = raidMessage(raid);
  const message = await ensureMessage(channel, raid.messageId, payload);
  if (message.id !== raid.messageId) {
    raid.messageId = message.id;
    save('raid', channel.id, raid);
  } else {
    await message.edit(payload);
  }
}

async function participant(userId) {
  const linked = get('character', userId);
  let latest;
  try {
    latest = await characterProfile(linked);
  } catch (error) {
    console.warn('Combat Power refresh failed:', error.message);
  }
  const cached = latest?.cp == null && linked.cp != null;
  const character = latest ? { ...latest, cp: latest.cp ?? linked.cp } : linked;
  save('character', userId, character);
  const { name, className, cp } = character;
  return { userId, name, className, cp, cached };
}

async function closeChannel(channel, kind) {
  await channel.delete();
  remove.run(kind, channel.id);
}

const ticketMessage = {
  embeds: [embed('Private ticket', 'Describe your request here. The server team can see this channel.')],
  components: [row(button('ticket:close', 'Close ticket', ButtonStyle.Danger))],
};

async function removeParticipant(channel, raid, userId, banned) {
  raid.participants = raid.participants.filter(person => person.userId !== userId);
  if (!raid.participants.length) return closeChannel(channel, 'raid');
  if (banned) raid.bans[userId] = Date.now() + 60 * 60 * 1000;
  if (raid.leader === userId) raid.leader = raid.participants[randomInt(raid.participants.length)].userId;
  save('raid', channel.id, raid);
  await refreshRaid(channel, raid);
}

function showRaidForm(interaction) {
  return interaction.showModal(new ModalBuilder().setCustomId('raid:create').setTitle('Create Ludra group')
    .addComponents(
      row(new TextInputBuilder().setCustomId('name').setLabel('Group name')
        .setStyle(TextInputStyle.Short).setMaxLength(100).setRequired(false)),
      row(new TextInputBuilder().setCustomId('description').setLabel('Description')
        .setStyle(TextInputStyle.Paragraph).setMaxLength(1200).setRequired(false)),
    ));
}

function searchPage(sessionId, search, page) {
  const choices = search.results.slice(page * 25, (page + 1) * 25);
  const pages = Math.ceil(search.results.length / 25);
  return {
    content: `Select your character (page ${page + 1}/${pages}).${search.partial ? ' Some regions were unavailable.' : ''}`,
    components: [row(new StringSelectMenuBuilder().setCustomId(`character:pick:${sessionId}`)
      .addOptions(choices.map((choice, index) => ({
        label: choice.name.slice(0, 100),
        description: `${choice.server ?? choice.serverId} · ${choice.region.toUpperCase()}`.slice(0, 100),
        value: String(page * 25 + index),
      })))),
    row(button(`character:page:${sessionId}:${page - 1}`, 'Previous').setDisabled(page === 0),
      button(`character:page:${sessionId}:${page + 1}`, 'Next').setDisabled(page + 1 >= pages))],
  };
}

async function handle(interaction) {
  const { customId, guild, channel, user } = interaction;
  const reply = (content, components = []) => interaction.editReply({ content, components });
  if (customId === 'character:query') {
    const keyword = interaction.fields.getTextInputValue('name').trim();
    if (!keyword) return reply('Enter a character name.');
    const search = await searchCharacters(keyword);
    console.info(`Character search: ${search.results.length} matches, partial=${search.partial}`);
    if (!search.results.length) return reply(search.partial
      ? 'No matches in the available regions. Some regions could not be searched.'
      : 'No characters found.');
    for (const [id, session] of searches) {
      if (session.expires < Date.now() || session.userId === user.id) searches.delete(id);
    }
    const id = randomUUID();
    const session = { ...search, userId: user.id, expires: Date.now() + 10 * 60 * 1000 };
    searches.set(id, session);
    return interaction.editReply(searchPage(id, session, 0));
  }
  if (customId.startsWith('character:page:') || customId.startsWith('character:pick:')) {
    const [, action, id, page] = customId.split(':');
    const search = searches.get(id);
    if (!search || search.userId !== user.id || search.expires < Date.now()) {
      console.info('Character selection rejected: search expired or unavailable');
      return reply('This search has expired. Start a new search.');
    }
    if (action === 'page') return interaction.editReply(searchPage(id, search, Number(page)));
    if (raidMembership(user.id)) {
      console.info('Character link rejected: active raid membership');
      return reply('Leave your raid groups before changing your character.');
    }
    const choice = search.results[Number(interaction.values[0])];
    if (!choice) return reply('This selection is invalid.');
    if (all('character').some(character => character.id !== user.id
      && characterKey({ ...character, id: character.characterId }) === characterKey(choice))) {
      console.info('Character link rejected: already linked to another Discord account');
      return reply('This character is already linked to another Discord account.');
    }
    const profile = await characterProfile(choice);
    save('character', user.id, { ...profile, characterId: profile.id });
    searches.delete(id);
    console.info('Character linked successfully');
    return reply(`Linked **${profile.name}** (${profile.className}, ${profile.server ?? profile.region}).`);
  }
  if (customId === 'character:unlink') {
    if (raidMembership(user.id)) return reply('Leave your raid groups before unlinking.');
    remove.run('character', user.id);
    return reply('Your character link has been removed.');
  }
  if (customId === 'ticket:new') {
    const open = all('ticket').filter(ticket => ticket.owner === user.id);
    if (open.length >= 3) return reply(`You already have three open tickets: ${open.map(ticket => `<#${ticket.id}>`).join(', ')}.`);
    const permissions = PermissionFlagsBits;
    const ticket = await guild.channels.create({
      name: channelName(user.username, 'ticket'), type: ChannelType.GuildText,
      parent: config.ticketCategory,
      permissionOverwrites: [
        { id: guild.id, deny: [permissions.ViewChannel] },
        { id: user.id, allow: [permissions.ViewChannel, permissions.SendMessages,
          permissions.ReadMessageHistory, permissions.AttachFiles] },
        { id: client.user.id, allow: [permissions.ViewChannel, permissions.SendMessages,
          permissions.ReadMessageHistory, permissions.ManageChannels] },
      ],
    });
    save('ticket', ticket.id, { owner: user.id });
    const message = await ticket.send(ticketMessage);
    save('ticket', ticket.id, { owner: user.id, messageId: message.id });
    return reply(`Ticket opened: <#${ticket.id}>.`);
  }
  if (customId === 'ticket:close') {
    const ticket = get('ticket', channel.id);
    if (!ticket || (ticket.owner !== user.id && !isAdmin(interaction))) return reply('You cannot close this ticket.');
    await reply('Closing ticket…');
    return closeChannel(channel, 'ticket');
  }
  if (customId === 'raid:create') {
    if (!get('character', user.id)) return reply('Link a character first.');
    if (raidMembership(user.id, 'ludra')) return reply('You are already in a Ludra group.');
    const name = interaction.fields.getTextInputValue('name').trim() || user.username;
    const description = interaction.fields.getTextInputValue('description').trim();
    const leader = await participant(user.id);
    const raidChannel = await guild.channels.create({
      name: channelName(name, 'ludra'), type: ChannelType.GuildText, parent: config.raidCategory,
      permissionOverwrites: [
        { id: guild.id, deny: [PermissionFlagsBits.ViewChannel] },
        { id: config.member, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages,
          PermissionFlagsBits.ReadMessageHistory] },
        { id: client.user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages,
          PermissionFlagsBits.ReadMessageHistory, PermissionFlagsBits.ManageChannels] },
      ],
    });
    const raid = { type: 'ludra', title: name, description, leader: user.id, participants: [leader], bans: {} };
    save('raid', raidChannel.id, raid);
    await refreshRaid(raidChannel, raid);
    await announce(guild, raidChannel, raid);
    return reply(`Group created: <#${raidChannel.id}>.`);
  }
  if (!customId.startsWith('raid:')) return;
  const raid = get('raid', channel.id);
  if (!raid) return reply('This raid group is no longer active.');
  const enrolled = raid.participants.some(person => person.userId === user.id);
  if (customId === 'raid:join') {
    if (!get('character', user.id)) return reply('Link a character first.');
    if (raidMembership(user.id, raid.type)) return reply('You are already in a Ludra group.');
    if ((raid.bans[user.id] ?? 0) > Date.now()) return reply('You cannot rejoin this group yet after being removed.');
    if (raid.participants.length >= 10) return reply('This group is full.');
    raid.participants.push(await participant(user.id));
    save('raid', channel.id, raid);
    await refreshRaid(channel, raid);
    return reply('You joined the group.');
  }
  if (customId === 'raid:leave') {
    if (!enrolled) return reply('You are not in this group.');
    if (raid.participants.length === 1) {
      await reply('Closing the empty group…');
      return removeParticipant(channel, raid, user.id, false);
    }
    await removeParticipant(channel, raid, user.id, false);
    return reply('You left the group.');
  }
  if (raid.leader !== user.id && !isAdmin(interaction)) return reply('Only the leader or an admin can do that.');
  if (customId === 'raid:manage') {
    const targets = raid.participants.filter(person => person.userId !== user.id);
    if (!targets.length) return reply('There are no other players to remove.');
    return reply('Select a player to remove:', [row(new StringSelectMenuBuilder().setCustomId('raid:remove')
      .addOptions(targets.map(person => ({ label: person.name.slice(0, 100), value: person.userId }))))]);
  }
  if (customId === 'raid:remove') {
    const target = interaction.values[0];
    if (target === user.id || !raid.participants.some(person => person.userId === target)) {
      return reply('That player cannot be removed.');
    }
    if (raid.participants.length === 1) {
      await reply('Closing the empty group…');
      return removeParticipant(channel, raid, target, true);
    }
    await removeParticipant(channel, raid, target, true);
    return reply('Player removed. They can rejoin this group in one hour.');
  }
  if (customId === 'raid:confirm-close') return reply('Delete this group and its channel?', [
    row(button('raid:close', 'Delete group', ButtonStyle.Danger)),
  ]);
  if (customId === 'raid:close') {
    await reply('Closing group…');
    return closeChannel(channel, 'raid');
  }
}

async function announce(guild, channel, raid) {
  if (raid.announcementId) return;
  const announcements = await fetchChannel(guild, config.announcements);
  const message = await announcements.send({ embeds: [embed(`Ludra · ${raid.title}`, [
    raid.description, `Leader: <@${raid.leader}>\nGroup channel: <#${channel.id}>`,
  ].filter(Boolean).join('\n\n'))] });
  raid.announcementId = message.id;
  save('raid', channel.id, raid);
}

client.on(Events.InteractionCreate, async interaction => {
  if (interaction.guildId !== config.guild || !interaction.customId) return;
  const id = interaction.customId;
  if (!/^(raid|character|ticket):/.test(id)) return;
  try {
    if (!id.startsWith('ticket:') && !isMember(interaction)) {
      if (id.startsWith('character:')) {
        console.info('Character interaction rejected: missing Member role');
      }
      return await interaction.reply({ content: 'You need the Member role to use this feature.', flags: onlyMe });
    }
    if (interaction.isStringSelectMenu() && (id === 'raid:new' || id.startsWith('raid:new:'))) {
      await showRaidForm(interaction);
      // Replace the select with a fresh ID so Discord clears its previous selection.
      await interaction.message.edit({ components: panel('raids').components }).catch(error => {
        console.error('Could not reset the raid selector:', error);
      });
      return;
    }
    if (id === 'character:search') return await interaction.showModal(new ModalBuilder()
      .setCustomId('character:query').setTitle('Find your AION 2 character')
      .addComponents(row(new TextInputBuilder().setCustomId('name').setLabel('Character name')
        .setStyle(TextInputStyle.Short).setMinLength(2).setMaxLength(32))));
    if (id.startsWith('character:page:') || id.startsWith('character:pick:')) await interaction.deferUpdate();
    else await interaction.deferReply({ flags: onlyMe });
    await serialized(() => handle(interaction));
  } catch (error) {
    console.error(`Interaction ${id} failed:`, error);
    const content = 'This action could not be completed. Please try again or contact an admin.';
    if (interaction.deferred || interaction.replied) {
      await interaction.editReply({ content, components: [] }).catch(console.error);
    } else {
      await interaction.reply({ content, flags: onlyMe }).catch(console.error);
    }
  }
});

async function syncClassReaction(reaction, user, added) {
  if (user.bot || user.id === client.user.id || reaction.message.guildId !== config.guild
    || reaction.message.id !== get('panel', 'classes')?.messageId) return;
  const selected = classes.find(([, , emoji]) => emojiKey(emoji) === emojiKey(reaction.emoji.name || ''));
  if (!selected) return;
  const guild = reaction.message.guild;
  const member = await guild.members.fetch({ user: user.id, force: true });
  const [, roleId] = selected;
  if (!added) {
    if (member.roles.cache.has(roleId)) await member.roles.remove(roleId);
    return;
  }
  if (!member.roles.cache.has(config.member) && !member.permissions.has(PermissionFlagsBits.Administrator)) return;
  const oldRoles = classes.map(([, id]) => id).filter(id => id !== roleId && member.roles.cache.has(id));
  if (oldRoles.length) await member.roles.remove(oldRoles);
  await member.roles.add(roleId);
  const message = await reaction.message.fetch();
  for (const other of message.reactions.cache.values()) {
    if (emojiKey(other.emoji.name || '') !== emojiKey(selected[2])
      && classes.some(([, , emoji]) => emojiKey(emoji) === emojiKey(other.emoji.name || ''))) {
      await other.users.remove(user.id).catch(error => {
        if (error.code !== 10014 && error.code !== 10008) throw error;
      });
    }
  }
}

client.on(Events.MessageReactionAdd, (reaction, user) =>
  serialized(() => syncClassReaction(reaction, user, true)).catch(console.error));
client.on(Events.MessageReactionRemove, (reaction, user) =>
  serialized(() => syncClassReaction(reaction, user, false)).catch(console.error));
client.on(Events.ChannelDelete, channel => {
  if (channel.guildId !== config.guild) return;
  serialized(() => {
    remove.run('raid', channel.id);
    remove.run('ticket', channel.id);
  }).catch(console.error);
});
client.on(Events.GuildMemberRemove, member => {
  if (member.guild.id !== config.guild) return;
  serialized(async () => {
    for (const raid of all('raid').filter(group => group.participants.some(person => person.userId === member.id))) {
      const channel = await fetchChannel(member.guild, raid.id);
      if (!channel) remove.run('raid', raid.id);
      else await removeParticipant(channel, raid, member.id, false);
    }
  }).catch(console.error);
});

client.once(Events.ClientReady, () => {
  serialized(async () => {
    const guild = await client.guilds.fetch(config.guild);
    for (const key of panelIds) {
      const channel = await fetchChannel(guild, config[key]);
      if (!channel?.isTextBased()) throw new Error(`Invalid or missing panel channel: ${key}`);
      const publicPanel = key === 'names' || key === 'tickets';
      await channel.permissionOverwrites.edit(guild.id, { ViewChannel: publicPanel, SendMessages: false });
      await channel.permissionOverwrites.edit(config.member, {
        ViewChannel: true, SendMessages: false,
        ...(key === 'classes' ? { AddReactions: true, ReadMessageHistory: true } : {}),
      });
      const message = await ensureMessage(channel, get('panel', key)?.messageId, panel(key));
      save('panel', key, { messageId: message.id });
      if (key === 'classes') {
        for (const [, , emoji] of classes) await message.react(emoji);
      }
    }
    for (const ticket of all('ticket')) {
      const channel = await fetchChannel(guild, ticket.id);
      if (!channel) remove.run('ticket', ticket.id);
      else {
        const message = await ensureMessage(channel, ticket.messageId, ticketMessage);
        save('ticket', ticket.id, { owner: ticket.owner, messageId: message.id });
      }
    }
    for (const raid of all('raid')) {
      const channel = await fetchChannel(guild, raid.id);
      if (!channel) {
        remove.run('raid', raid.id);
        continue;
      }
      const participants = await Promise.all(raid.participants.map(async person => {
        try {
          await guild.members.fetch({ user: person.userId, force: true });
          return person;
        } catch (error) {
          if (error.code === 10007) return null;
          throw error;
        }
      }));
      raid.participants = participants.filter(Boolean);
      if (!raid.participants.length) {
        await closeChannel(channel, 'raid');
        continue;
      }
      if (!raid.participants.some(person => person.userId === raid.leader)) {
        raid.leader = raid.participants[randomInt(raid.participants.length)].userId;
      }
      save('raid', channel.id, raid);
      await refreshRaid(channel, raid);
      await announce(guild, channel, raid);
    }
    console.log(`RaidStatic ready in ${guild.name}`);
  }).catch(error => {
    console.error('Startup failed:', error);
    process.exit(1);
  });
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => {
    client.destroy();
    db.close();
    process.exit(0);
  });
}
await client.login(token);
