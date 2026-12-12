# RaidStatic

Discord-Bot für Ludra-Raids, Charakterverknüpfungen, Klassenrollen und private Tickets. Die Anforderungen stehen in [spezifikation.md](spezifikation.md).

## Start auf dem VPS

1. In der Discord-Anwendung unter **Bot** den **Server Members Intent** aktivieren. Der Bot braucht **Manage Channels**, **Manage Roles**, **Manage Messages**, **View Channel**, **Send Messages**, **Embed Links**, **Read Message History** und **Add Reactions**. Seine höchste Rolle muss über den Klassenrollen liegen. Er braucht Zugriff auf die konfigurierten Channels und Kategorien.
2. `.env.example` nach `.env` kopieren und den Bot-Token eintragen. Die Discord-IDs in `bot.js` gehören zum vorgesehenen Server.
3. `docker compose up -d --build` ausführen. Die Startmeldungen stehen unter `docker compose logs -f raidstatic`.

Der Bot setzt die Zugriffsregeln für seine Panel-Channels und für neu erstellte Gruppen- und Ticket-Channels. Die übrigen Serverbereiche und der Ankündigungskanal werden über die vorhandenen Discord-Berechtigungen verwaltet. Das Team vergibt die Member-Rolle manuell.

SQLite liegt im Compose-Volume `raidstatic-data`. Einen Bot-Prozess pro Server und Datenbank betreiben.
