# RaidStatic – Spezifikation

Stand: 12. Dezember 2026 · Abnahme bestätigt · NCSOFT-Suche und CP für EU live geprüft

## Projektziel

Ein Discord-Bot für die Serververwaltung und die Planung von Raids in AION 2. Die Teilnehmerliste zeigt NCSOFTs offiziellen Combat-Power-Wert (CP) aus der NCSOFT-Webschnittstelle. [Shugo.gg](https://shugo.gg/de) zeigt denselben Wert auf seiner Website und bietet laut [Shugo.gg-FAQ](https://shugo.gg/faq) keine öffentliche API.

## Ausgangspunkte aus idee.md

| Stichpunkt | In den Fragerunden zu klären |
| --- | --- |
| Reaction Roles | Welche Rollen Mitglieder wo wählen können und wie die Auswahl funktioniert. |
| Ticketsystem und persistente Nachricht im Ticket-Channel | Wo das Ticket geöffnet wird, welche Nachricht dauerhaft verfügbar sein soll und wie ein Ticket abläuft. |
| Rolle für Ticketbearbeiter | Welche Personen Tickets sehen, übernehmen, bearbeiten und schließen dürfen. |
| „namen convention Chat“ | Was benannt werden soll und wie die Namenskonvention aussieht. |
| „ludra raid creator“ | Welche Raids und Abläufe im ersten Release unterstützt werden sollen. |

## Geplante Fragerunden

1. Zielgruppe, Umfang und typische Abläufe
2. Raid-Erstellung, Anmeldung, Gruppeneinteilung und Änderungen
3. Charakterzuordnung, Shugo.gg und Kampfkraft
4. Rollenvergabe, Tickets und Namenskonvention
5. Berechtigungen, Konfiguration, Datenhaltung und Betrieb
6. Konkrete Abnahmeszenarien und Prüfung auf Implementierungsreife

Die Fragen der nächsten Runde bauen auf den Antworten der vorherigen auf. Bestätigte Regeln werden im jeweiligen Abschnitt festgehalten. Offene Punkte bleiben als Fragen sichtbar. Für jeden Ablauf sollen am Ende Auslöser, berechtigte Rollen, erwartetes Verhalten und relevante Sonderfälle beschrieben sein.

## Runde 1 – Zielgruppe und erster Release

1. **Einsatzbereich.** Soll der Bot zunächst nur auf eurem Discord-Server laufen oder sollen mehrere Server ihn unabhängig voneinander einrichten können? Wer richtet ihn bei euch ein und wer organisiert die Raids?

bot soll nur auf einem discord server laufen. bot wird von mir eingerichtet, jeder soll in der lage sein einen raidgruppe erstellen zu können, dafür einen raid panel creator der dann ein channel created

2. **Umfang zum Start.** Was muss im ersten Release funktionieren: Raidplaner, Reaction Roles, Ticketsystem und Namenskonvention? Was kann später kommen?

alles soll funktionieren

3. **Raid aus Spielersicht.** Wie läuft ein typischer Ludra-Raid heute ab, vom Ankündigen bis zur fertigen Gruppe? Wer legt ihn an, wie melden sich Spieler an und wer entscheidet über die Besetzung? Soll der erste Release ausschließlich Ludra unterstützen?

also: ein aion2 panel für raids, einfach dropdown mit den raids, aber bisher nur ludra raid in EUW global release da. jeder kann eine gruppe erstellen, leute können dann im neu erstellen channel der eine mitgliederliste liste hat als
embed sich mit einem button sign uppen und sich wieder aus gruppe leaven mit leave button.

4. **Serververwaltung.** Was meint „namen convention Chat“ konkret: Discord-Anzeigenamen, Channelnamen, Ticketnamen oder etwas anderes? Was ist ein typischer Grund, aus dem jemand ein Ticket eröffnet?

ein chat wo keiner was schreiben kann und wo dann steht wie man sein namen setzen soll. beispiel: ingamename[servertag] | Rolle also -> risay29[PHE] | Cleric
einfach ein embed text wo erklärt wird wie man sich benennen soll

5. **Kampfkraft.** Was soll der Bot mit den CP aus Shugo.gg konkret tun? Sollen sie zum Beispiel der Raidleitung bei der Auswahl helfen, auf der Anmeldung sichtbar sein oder die Teilnahme automatisch beeinflussen? Falls dafür erst der Raidablauf feststehen muss, bleibt der Punkt für Runde 3 offen.

ja genau wenn ein raidgruppe offen ist und man sich da eintragen möchte, soll dein character in der liste auftauchen mit rolle und cp aufgelistet.
am besten auch gute emojis für die unterschiedlichen rollen

also sowas wie:

1. risay29 [herzemoji] - 247k
so in der art

### Festgehaltene Anforderungen

- Der Bot läuft auf einem Discord-Server und wird vom Projektinhaber eingerichtet. Der erste Release umfasst Raidplaner, Reaction Roles, Tickets und den Kanal zur Namenskonvention.
- Raidgruppen entstehen über ein AION-2-Raidpanel mit Dropdown. Ludra ist der erste Raid im Dropdown. Jedes Mitglied kann eine Gruppe erstellen. Der Bot erstellt für jede Gruppe einen eigenen Channel.
- Im Gruppenchannel erscheint ein Embed mit der Mitgliederliste und Buttons zum Anmelden und Verlassen. Ein Eintrag zeigt Charaktername, Rollenemoji und Kampfkraft von Shugo.gg, beispielsweise `1. risay29 ❤️ - 247k`.
- Die Namenskonvention steht als Embed in einem schreibgeschützten Infokanal. Das Beispiel lautet `risay29[PHE] | Cleric`, nach dem Muster `Ingamename[Servertag] | Rolle`.
- Der typische Ticketanlass bleibt für Runde 4 offen. Charakterzuordnung, CP-Aktualisierung und Umgang mit fehlenden Shugo.gg-Daten folgen in Runde 3.

## Runde 2 – Ludra-Gruppen erstellen und verwalten

1. **Gruppe anlegen.** Soll die Wahl von Ludra im Dropdown sofort einen Channel erstellen oder zuerst ein Formular öffnen? Welche Angaben sind Pflicht, etwa Termin, Gruppenname oder Beschreibung? Soll der Ersteller direkt in der Teilnehmerliste stehen?

der ersteller soll direkt in der liste stehen, ein formular soll öffnen, wo angaben gemacht werden kann: Termin eher nicht, gruppenname und beschreibung optional angeben

2. **Termin oder spontane Gruppe.** Soll der Raidplaner sowohl spontane Gruppen als auch geplante Termine unterstützen? Falls es Termine gibt, darf der Ersteller Zeitpunkt und Zeitzone nachträglich ändern und sollen Teilnehmer bei Änderungen benachrichtigt werden?

im chat clear termin aushandeln also egal.

3. **Channel und Sichtbarkeit.** In welcher Discord-Kategorie sollen Gruppenchannels landen und wie sollen sie heißen? Wer soll sie sehen, darin schreiben und sich anmelden dürfen? Soll eine neue Gruppe zusätzlich in einem Ankündigungskanal erscheinen?

in der Kategorie: Ludra-Raids

4. **Plätze und Rollen.** Wie viele Plätze soll eine Ludra-Gruppe haben? Gibt es feste Plätze für Rollen, frei einstellbare Vorgaben oder eine gemeinsame Liste nach Anmeldereihenfolge? Welche Rollen sollen im Embed unterscheidbar sein, zum Beispiel Klassen wie Cleric oder Aufgaben wie Heiler, Tank und DPS? Welche Emojis passen für euch?

wähl die emojis selber aus, und jede rolle soll ein emoji haben, haben folgende klassen: tank, magier, ranger, chanter, cleric, spiritmaster und brawler

5. **Volle Gruppe.** Was soll beim Klick auf „Anmelden“ passieren, wenn die Gruppe oder die passende Rolle voll ist? Falls es eine Warteliste geben soll, wird beim Verlassen automatisch nachgerückt oder entscheidet der Ersteller?

einfach halten sowas brauchen wir nicht, wenn voll dann voll wenn einer rausgeht kann einer dann rein mit button click, und alle slots sollen rollenunabhängig sein, jede gruppe entscheidet was sie mitnehmen möchten

6. **Kampfkraft und Aufnahme.** Reicht die Anzeige der CP in der Liste oder braucht Ludra ein Mindestlimit? Falls es ein Limit gibt, gilt es für alle Gruppen gleich oder legt es der Ersteller fest? Soll der Anmeldebutton direkt einen Platz vergeben oder kann der Ersteller Anmeldungen bestätigen?

der button soll slot sofort füllen, die CP soll einfach in der liste mitangezeigt werden

7. **Mehrere Gruppen.** Darf ein Mitglied mehrere Gruppen gleichzeitig erstellen und sich parallel in mehreren Gruppen anmelden? Soll es eine Begrenzung geben, etwa eine aktive Gruppe pro Ersteller oder keine Doppelanmeldung für denselben Termin?

termine haben wir ja nicht, und ja man soll sich jedem raid nur einmal anmelden können sprich wenn man ludra hardmode gruppe ist kann man in keine zweite rein oder eine erstellen, aber hier wichtig wenn es später
mehrere raids gibt, es soll raid spezifisch gezählt werden.

8. **Verwaltung und Ende.** Wer darf Termine ändern, Anmeldungen stoppen, Teilnehmer entfernen oder eine Gruppe auflösen? Was passiert, wenn der Ersteller die Gruppe verlässt? Soll der Channel nach Absage oder nach dem Raid bestehen bleiben, archiviert oder automatisch gelöscht werden?

termine gibt es nicht, der gruppencreator soll leute entfernen können, wenn der ersteller die gruppe verlässt soll automatisch random eine andere person leader werden und die gruppe weiter bestehen bleiben.
irgendwann wenn der raid fertig ist, ist der lead verantwortlich den raid channel zu schließen.

### Festgehaltene Anforderungen

- Die Raid-Auswahl öffnet ein Formular mit optionalem Gruppennamen und optionaler Beschreibung. Der Bot legt den Channel in der Kategorie `Ludra-Raids` an und trägt den Ersteller direkt als Teilnehmer und Leader ein. Die Gruppe vereinbart ihren Termin im Channel.
- Ein Klick auf „Anmelden“ belegt sofort einen freien Platz. Alle Plätze stehen jeder Klasse offen. Sobald jemand austritt, kann sich ein anderes Mitglied anmelden. Die CP werden in der Liste angezeigt.
- Pro Raid darf ein Mitglied gleichzeitig genau einer Gruppe angehören. Eine bestehende Mitgliedschaft sperrt auch das Erstellen einer weiteren Gruppe für denselben Raid. Andere Raids werden separat gezählt.
- Der aktuelle Leader kann Teilnehmer entfernen und ist für das Schließen des Channels verantwortlich. Tritt der Leader aus, wählt der Bot zufällig einen der übrigen Teilnehmer als Nachfolger.
- Klassenemojis für den ersten Entwurf: Templar 🛡️, Gladiator ⚔️, Magier 🔮, Ranger 🏹, Chanter 🎶, Cleric ❤️, Spiritmaster 👻, Brawler 🥊.

### Rückfragen zu Runde 2

1. **Gruppengröße.** Wie viele Plätze hat eine Ludra-Hardmode-Gruppe einschließlich Leader? Soll die Größe für jede Gruppe dieses Raids fest vorgegeben sein?

ludra raids haben 10 slots

2. **Raid und Schwierigkeitsgrad.** Soll das Dropdown zunächst „Ludra (Hardmode)“ anzeigen? Falls später „Ludra (Normal)“ hinzukommt, darf dieselbe Person gleichzeitig in je einer Normal- und Hardmode-Gruppe sein?

ludra gibt es in easy normal und hard, aber man hat jede woche nur ein ticket für eins davon, also man erstellt eine ludra gruppe und schreibt im titel dann hardmode rein oder so, da ist jeder lead selber verantwortlich richtiges
wording zu benutzen

3. **Channelname.** Welchen Namen bekommt der Channel, wenn das optionale Feld leer bleibt? Sollen mehrere Gruppen denselben Namen haben dürfen oder soll der Bot eine laufende Nummer ergänzen, etwa `ludra-hm-01`?

bei leerem namen ist der name des channels einfach der discord name von dem ersteller

4. **Zugang zum Channel.** Sollen alle Servermitglieder den Channel sehen und darin schreiben können, oder ist das Schreiben auf angemeldete Teilnehmer beschränkt? Braucht es zusätzlich eine Meldung in einem Ankündigungskanal?

neu erstellte raid gruppen können in einem announcement channel angekündigt werden, schreiben soll jeder in dem channel für absprache und so

5. **Entfernen und Wiederbeitritt.** Darf sich eine vom Leader entfernte Person sofort wieder über „Anmelden“ eintragen oder soll sie für diese Gruppe gesperrt werden? Darf der Leader die Aufnahme auch bei freien Plätzen vorübergehend schließen?

aufnahme schließen funktion gibt es nicht. anmelden bis jeder slot belegt ist und fertig. wenn person entfernt wird soll die person eine sperre haben für diese ludra gruppe von 1 stunde

6. **Letzter Teilnehmer.** Was soll passieren, wenn der Leader als letzte Person auf „Verlassen“ klickt? Soll der Bot den leeren Channel automatisch schließen oder soll der Leader ihn vorher ausdrücklich schließen?

der leader soll eine funktion haben den channel komplett schließen zu können falls gruppe aufgelöst wurde oder der raid fertig wurde

7. **Gruppe schließen.** Soll ein „Gruppe schließen“-Button mit Bestätigung den Channel löschen oder als schreibgeschütztes Archiv behalten? Darf der Leader auch eine noch laufende Gruppe auflösen? Sind nach dem Schließen alle Mitglieder wieder für eine neue Gruppe desselben Raids frei?

ja wenn leader auf den button clickt wird channel gelöscht und alle mitglieder freigegeben für neue raid gruppen

8. **Leader verlässt den Discord-Server.** Soll der Bot in diesem Fall dieselbe zufällige Übergabe auslösen wie beim Klick auf „Verlassen“? Dürfen Moderatoren eine verwaiste Raidgruppe übernehmen oder schließen?

ja auch da zufällig einen neuen leader, rollen mit admin perms können so oder so alle raid gruppen schließen und leute aus gruppe entfernen können etc

### Entscheidungen aus den Rückfragen

- Ludra hat zehn Plätze einschließlich Leader. Im Dropdown gibt es einen Eintrag „Ludra“. Den Schwierigkeitsgrad (Easy, Normal oder Hard) gibt der Leader bei Bedarf im Titel an. Alle Ludra-Gruppen zählen gemeinsam für die Regel „höchstens eine aktive Gruppe pro Mitglied und Raid“.
- Ohne optionalen Gruppennamen verwendet der Bot den Discord-Namen des Erstellers als Grundlage für den Channelnamen. Alle Servermitglieder dürfen den Gruppenchannel zur Absprache nutzen.
- Anmeldungen bleiben möglich, solange ein Platz frei ist. Entfernte Teilnehmer können sich eine Stunde lang in genau dieser Gruppe nicht wieder anmelden.
- Der Leader kann die Gruppe per Button auflösen oder nach dem Raid schließen. Der Bot löscht den Channel und gibt alle Teilnehmer für neue Gruppen frei. Bei einem Serveraustritt des Leaders greift dieselbe zufällige Nachfolge wie beim Verlassen über den Button, sofern Teilnehmer übrig sind.
- Mitglieder mit Discord-Administratorberechtigung können sämtliche Raidgruppen schließen und Teilnehmer daraus entfernen.

### Letzte Entscheidungen zum Raidablauf

1. **Letzter Teilnehmer.** Soll der Channel automatisch gelöscht werden, wenn der letzte Teilnehmer „Verlassen“ klickt oder den Discord-Server verlässt? Eine alternative Regel wäre, „Verlassen“ für den letzten Teilnehmer zu sperren und ihm „Gruppe schließen“ anzubieten. Für einen Serveraustritt braucht es dann weiterhin eine Regel.

wenn die letze person die gruppe verlässt kann der channel gelöscht werden, bei server leave soll gruppe auch weg wenn da keiner mehr drin ist der den lead bekommen kann

2. **Ankündigungen.** Soll jede neue Gruppe automatisch in einem bei der Einrichtung festgelegten Channel angekündigt werden, sofern einer konfiguriert ist, oder soll der Leader beim Erstellen auswählen, ob sie angekündigt wird? Reicht eine Nachricht mit Link zum Gruppenchannel?

es gibt ein announce channel, wenn man im panel einen raid erstellt ludra auswählt formular ausfüllt soll automatisch mit den infos bei announce chat, der channel verlinkt werden und die infos, das wars

## Runde 3 – Charakterzuordnung und Combat Power

1. **Charakter finden.** Soll der Bot Name und Server aus dem Discord-Anzeigenamen `risay29[PHE] | Cleric` lesen, eine einmalige Verknüpfung über ein Formular anbieten oder den Charakter bei jeder Anmeldung abfragen? Falls du bereits einen API-Zugang oder eine Dokumentation von Shugo.gg hast, reicht ein Link oder der Name des Endpunkts. Zugangsdaten bleiben außerhalb dieser Datei.

am besten verlinkt man seinen discord mit einem shugo.gg character, dafür einen channel mit einem panel wo man das machen kann. man geht da auf den button character verlinken, sucht dann sein account aus,
das speichert der bot persistent auf datenbank. beim anmelden in gruppen soll cp neu gefetched werden, weil cp etwas ist was sich immer ändert.

2. **Mehrere Charaktere.** Soll pro Discord-Mitglied ein Charakter hinterlegt sein oder sollen Spieler mehrere speichern und beim Anmelden einen auswählen können? Falls mehrere möglich sind, darf man den Charakter einer bestehenden Anmeldung wechseln, ohne den Platz freizugeben?

ein character pro discord account

3. **Klasse für das Emoji.** Welche Angabe hat Vorrang, falls Shugo.gg, Discord-Anzeigename und eine per Reaction Role gewählte Klasse voneinander abweichen? Wie sollen Spielklassen wie Templar auf eure Anzeigenamen wie „Tank“ abgebildet werden, sofern die Namen abweichen?

sorry ich wollte für jede klasse einen emoji, und verlinken tut man mit dem panel also besteht dieses genannte problem garnicht, tank war die falsche bezeichnung, ich meinte templar und gladiator

4. **Kein eindeutiger Treffer.** Was passiert, wenn der Anzeigename das Format verfehlt oder Shugo.gg keinen eindeutigen Charakter findet? Soll der Bot vor dem Erstellen oder Anmelden eine Korrektur verlangen, eine Trefferauswahl anbieten oder vorläufig einen Platz ohne bestätigte Charakterdaten vergeben?

da wir mit dem panel selber eingeben und uns rauspicken besteht dieses problem nicht, jeder muss seinen discord mit einem character verlinken damit es überhaupt möglich ist sich in raid gruppen eintragen zu lassen

5. **Kampfkraft aktualisieren.** Reicht der CP-Wert vom Moment der Anmeldung bis zum Schließen der Gruppe, oder soll der Bot ihn währenddessen aktualisieren? Falls aktualisiert wird, soll der Leader das auslösen oder soll es automatisch passieren?

beim anmelden in eine gruppe soll die cp davor gefetcht werden damit in der liste die aktuellste CP wert steht für den überblick

6. **Shugo.gg vorübergehend nicht erreichbar.** Soll der Bot die Anmeldung mit dem letzten bekannten CP-Wert oder mit „CP unbekannt“ zulassen, oder soll der Nutzer es später erneut versuchen? Soll beim Erstellen einer Gruppe dieselbe Regel gelten, da der Leader direkt eingetragen wird?

genau einfach mit letzter bekannter cp eintragen lassen dann. da wir ein panel haben sollte ingamename und emoji etc trotzdem funktionieren, nur cp vlt nicht wenn zu der anmeldezeit shugo.gg nicht reagiert hat bei seiner API

### Festgehaltene Anforderungen

- Der Bot löscht die Raidgruppe und ihren Channel, sobald der letzte Teilnehmer die Gruppe oder den Discord-Server verlässt.
- Jede neu erstellte Gruppe wird automatisch im eingerichteten Ankündigungskanal mit den Gruppeninfos und einem Link zum Gruppenchannel angekündigt.
- Ein eigener Discord-Channel enthält ein Panel mit dem Button „Charakter verlinken“. Das Mitglied sucht dort einen Shugo.gg-Charakter und wählt ihn aus. Der Bot speichert dauerhaft genau einen Charakter pro Discord-Konto in der Datenbank.
- Raidteilnehmer brauchen eine gültige Charakterverknüpfung. Das Raid-Embed verwendet den Namen und das Klassenemoji des verknüpften Charakters. Templar und Gladiator erhalten je ein eigenes Emoji.
- Vor jeder Anmeldung fragt der Bot die aktuellen CP ab. Scheitert der Abruf, verwendet er den zuletzt bekannten Wert. Name und Klassenemoji bleiben aus den gespeicherten Charakterdaten verfügbar.

### Rückfragen zu Runde 3

1. **Charaktersuche.** Soll das Panel nur Charaktere aus eurer AION-2-Region suchen? Wie sollen Treffer mit gleichem Namen angezeigt werden? Vorschlag für die Auswahl ist `Charaktername · Server · Klasse`. Falls ein Shugo.gg-API-Endpunkt oder eine Dokumentation schon feststeht, kannst du den Link hier ergänzen.

wir suchen auf global alle server, also ja wenn man verlinkt sollen alle treffer aufgelistet sein und man wählt dann eins aus

2. **Doppelte Verknüpfung.** Darf derselbe Spielcharakter mit mehreren Discord-Konten verknüpft sein? Reicht das Auswählen eines Suchtreffers als Nachweis oder soll ein Teammitglied die Zuordnung bestätigen können?

nachweis braucht man nicht und ein character darf maximal auf einen discord acc verknüpft sein

3. **Charakter wechseln.** Sollen Mitglieder ihre Verknüpfung selbst ändern oder entfernen können? Falls ja, soll das auch während einer aktiven Raid-Anmeldung möglich sein, und welcher Charakter steht dann in der Liste?

ja die sollen wechseln können oder entfernen, aber nur dann wenn der jetzige character nirgendwo eingetragen ist in einer gruppe, die sollen verlassen und danach character entfernen

4. **Ersteller und erster Abruf.** Soll der Bot beim Erstellen einer Gruppe dieselbe Verknüpfung und denselben CP-Abruf verlangen wie beim Anmelden? Falls noch kein letzter CP-Wert gespeichert ist und Shugo.gg ausfällt, darf der Charakter mit „CP unbekannt“ in die Liste? Soll ein älterer angezeigter Wert erkennbar sein?

genau falls was ausfällt ohne cp anzeige rein

## Runde 4 – Rollenvergabe, Tickets und Namenskonvention

1. **Reaction Roles.** Welche Discord-Rollen sollen Mitglieder selbst wählen können, etwa Klasse, Spielserver oder Benachrichtigungen? Sollen mehrere Rollen pro Kategorie möglich sein oder ersetzt eine neue Auswahl die bisherige? Sollen dafür Emoji-Reaktionen, Buttons oder ein Dropdown verwendet werden?

emoji reaction roles, und ja es sollen nur die klassen so verteilt werden, sprich wenn man cleric auswählt und später auf das andere emoji reagiert soll die alte reaction auf cleric entfernt werden und die neue klasse emoji reagiert werden
und die cleric rolle soll weg und die neue rolle soll zugewiesen werden

2. **Ticket-Panel.** In welchem Channel soll die dauerhafte Nachricht stehen, über die Mitglieder ein Ticket öffnen? Wofür sollen Tickets genutzt werden? Reicht ein „Ticket öffnen“-Button oder braucht ihr Kategorien und ein Eingabefeld für das Anliegen?

genau wir brauchen ein ticket channel wo ticket panel zu sehen ist wo man nicht reinschreiben kann, wir brauchen eine ticket kategorie die nur für admins sichtbar sind wo wir die tickets bearbeiten
ticketname = discord name von der person, tickets sind für allgemeine anliegen und für proof wichtig. ein typ der neu auf den discord joint soll keine channels sehen garnichts, sondern nur ticket panel, und kriegt nach approve von uns eine member rolle mit der er dann den rest des servers sieht, außer admin bereiche

3. **Ticketzugang.** Wer soll ein offenes Ticket lesen und beantworten können? Gibt es eine gemeinsame Bearbeiterrolle oder je Ticketart andere Rollen? Darf ein Mitglied mehrere Tickets gleichzeitig offen haben und sollen Bearbeiter Tickets übernehmen können?

ganz einfach halten, haben admin rollen das reicht, die sollen ticket erstellen die admins sehen eh alle tickets und überall soll auch jeder admin schreiben können, ticket claim etc unnötig

4. **Ticket schließen.** Wer darf schließen? Soll der Ticket-Channel anschließend gelöscht oder archiviert werden? Falls ihr einen Gesprächsverlauf behalten wollt, wer soll Zugriff darauf haben?

ticket schließen der admin der ticketersteller selber mit button im ticket channel selber, tickets sollen gelöscht werden und nicht archiviert

5. **Namenskonvention.** Soll das Embed nur das Muster `Ingamename[Servertag] | Klasse` mit Beispiel erklären oder auch die erlaubten Servertags und Klassen aufzählen? Soll der Bot den Hinweis bei der Einrichtung posten oder soll ein Admin ihn per Befehl veröffentlichen und aktualisieren können?

namensconvention soll einfach ein channel sein wo erklärt wird wie man sich benennen soll hier auf dem discord für mehr klarheit, fertig. es soll ein persistenter embed sein. die namensconvention soll genau wie das ticketpanel ohne die member rolle für jeden sichtbar sein.

### Entscheidungen zu Charakterverknüpfung und Serververwaltung

- Die Charaktersuche umfasst alle Global-Server. Das Mitglied kann alle Suchtreffer einsehen und einen auswählen. Die Auswahl genügt zur Verknüpfung. Derselbe Spielcharakter kann höchstens einem Discord-Konto zugeordnet sein.
- Mitglieder dürfen ihre Verknüpfung ändern oder entfernen, sobald sie in keiner Raidgruppe mehr eingetragen sind.
- Beim CP-Abruf hat ein aktueller Wert Vorrang. Bei einem Ausfall verwendet der Bot den zuletzt bekannten Wert. Fehlt auch dieser, erscheint der Charakter ohne CP-Angabe in der Liste.
- Mitglieder wählen per Emoji-Reaktion genau eine Discord-Klassenrolle. Bei einem Wechsel entfernt der Bot die alte Reaktion und Rolle und vergibt die neu ausgewählte Rolle.
- Der Ticket-Panel-Channel und der Namenshinweis stehen auch neuen Mitgliedern ohne Member-Rolle zur Verfügung. Beide Kanäle sind schreibgeschützt und enthalten eine dauerhafte Bot-Nachricht.
- In der Ticket-Kategorie entstehen Channels für allgemeine Anliegen und Proof. Der Channelname basiert auf dem Discord-Namen des Ticketerstellers. Admins können alle Tickets bearbeiten. Admins und der jeweilige Ticketersteller dürfen den Ticket-Channel per Button löschen.
- Die Freigabe durch das Team vergibt die Member-Rolle. Damit werden die regulären Serverbereiche sichtbar. Adminbereiche bleiben dem Team vorbehalten.

### Offene Entscheidungen vor der Umsetzung

1. **Sichtbarkeit beim Onboarding.** Soll der Ticketersteller seinen eigenen Ticket-Channel sehen und darin schreiben können, während alle anderen Mitglieder ohne Adminrolle nur ihre eigenen Tickets sehen? Ich leite das aus dem Proof-Ablauf und dem Schließen durch den Ticketersteller ab.

ja soll er. jeder ticketersteller sieht nur sein eigenes ticket, admins sehen alle tickets. das wars

2. **Freigabe und Proof.** Soll ein Admin im Ticket einen Button „Member freigeben“ drücken oder vergibt ihr die Member-Rolle manuell? Falls per Button, soll das Ticket für Rückfragen offen bleiben oder direkt gelöscht werden? Reicht ein normales Ticket, in dem das Mitglied den Proof als Nachricht oder Anhang sendet?

mit proof war was anderes gemeint was für dich nicht relevant ist. also einfach ticket ersteller soll ticket erstellen und darin schreiben können und admins schreiben bearbeiten ticket und das wars

3. **Anzahl offener Tickets.** Soll jeder Nutzer höchstens ein offenes Ticket haben und beim erneuten Klick einen Link zu seinem bestehenden Ticket erhalten?

jeder discord acc soll 3 max tickets offen haben können

4. **Klassenreaktion entfernen.** Soll der Bot die Klassenrolle entziehen, wenn jemand seine aktuelle Emoji-Reaktion entfernt, ohne eine neue zu wählen?

ja

5. **Raid erstellen und CP abrufen.** Soll der Raid-Ersteller vor dem Anlegen bereits verknüpft sein und denselben CP-Abruf mit Fallback durchlaufen wie beim normalen Beitritt? Soll ein gespeicherter älterer Wert im Embed eine Kennzeichnung bekommen?

ja und ja, ohne eine character verknüpfung soll raid erstellen und raid beitritt eh nicht möglich sein

## Runde 5 – Einrichtung und Betrieb

1. **Server-Setup.** Welche Channels, Kategorien und Rollen existieren schon? Soll der Bot vorhandene Elemente zugeordnet bekommen oder fehlende Elemente bei der Einrichtung anlegen? Sollen Tickets und Raidverwaltung dieselbe Adminrolle verwenden?

memberrolle: 1580949435524063413
Elementalist: 1580948782235783178
ranger: 1580948739256881212
assasin: 1580948525003313314
cleric: 1580948475233960028
chanter: 1580948428186451978
sorcerer: 1580948313992200373
gladiator: 1580948248716120286
templar: 1580946514799497216
brawler: 1580954811631800451

PANEL kategorie: 1580975334218534942
discord name convention: 1580975559805116416
character bind panel: 1580975479031206159
raid panel: 1580975602918228008
ticket panel: 1580975954623209574

dafür auch die emojis raussuchen und reaction roles

2. **Dauerhafte Panels.** Soll ein Admin die Panels per Setup-Befehl posten und aktualisieren können? Wenn ein Panel gelöscht wird, soll der Bot es beim nächsten Start neu posten oder erst beim nächsten Setup-Befehl?

wenn bot startet automatisch alle panels posten falls die panels nicht mehr da sind

3. **Hosting und Datenbank.** Wo soll der Bot laufen, etwa auf deinem PC, einem VPS oder einem vorhandenen Host? Gibt es Vorgaben für Sprache, Laufzeit oder Datenbank? Raidgruppen, Sperren, Charakterverknüpfungen, CP-Werte und Panel-IDs müssen Neustarts überstehen.

ja habe vps, sprache soll english sein auf discord embeds, die daten sollen bot neustart überleben, geht ja habe ein vps

4. **Shugo.gg-Zugang.** Ein konkreter API-Vertrag ist noch offen. Gibt es bereits eine Dokumentation, einen freigegebenen API-Zugang oder einen Ansprechpartner? Für die Umsetzung müssen Globale Charaktersuche, eindeutige Charakter-ID, Klasse und CP aus der Schnittstelle bestätigt werden. Ein Link genügt.


den link und die api schnittstelle sollst du selbst raussuchen und verifizieren. shugo.gg ist aber eine gute seite wo es gut funktioniert auf der webseite, ob eine api da angeboten wird die man benutzen kann steht noch aus,
haben den bot aber extra so gestaltet das wir nicht zuviele api anfragen senden sondern nur beim character binding und dann nur bei jeder anmeldung. dann spamen wir die api schnittstelle nicht so sehr an

### Entscheidungen aus Runde 5

- Tickets sind allgemeine private Textchannels. Pro Discord-Konto sind bis zu drei gleichzeitig offen. Nur der Ersteller und Admins können das jeweilige Ticket sehen und darin schreiben. Der Schließen-Button löscht den Channel.
- Das Entfernen der aktiven Klassenreaktion entzieht die Klassenrolle. Für die Raid-Anzeige zählt weiterhin die Klasse des verknüpften Charakters.
- Eine Charakterverknüpfung ist Voraussetzung für Erstellung und Beitritt. Bei beiden Aktionen versucht der Bot einen frischen CP-Abruf. Ein gespeicherter Ersatzwert wird als älter gekennzeichnet, etwa `247k (last known)`. Ohne gespeicherten Wert entfällt die CP-Angabe. Datenabrufe erfolgen bei der Verknüpfung und bei diesen Raidaktionen.
- Der Bot läuft auf dem vorhandenen VPS. Discord-Embeds erscheinen auf Englisch. Beim Start stellt der Bot fehlende Panels wieder her. Gespeicherte Nachrichten-IDs verhindern doppelte Panels bei einem normalen Neustart. Raidgruppen, Tickets, Sperren, Verknüpfungen und letzte CP-Werte bleiben erhalten.

### Discord-Konfiguration

| Element | ID |
| --- | --- |
| Member-Rolle | `1580949435524063413` |
| Panel-Kategorie | `1580975334218534942` |
| Namenskonvention | `1580975559805116416` |
| Charakterverknüpfung | `1580975479031206159` |
| Raid-Panel | `1580975602918228008` |
| Ticket-Panel | `1580975954623209574` |

Die Emojis dienen sowohl dem Klassenrollen-Panel als auch der Raid-Anzeige.

| Klasse laut Discord-Konfiguration | Rollen-ID | Emoji |
| --- | --- | --- |
| Spiritmaster | `1580948782235783178` | 🌪️ |
| Ranger | `1580948739256881212` | 🏹 |
| Assassin | `1580948525003313314` | 🗡️ |
| Cleric | `1580948475233960028` | ❤️ |
| Chanter | `1580948428186451978` | 🎶 |
| Sorcerer | `1580948313992200373` | 🔮 |
| Gladiator | `1580948248716120286` | ⚔️ |
| Templar | `1580946514799497216` | 🛡️ |
| Brawler | `1580954811631800451` | 🥊 |

### API-Prüfung

Shugo.gg bestätigt in seiner FAQ, dass keine öffentliche API angeboten wird. Der Changelog bestätigt die globale Charaktersuche der Website und dass die Rangliste NCSOFTs offiziellen CP-Wert verwendet. Die Ergebnisse des direkten NCSOFT-Live-Tests stehen unter „Abschlussentscheidungen und Live-Prüfung“. [Shugo.gg-FAQ](https://shugo.gg/faq) · [Shugo.gg-Changelog](https://shugo.gg/changelog)

## Runde 6 – Letzte Entscheidungen und Abnahme

1. **Datenquelle.** Darf der Bot direkt eine geeignete NCSOFT-Schnittstelle nutzen, wenn sich globale Suche und offizieller CP-Wert darüber verifizieren lassen? Falls kein geeigneter Zugang verfügbar ist, soll der Raidplaner mit manuell hinterlegten Charakterdaten und optionalen CP starten oder bis zur automatischen Anbindung warten?

ja such nach einer api die cp findet

2. **Fehlende Discord-Ziele.** Für Klassenrollen-Panel, Raid-Ankündigungen, Kategorie `Ludra-Raids` und Ticket-Kategorie fehlen noch IDs. Welche Ziele existieren, und welche soll der Bot anlegen? Die Server-ID fehlt ebenfalls. Soll für Ticket- und Raid-Adminfunktionen die Discord-Berechtigung „Administrator“ gelten oder eine bestimmte Rolle?

klassenrollenpanel: 1581122746086199418
announcement: 1581122859596513371
ticket kategorie: 1581123148760223754
ludra raids kategorie: 1581123267538976820



3. **Member-Freigabe.** Soll das Team die Member-Rolle in Discord manuell vergeben? Die letzte Antwort beschreibt ein allgemeines Ticket ohne zusätzlichen Freigabeschritt im Ticket.

genau wird manuell vergeben

4. **Klassenname.** Entspricht eure Discord-Rolle „Elementalist“ dem zuvor genannten „Spiritmaster“? Die Rollen-ID und das Emoji stehen fest, die Zuordnung zum Namen aus der Charakterquelle ist offen.

ja das ist der spiritmaster, nimmt spiritmaster als namen

### Abnahmeszenarien

- Ein neues Mitglied sieht Ticket-Panel und Namenshinweis. Nach dem Öffnen sieht es seinen eigenen Ticket-Channel. Beim vierten gleichzeitig offenen Ticket entsteht kein weiterer Channel. Der Ticketersteller oder ein Admin kann per Button schließen.
- Ein Mitglied reagiert zuerst als Cleric und dann als Ranger. Die Cleric-Reaktion und -Rolle verschwinden. Entfernt es die Ranger-Reaktion, verliert es die Ranger-Rolle.
- Eine Person ohne Verknüpfung kann keine Raidgruppe erstellen oder ihr beitreten. Bei zwei gleichzeitigen Anmeldungen auf den letzten Platz wird genau ein Platz vergeben. Ein bereits für Ludra eingetragenes Mitglied kann keiner zweiten Ludra-Gruppe beitreten.
- Ein entfernter Teilnehmer wird eine Stunde lang für dieselbe Gruppe abgewiesen. Beim Austritt des Leaders übernimmt ein verbleibender Teilnehmer. Geht die letzte Person, wird der Gruppenchannel gelöscht.
- Bei einem fehlgeschlagenen CP-Abruf wird ein vorhandener Wert als `last known` angezeigt. Ohne gespeicherten Wert erscheint der Charakter ohne CP. Nach einem Neustart funktionieren bestehende Panels und Gruppen weiter, und nur fehlende Panels werden neu gepostet.

ja passt so

### Abschlussentscheidungen und Live-Prüfung

- Das Team vergibt die Member-Rolle manuell. Für Adminfunktionen gilt gemäß den bisherigen Antworten die Discord-Berechtigung „Administrator“ als Standard.
- Die folgenden vorhandenen Discord-Ziele werden verwendet. Die Server-ID wird als Deployment-Konfiguration gesetzt.

| Element | ID |
| --- | --- |
| Klassenrollen-Panel | `1581122746086199418` |
| Raid-Ankündigungen | `1581122859596513371` |
| Ticket-Kategorie | `1581123148760223754` |
| Ludra-Raids-Kategorie | `1581123267538976820` |

- **Datenquelle.** Der Bot soll direkt die NCSOFT-Webschnittstelle nutzen. Ein Live-Test der Suche auf `api-search.plaync.com/aion2global/search/v2/character` mit `region=eu` lieferte drei gleichnamige Treffer auf verschiedenen Servern, jeweils mit Charakter-ID und Server-ID. Der passende Aufruf von `aion2.plaync.com/api/character/info` lieferte `profile.characterName = Asulgard`, `profile.className = Ranger` und `profile.combatPower = 326048`.
- **Globale Abdeckung.** Die Implementierung muss die unterstützten Global-Teilregionen und Pagination berücksichtigen. Live getestet wurde die EU-Suche samt Profilabruf. Die übrigen Teilregionen und der Zugriff vom VPS stehen für die technische Abnahme aus. Die Endpunkte wurden als Webschnittstelle verifiziert. Ein offizieller Integrationsvertrag ist nicht belegt. [Community-Dokumentation der Endpunkte](https://github.com/axsddlr/aion2_api/blob/main/docs/API.md)


server ID: 1569797746016264223

## Technische Vorgaben für die Implementierung

- Der Discord-Bot wird in JavaScript geschrieben und läuft mit Node.js.
- Die Implementierung liefert ein `Dockerfile` und eine Docker-Compose-Konfiguration für den Betrieb auf dem vorhandenen VPS.
- Der Discord-Bot-Token und die Serverkonfiguration werden beim Start übergeben. Der Token bleibt außerhalb des Images und des Quellcodes.
- Die Datenbank liegt auf persistentem Speicher. Gespeicherte Raidgruppen, Tickets, Sperren, Charakterverknüpfungen, CP-Werte und Panel-IDs bleiben auch beim Ersetzen des Containers erhalten.
