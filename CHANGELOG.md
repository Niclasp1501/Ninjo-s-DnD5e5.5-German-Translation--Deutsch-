# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [14.2612.1] - 2026-12-30

### Fixed - Verweise auf das Player's Handbook

- Ist das englische Modul *Player's Handbook* aktiv, bleiben Verweise darauf unverändert. Bisher
  wurden sie auch dann auf das SRD umgebogen. Ohne das Modul führen sie weiter ins SRD. Danke an
  vellip für den Hinweis samt Lösung (#8).
- Umgeleitet werden nur noch echte Verweise im Text, keine Kontrollkästchen, Knöpfe und
  Listenzeilen anderer Module. In **Spell Book** standen dadurch nach dem Speichern Zauber doppelt
  auf dem Bogen, und Zauber außerhalb des SRD wurden falsch gezählt. Bereits doppelte Zauber
  müssen einmal von Hand gelöscht werden.

### Changed

- Getestet mit dnd5e 6.1.1 und Babele 2.9.1.
- Der Hinweis auf Patreon im Willkommensfenster und in der README nennt jetzt die Premium-Module.

### Bekannt

- Babele 2.9.1 bricht beim ersten Laden mancher Zauber aus dem *Player's Handbook* ab, sobald
  Spell Book offen war. Speichern tut dann nichts; erneutes Klicken hilft. Das liegt an Babele,
  nicht an diesem Modul.

## [14.2611.3] - 2026-11-28

### Changed - Talente, Gegenstände und Monster wie im SRD 5.2.1

Als dieses Modul entstand, gab es noch kein deutsches SRD, und viele Namen waren eigene
Ableitungen. Jetzt sind sie Kapitel für Kapitel mit dem offiziellen deutschen SRD 5.2.1
abgeglichen.

- Die **Epischen Gaben** heißen „Gabe …“ statt „Gunst …“, etwa **Gabe der Kampffertigkeit** und
  **Gabe des Wahren Blicks**. Dazu **Ringer**, **Zwei-Waffen-Kampf** und **Kampf mit großen Waffen**.
- 86 **Monster** tragen den SRD-Namen, darunter **Gruftschrecken**, **Landhai**, **Teufelchen**,
  **Grauschlick**, **Nachtvettel**, **Todesalb** und **Höllenschlundteufel**.
- Rund 160 **magische Gegenstände**: Zauberstecken heißen **Stab**, die bisherigen Stäbe **Zepter**, dazu **Ioun-Steine**,
  **Henkersschwert**, **Trickbeutel**, **Federfiguren**, **Zauberschriftrollen** und die
  **Heiltränke** mit ihren SRD-Stufen.
- **Ausrüstung**: Werkzeuge in der Einzahl wie **Schmiedewerkzeug**, dazu **Fernrohr**,
  **Flasche**, **Lupe**, **Glefe**, **Kriegspicke** und **Gepolsterte Rüstung**.
- **Herkunft**: **Akolyth**, **Feenblut**, **Unholdisches Erbe**, **Riesische Abstammung**,
  **Angeborene Verstohlenheit**, **Adrenalinrausch** und **Odemwaffe**.

### Changed - Klassenmerkmale wie im SRD 5.2.1

Wie zuvor die Zauber tragen jetzt auch die Klassen- und Unterklassenmerkmale von 2024 die Namen
des deutschen SRD 5.2.1. Danke an squashball für den Hinweis (#7).

- Rund 100 Merkmale sind umbenannt, darunter **Kampfrausch** statt *Wut*, **Tiergestalt** statt
  *Wilde Gestalt*, **Durchschnaufen**, **Tatendrang**, **Göttliche Macht fokussieren**,
  **Raffinierte Aktion**, **Erzfeind**, **Brutaler Hieb** und **Kampfkünste**.
- Die Schauerlichen Anrufungen, die Metamagie-Optionen und die Wahloptionen der Ordnungen und
  Schläge heißen ebenfalls wie im SRD, etwa **Dürstende Klinge**, **Gespiegelter Zauber** und
  **Urschlag**.
- Verweise, Aktivitäten, Effekte, Aufstiegstitel und Tabellenspalten folgen, ebenso die
  Nennungen in den Texten der anderen Merkmale.
- Der Zauber *Arcane Vigor* heißt **Arkane Vitalität** wie im Spielerhandbuch 2024. Im SRD kommt
  er nicht vor.

### Added - dnd5e 6.1.1

- **Elf, Gnom und Tiefling** sind in 6.1.1 je eine Spezies mit wählbarer Abstammung. Die neuen
  Einträge sind deutsch, ebenso die Drakonische Abstammung mit ihren zehn Drachenvorfahren, die
  Länder des Zirkels des Landes, die Elementare Affinität und Selbstwiederherstellung.
- Das Kompendium **Aktive Effekte** ist übersetzt, alle 217 Effekte und ihre Ordner, etwa
  „Vorteil auf Weisheitsrettungswürfe“ oder „Resistenz gegen Feuerschaden“.
- Merkmale binden ihre Teile jetzt als **Aktivitäten** mit eigenem Text ein, zum Beispiel die
  Effekte des Brutalen Hiebs. Diese 65 Texte sind deutsch. Auch die Effekte an Klassen-,
  Spezies- und Gegenstandsmerkmalen werden jetzt übersetzt, nicht erst auf dem Charakterbogen.
- 79 neue Oberflächentexte, darunter Ansehen und Fraktionen, die Antimagie-Region und die
  kurzen Knopftexte im Chat. Unter dnd5e vor 6.1 bleiben die Knöpfe wie bisher.
- Dazu die 13 Gifte von 2014 (etwa Purpurwurmgift und Drowgift) und die Beschwörungen Treuer Hund,
  Flammenkugel und Waffe des Glaubens.

### Fixed - Klassennamen und Zauberbuch

- Im Zauberwirken des Magiers und in drei weiteren Magiermerkmalen stand „Zauberer“, in der
  Quelle der Magie des Zauberers „Hexenmeister“. Beides ist richtiggestellt, und der neue Kasten
  zum Erweitern des Zauberbuchs ist übersetzt.

### Fixed - Drachen, Gesinnungen und Schaden in Monsterbögen

- Die 40 bunten und metallischen Drachen von 2024 heißen wie im SRD: **Ausgewachsener roter
  Drache**, **Junger Golddrache**, **Uralter blauer Drache**, **Roter Drachennestling**. Bisher
  standen fünf Schreibweisen nebeneinander, etwa „Roter Drache (Erwachsen)“ und
  „Rotdrachenjunges“.
- Die Gesinnung der Monster von 2024 ist deutsch, etwa **Chaotisch böse** statt Chaotic Evil.
- In 30 Monstertexten steht **Feuerschaden**, **Hiebschaden** und so weiter statt „Feuer Schaden“.
- Der Barbed Devil heißt **Stachelteufel**.

## [14.2611.2] - 2026-11-23

### Fixed - Reichweiten, die mit der Stufe wachsen

Mit metrischen Längeneinheiten rechnete das Modul in einer Formel jede einzelne Zahl in Meter um.
Aus der Reichweite von *Verschonung der Sterbenden* („15 Fuß, verdoppelt sich mit der Stufe“)
wurde so eine Reichweite, die ab Stufe 5 schrumpfte: 2,7 m statt 9 m. Jetzt wird die ganze Formel
umgerechnet, und die Reichweite wächst wieder auf 9, 18 und 36 m.

### Fixed - „jede Kreatur“ statt „jedes creature“ in Monstertexten

65 Merkmale der Monster von 2024 setzten den englischen Schlüssel ein, etwa beim Odem jedes Drachen:
„jedes creature in einer …“. Dort steht jetzt das deutsche Wort für Kreatur, Gegner, Verbündeten
oder Objekt, mit passendem Artikel.

### Fixed - Umlaute und ß in Überschriften mit Modesto

Journalüberschriften und alle anderen Stellen in der Schrift Modesto Condensed zeigten statt
ß eine Tilde, zum Beispiel „Zur Rei~enden Leine“. Modesto hat keine Umlaute und kein ß. Die
Ersatzschrift Girassol hing bisher nur an einer Liste bekannter Bögen. Jetzt meldet das Modul
Girassol bei Foundry als Teil von Modesto an, nur für Ä, Ö, Ü, ä, ö, ü, ß und Buchstaben mit
Akzent. Damit gilt der Ersatz überall, wo Modesto steht.

### Fixed - Überschriften fremder Fenster bleiben, wie sie sind

Bei deutscher Oberfläche übersetzte das Modul Überschriften wie „Spells“, „Equipment“ oder
„Monster“ in jedem Fenster, auch in denen anderer Module. Das gilt jetzt nur noch im
Inhaltsverzeichnis, in Journalen, in Fenstern von dnd5e und im Kompendium.

### Fixed - Kleinigkeiten

- Die Kompendien von 2014 heißen **Hintergründe**, **Völker** und **Handelsgüter** statt
  Hintergruende, Voelker und Handelsgueter.
- **Passive Wahrnehmung** im Monsterbogen schreibt sich mit einem m.

## [14.2611.1] - 2026-11-16

### Fixed - Alle Zaubernamen der 2024er-Inhalte heißen wie im SRD 5.2.1

147 Zauber aus den Inhalten von 2024 hießen anders als im deutschen SRD 5.2.1, zum
Beispiel *Feuerblitz* statt **Feuerpfeil**, *Nebelgang* statt **Nebelschritt**,
*Ältestenstrahl* statt **Schauriger Strahl** und *Göttlicher Schlag* statt
**Göttliches Niederstrecken**. Das Modul widersprach sich damit selbst, denn die
Regeltexte nannten die Zauber schon richtig.

- Alle 340 Zauber heißen jetzt wie die Zauberüberschriften im SRD. Die einzige Ausnahme
  ist **Arkaner Kraftschub** (*Arcane Vigor*), der im SRD nicht vorkommt.
- Zauber, die im Spielerhandbuch einen Erfinder im Namen tragen, heißen hier wie im SRD
  ohne ihn: **Schwebende Scheibe**, **Fürchterlicher Lachanfall**, **Unwiderstehlicher
  Tanz**. Das ist Absicht, denn diese Inhalte sind das SRD.
- Verweise auf diese Zauber in anderen Einträgen, kursive Nennungen in Texten und die Namen
  der Zaubereffekte und Aktivitäten sind mitgezogen.
- Ebenso die Monsteraktionen **Nebelschritt** und **Baumwandeln**, das **Geisterross** und
  die Zauberlisten von vier Monstern (**Gedanken wahrnehmen**, **Segnen**).
- *Göttlicher Schlag* beim Kleriker bleibt: Das ist das Merkmal *Divine Strike*, nicht der
  Zauber.

Gemeldet von **squashball** in Issue #6, danke.

### Fixed - Letzte englische Texte von dnd5e 6.0.6

Fünf Texte standen noch auf Englisch. Der Tooltip am Passivwert einer Fertigkeit heißt jetzt
**Passivwert Wahrnehmung** bzw. **Passivwert Weisheit (Wahrnehmung)**, die Abschnitte im
Fertigkeits- und Werkzeugfenster **Details zu {Name}**. In der Einstellung zur
Übungsvariante stehen **Spielerhandbuch: fester Bonus** und **Spielleiterhandbuch: Würfel**
mit deutscher Würfelschreibweise (1W4 statt 1d4).

## [14.2610.7] - 2026-10-20

### Fixed - Mönchsstufe statt Mönchsgrad

*Bebende Handfläche* sprach zweimal vom „Mönchsgrad“. Gemeint ist die Klassenstufe, also die
**Mönchsstufe**. „Grad“ gibt es nur bei Zaubern. Dieselbe Verwechslung stand an 16 Stellen im
deutschen Spielerhandbuch und ist dort ebenfalls behoben.

## [14.2610.6] - 2026-10-08

### Changed - Fünf Klassenmerkmale heißen wie im SRD 5.2.1

*Uraltes Wissen* heißt jetzt **Urwissen**, *Angriffe ablenken* **Angriffe umleiten**,
*Energie ablenken* **Energie umleiten**, *Ermächtigte Schläge* **Mächtige Schläge** und
*Sicheres Zielen* **Zielsicher**, wie im SRD und im deutschen Spielerhandbuch. Die Namen der
Aktivitäten und der Fortschrittstitel beim Barbaren sind mitgezogen.

## [14.2610.5] - 2026-10-05

### Fixed - „Utility (kostenloses zauberwirken)“

Lässt ein Merkmal einen Zauber ohne Zauberplatz wirken, legt dnd5e dafür eine zweite
Aktivität an und setzt ihren Namen aus dem Namen der Aktivität und dem Zusatz „Kostenloses
Zauberwirken“ zusammen, den es kleinschreibt. Hatte die Aktivität keinen eigenen Namen, stand
dort der unübersetzte Typ „Utility“, und heraus kam „Utility (kostenloses zauberwirken)“.
Der Typ heißt jetzt **Anwenden**, der Zusatz **kostenlos**, die Aktivität also „Anwenden
(kostenlos)“. Bereits angelegte Aktivitäten behalten ihren alten Namen.

Ebenfalls übersetzt: die Aktionsart „Utility“ und „Utility Wurf“ in der Konfiguration.

## [14.2610.4] - 2026-10-05

### Fixed - „Level“ heißt Stufe oder Grad

An rund 30 Stellen stand noch „Level“ aus der ersten maschinellen Übersetzung. Im Deutschen
hat ein Charakter eine **Stufe** und ein Zauber einen **Grad**. Betroffen waren vor allem die
Charaktererschaffung („Trage dein Level ein“, „ein Charakter auf Level 1“), die Tabellen der
magischen Gegenstände nach Stufe, Zaubertexte mit „Einsatz eines Höher-Level Zauberplatzes“,
die Hexenmeisterstufe bei mehreren Merkmalen und der Titel „Charakter aufleveln“ im
Fortschritt, der jetzt „Stufenaufstieg“ heißt.

## [14.2610.3] - 2026-10-04

### Changed - Vier Magiermerkmale heißen wie im SRD 5.2.1

*Arkane Regeneration* heißt jetzt **Arkane Erholung**, *Zauber memorieren* **Zauber
auswendig lernen**, *Zaubermeisterung* **Zaubermeisterschaft** und *Signaturzauber*
**Lieblingszauber**, wie im SRD und im deutschen Spielerhandbuch. Die Texte folgen dem SRD;
vorher sprachen sie von „Zaubern des 3. Levels“ statt vom 3. Grad.

## [14.2610.2] - 2026-10-04

### Fixed - Stufenaufstieg und Stufenabstieg waren vertauscht

Der Knopf neben der Klasse im Charakterbogen zeigte beim Aufsteigen „Stufenabstieg“ und
umgekehrt. Gemeldet von **turastangras** in Issue #3, danke.

### Fixed - Wände waren dicker und höher, als sie sein sollten

Bei Zaubern wurden Größe und Einheit einer Schablone in Meter umgerechnet, Breite und
Höhe aber nicht. Eine Feuerwand war dadurch 18 m lang, aber 1 m dick und 20 m hoch statt
0,3 m und 6 m. Das Erdbeben riss eine Spalte von 10 m Breite statt 3 m. Betroffen waren
21 Schablonen unter den Zaubern von 2024 und 6 unter denen von 2014, vor allem Wände, dazu
Linien und Zylinder.

Brüche rechnet die Übersetzung jetzt als Zahl um. Die Prismatische Wand ist 1/12 Fuß dick,
also 2,5 cm. Bisher wurden Zähler und Nenner einzeln umgerechnet, der Wert blieb dabei
gleich, und aus 1/12 Fuß wurde 1/12 Meter.

### Added - Konverter nur für Meter

`dnd5e55ActivitiesMetricOnlyRuntime` rechnet in Aktivitäten nur Reichweite und Schablone
in Meter um und lässt alles andere unberührt. Er ist für Babele-Übersetzungen anderer
Module gedacht: Das Spielerhandbuch von Wizards of the Coast verwendet dieselben
Kennungen wie das SRD, und `dnd5e55ActivitiesRangeMetricRuntime` setzte deshalb dort
unsere Aktivitätsnamen ein. Der neue Konverter gilt für jede Art von Gegenstand, nicht nur
für Zauber, und steht auch dann bereit, wenn „SRD-Kompendien übersetzen“ ausgeschaltet
ist. Vorgeschlagen von **turastangras** in Issue #4, danke.

## [14.2610.1] - 2026-10-02

### Changed - Deckung heißt wie im SRD 5.2.1

Der Zustand am Token heißt jetzt **Teildeckung** statt „Halbe Deckung“. In der Auswahl
der Deckung stehen die Grade wie in der Tabelle des SRD: Teil, Dreiviertel und
Vollständig, vorher Halbe, Dreiviertel und Volle.

Regelglossar, Regeltexte, Zauber und Merkmale sagen jetzt durchgehend Teildeckung,
Dreivierteldeckung und vollständige Deckung. Daneben standen bisher „halbe Deckung“,
„volle Deckung“ und „Dreiviertel-Deckung“, je nachdem, wer den Text übersetzt hatte. Bei
*Heilige Flamme* heißt der Nutzen einer Deckung „Vorzug“, weil Vorteil ein eigener
Regelbegriff ist.

## [14.2609.13] - 2026-09-28

### Fixed - Monstermerkmale zeigten „{creature}“

In 239 Merkmalen der Monster für dnd5e 5.x stand statt des Monsters der rohe
Platzhalter `{creature}` oder `{type}`, zusammen 459 Stellen. Man las etwa „um die
{creature}“ oder „Der {type} atmet in einer Linie“. Dort steht jetzt **die Kreatur**, und
die Pronomen im Satz sind mitgezogen: aus „in seinem Zug“ wurde „in ihrem Zug“. Wo das
Original einen Kreaturentyp meint, etwa bei „jede Kreatur, die kein Untoter ist“, steht
der Typ ausgeschrieben.

### Fixed - Sieben Zauber und zwei weitere Einträge auf Englisch

*Tierbote, Magie bannen, Reittier finden, Rieseninsekt, Kugel der Unverwundbarkeit,
Person festhalten* und *Zeichen des Jägers* zeigten ihre Beschreibung auf Englisch,
ebenso die *Ifrit-Rüstung* und das Monstermerkmal *Wünsche*. Alle stehen jetzt im
Wortlaut des SRD 5.2.1 da.

### Fixed - Gegenstände ohne Beschreibung

Muskete, Pistole, Salzwasser, eine leere Schriftrolle, ein Rohling für den Ring der
Resistenz und die drei Taschen des *Praktischen Rucksacks* hatten auch im Original
keinen Text. Sie haben jetzt einen, die Taschen mit den Maßen aus dem SRD. Damit hat
jeder Gegenstand im Kompendium für dnd5e 6.x eine deutsche Beschreibung.

### Changed - Weitere Namen nach dem SRD 5.2.1

- *Otherworldly Steed* heißt **Außerweltliches Reittier** statt Jenseitiges Reittier, mit
  **Lebensbindung**, **Außerweltlicher Hieb**, **Böses Starren**, **Feenschritt** und
  **Heilende Berührung**. Die Sprachzeile „Telepathie 1,6 km (works only with you)“ lautet
  jetzt „Telepathie auf 1,6 Kilometer (nur mit dir)“.
- *Pact of the Tome* heißt **Pakt des Buches** statt Pakt des Folianten.
- *Eldritch Invocations* heißen auch in den Zählern **Schauerliche Anrufungen**.
- Eine Tabellenzeile beim *Trank der Resistenz* zeigte „Cold“, weil ihre Kennung
  vertippt war.

### Added - Prüfung der Kompendium-Übersetzungen im Build

Eine neue Prüfung schlägt fehl, sobald ein Befehl umbrochen oder übersetzt ist, ein
roher Platzhalter sichtbar wäre, zwei verschiedene Zauber oder Gegenstände denselben
Namen tragen oder ein Gegenstand ohne deutsche Beschreibung bleibt. Dazu gleicht sie mit
der Liste aller Gegenstände und Zauber von dnd5e 6.0.5 ab, damit neue Einträge einer
künftigen Version auffallen.

## [14.2609.12] - 2026-09-28

### Fixed - Gegenstände hießen wie ihre Würfeltabelle

dnd5e vergibt sechzehn Kennungen doppelt, einmal für einen magischen Gegenstand und
einmal für seine Würfeltabelle. Das Modul hat beide über dieselbe Kennung übersetzt.
Deshalb hieß zum Beispiel der Gegenstand *Potion of Resistance* „Trank der Resistenz:
Typ“ und zeigte seine Beschreibung auf Englisch, oder umgekehrt trug die Tabelle den
Namen des Gegenstands. Jetzt werden Gegenstand und Tabelle getrennt übersetzt.

Zehn dieser Gegenstände hatten gar keine deutsche Beschreibung. Sie stehen jetzt im
Wortlaut des SRD 5.2.1 da: Fliegender Teppich, Geschoss des Tötens, Handbuch der
Golems, Hut der Vielen Zauber, Karten der Illusionen, Kugel der Auslöschung,
Federfigur, Ring der Resistenz, Rüstung der Resistenz und Trank der Resistenz. Dazu
kommt die *Pfeife der Rauchmonster*, die das SRD nicht enthält und die deshalb eng am
Original übersetzt ist.

Vier dieser Namen folgen dabei dem SRD statt dem bisherigen Bestand: **Karten der
Illusionen** (vorher Kartenstapel der Illusionen), **Federfigur** (Feder-Marken),
**Geschoss des Tötens** (Munition der Tötung) und **Kugel der Auslöschung** (Kugel der
Vernichtung). Verweise auf die Federfigur sind nachgezogen.

### Fixed - Zwei Tabellen mit falschen Werten

- Beim *Trank der Resistenz* stand „Wucht“ für Force. Richtig ist **Energie**, Wucht ist
  Bludgeoning.
- Beim *Fliegenden Teppich* mischte die Tabelle Fuß und Meter („3 × 1,5 m“) und gab
  die Traglast in Pfund an. Jetzt stehen dort die Werte des SRD, von 0,9 m × 1,5 m mit
  100 kg Traglast bis 1,8 m × 2,7 m mit 400 kg.

## [14.2609.11] - 2026-09-28

### Fixed - Angriffe und Nachschlagewerte würfeln wieder

In gut 200 Einträgen der Kompendien für dnd5e 6.x funktionierten die eingebauten Befehle
nicht, vor allem in Monsterangriffen, Monstermerkmalen und Klassenmerkmalen. Foundry
zeigte sie als rohen Text an, etwa `[[/damage average extended]]` mit einem
Zeilenumbruch in der Mitte, und es wurde nichts gewürfelt. Zwei Ursachen:

- Ein früherer Lauf hatte die Texte umbrochen, auch mitten in solchen Befehlen. dnd5e
  erkennt einen Befehl aber nur, wenn seine Teile durch ein Leerzeichen getrennt sind.
  Das betraf rund 470 Befehle.
- In einigen Monsterangriffen waren die Befehle selbst übersetzt, zum Beispiel
  „[[/Angriff erweitert]]“. Die heißen jetzt wieder so wie im Original.

Dazu kamen kleinere Abweichungen vom Original: Die Startausrüstung der Klassen vergab
Gold als „GM“, dnd5e erwartet dort das Kürzel „GP“. Und bei der *Arkanen Regeneration*
des Magiers fehlte das Aufrunden der halben Stufe.

Die deutschen Beschriftungen von Würfen bleiben erhalten, etwa die Zahl der Tage bei
*Celestische Wiederherstellung*.

### Fixed - Zauber mit dem Namen eines anderen Zaubers

Sechs Zauber trugen den Namen eines anderen, sodass im Kompendium zweimal dasselbe stand:

| Original | vorher | jetzt, nach dem SRD 5.2.1 |
|---|---|---|
| Befuddlement | Verwirrung | **Wirrnis** |
| Entangle | Fesseln | **Verstricken** |
| Hex | Fluch | **Verwünschung** |
| Mass Cure Wounds | Massenheilung | **Massen-Wunden heilen** |
| Mass Heal | Massenheilung | **Massen-Heilung** |
| Sending | Botschaft | **Verständigung** |

Die Verweise auf diese Zauber tragen jetzt ebenfalls den richtigen Namen.

### Fixed - Ausrüstungspakete zählen ihren Inhalt auf

Die sechs Ausrüstungspakete für dnd5e 6.x, von der Einbrecher- bis zur
Gelehrtenausrüstung, beschrieben statt ihres Inhalts einen Rucksack. Jetzt steht dort,
was darin ist, mit Verweisen auf jeden enthaltenen Gegenstand.

### Fixed - Weitere Namen

- *Pearl of Power* heißt jetzt **Perle der Macht**, nach dem SRD. Unter dnd5e 5.x hieß
  sie wie *Bead of Force* „Perle der Kraft“.
- *Grappling Hook* heißt unter 5.x jetzt **Enterhaken** statt Kletterhaken. Kletterhaken
  bleibt für *Piton*.
- *Crossbow Bolt +3* hieß unter 5.x „Armbrustbolzen +2“.

## [14.2609.10] - 2026-09-28

### Added - Hinweis auf Patreon

Unter dem Verweis auf Ninjo's Forge steht jetzt eine Zeile, dass die Module kostenlos sind
und bleiben und dass man die Arbeit auf Patreon unterstützen kann. Das Fenster sehen
weiterhin nur Spielleiter, und „Nicht mehr anzeigen“ blendet es für immer aus.

### Fixed - Gewöhnliche Gegenstände heißen nicht mehr Gemeinsprache

Unter dem Bild eines Gegenstands zeigt dnd5e seine Seltenheit. Bei gewöhnlichen
Gegenständen stand dort **Gemeinsprache**, also der Name der Sprache Common. Beide
tragen im Englischen dasselbe Wort, und beim Übernehmen gleichlautender Texte ist die
falsche Bedeutung mitgekommen. Jetzt steht dort **Gewöhnlich**. Die Sprache selbst heißt
unverändert Gemeinsprache.

Betroffen war jeder gewöhnliche magische Gegenstand, auch in fremden Kompendien. Die
übrigen Wörter, die im Englischen doppelt vorkommen, sind geprüft: Riese und Riesisch,
Celestisches Wesen und Celestisch, mittlere Rüstung und mittelgroß stehen richtig
getrennt.

### Fixed - Die Lederrüstung beschreibt wieder sich selbst

Die einfache Lederrüstung trug den Text einer magischen Rüstung: „mit mächtigen Runen
verziert, in magischen Feuern hergestellt … der Bonus ist abhängig von dem
Seltenheitsgrad". Jetzt steht dort wieder, woraus sie besteht. Der Fehler steckte in
beiden Ausgaben, also unter dnd5e 6.x und unter 5.x.

### Changed - Rüstungsnamen nach dem SRD 5.2.1

Achtzehn Namen in den Kompendien für dnd5e 5.x hängten zwei Rüstungsbegriffe aneinander,
etwa *Mithrilrüstung Ritterrüstung* oder *Ritterrüstung Rüstung des Widerstands*. Sie
heißen jetzt **Mithral-Ritterrüstung** und **Ritterrüstung der Resistenz**.

Dazu die Begriffe selbst: Das SRD schreibt **Mithral** statt Mithril, **Adamantrüstung**
statt Adamantinharnisch und **Rüstung der Resistenz** statt Rüstung des Widerstands,
ebenso Trank und Ring der Resistenz. *Adamant Schienenrüstung* heißt jetzt
*Adamant-Schienenpanzer*, weil Splint Armor im SRD Schienenpanzer ist.

Für die Varianten mit Material gibt das SRD keinen Namen vor, es kennt nur die allgemeine
Mithralrüstung. Wir schreiben sie deshalb mit Bindestrich, also *Mithral-Brustplatte* und
*Adamant-Kettenhemd*.

### Fixed - Adamant- und Mithralrüstung schließen die Fellrüstung aus

In beiden Beschreibungen stand „jede Mittlere oder Schwere, außer Lederharnisch". Gemeint
ist *Hide Armor*, also die Fellrüstung. Eine Lederrüstung ist ohnehin leicht und kam als
Ausnahme nie infrage.

### Changed - Geprüft mit dnd5e 6.0.5

dnd5e 6.0.5 hat zwei Beschriftungen im Stufenaufstieg an eine neue Stelle verschoben,
*Anzahl* und *Eigenschaften* bei der Auswahl von Merkmalen. Beide stehen jetzt auch dort.
Die alten Stellen bleiben für ältere Versionen erhalten.

## [14.2609.9] - 2026-09-19

### Fixed - Fehlende Werte in 16 Texten

In 16 Texten fehlten Platzhalter, die das englische Original hat, oder sie waren
mit übersetzt worden. Sichtbar war das so:

- Der **Aufladewurf** nannte kein Ergebnis, man sah nicht, ob die Fähigkeit wieder bereit ist.
- **Paktzauberplätze** standen ohne Grad und Anzahl da.
- Die Verbrauchsdialoge für **Zauberplätze, Trefferwürfel, Anwendungen und Material** zeigten nicht, wie viel noch übrig ist.
- Der Titel eines **Fertigkeitswurfs** nannte das Attribut nicht, und die Meldung **ohne freien Zauberplatz** weder Grad noch Zauber.
- Die Beschwörungswarnung zeigte wörtlich „{Akteur}“ statt des Namens, die Auswahlwarnung im Kompendium-Browser „{document}“.

Die Texte folgen jetzt dem englischen Stand von dnd5e 6.0.3. Absichtlich anders bleibt die
Einleitung der Klassenmerkmale: Das Original setzt dort den Klassennamen klein ein, was im
Deutschen „Als magier“ ergäbe.

## [14.2609.8] - 2026-09-19

### Fixed - Über 1600 Texte wieder deutsch

Mit 14.2609.7 standen 1611 Texte der Oberfläche wieder auf Englisch, obwohl sie in der
Sprachdatei deutsch waren. Betroffen waren vor allem ältere Einstellungen wie
*Loyalty Score*, *Allow Individual Rests* oder *Use Metric Length Units*, dazu
Zielangaben, Beschwörung, Verwandlung, Kalender und Bastionen.

Die Ursache lag in der Sprachdatei selbst. Die neuen Texte für dnd5e 6.0 waren als
Schlüssel mit Punkten wie `SETTINGS.DND5E` eingetragen. Foundry setzt einen solchen
Schlüssel beim Laden als Ganzes ein und ersetzt damit den bisherigen Block gleichen
Namens. Die neuen Texte waren deshalb deutsch und die alten daneben verschwunden.
Jetzt steht alles in einem Block, und beim Laden geht kein Text mehr verloren.

Eine neue Prüfung im Build rechnet die Sprachdateien so zusammen wie Foundry und
schlägt fehl, sobald dabei ein Text verloren ginge.

### Changed - Geprüft mit dnd5e 6.0.2 und 6.0.3

dnd5e 6.0.2 und 6.0.3 bringen keine neuen oder geänderten Texte mit. Die Bestätigung einer
Bastionsrunde war unter 5.x ein einzelner Text und ist unter 6.0 zweigeteilt. Unter
5.x setzt das Modul die bisherige deutsche Fassung beim Start wieder ein.

## [14.2609.7] - 2026-09-14

### Added - Vorbereitet auf dnd5e 6.0

dnd5e 6.0 bringt 695 neue Oberflächentexte mit, vor allem für Effekte, Würfe,
Rüstungsklasse, das Inhaltsverzeichnis, den Willkommensbildschirm und 38 neue
Einstellungen. Alle sind übersetzt. 200 davon trugen denselben englischen Text wie
ein bisheriger Schlüssel und übernehmen dessen deutsche Fassung.

Neue Regelbegriffe nach dem SRD 5.2.1: **blutig** für *Bloodied*,
**Meisterschaftseigenschaft** für *Weapon Mastery*, **Traglast** und **belastet**,
**Zauberangriff**, **Übung in Rettungswürfen**. Nicht im SRD belegt und deshalb frei
gewählt: **Rüstungsausbildung** für *Armor Training* und **Frömmigkeit** für *Piety*.

### Changed - Abwärtskompatibel mit dnd5e 5.x

Nichts wurde entfernt. Die 212 Schlüssel, die dnd5e 6.0 nicht mehr kennt, bleiben
stehen und werden unter 5.x weiter gebraucht.

53 Texte hat dnd5e 6.0 unter demselben Schlüssel inhaltlich geändert. Bei 38
Zielangaben ist der Platzhalter für die Anzahl weggefallen, und bei *Remarkable
Athlete* hat sich die Regel selbst geändert. Ein Schlüssel kann nur eine Fassung
tragen. Deshalb steht in `de.json` die Fassung für 6.0, und das Modul setzt beim
Start unter dnd5e 5.x die bisherige deutsche Fassung wieder ein.

### Fixed - Geschwindigkeiten der 2024-Kreaturen wieder in Metern

Beim Test unter dnd5e 6.0.1 zeigte das Flusspferd „30 m" Gehen, obwohl 30 Fuß im
Kompendium stehen und 9 m richtig sind. Die Einheit wurde umgestellt, der Wert nicht.

dnd5e 6.0 hat die Geschwindigkeiten von `movement.walk` nach `movement.speeds.walk`
verschoben. Babele übersetzt das bereits aufgebaute Dokument, sieht unter 6.0 also nur
noch die neue Stelle. Der Konverter las nur die alte. Er rechnet jetzt beide Formen um
und bleibt damit auch unter 5.x richtig. Betroffen waren alle Kreaturen im Kompendium
„Akteure (Modern, DE)" mit eigener Geschwindigkeit.

Die übrigen Verschiebungen in dnd5e 6.0 betreffen Attributsboni, die dieses Modul
nicht übersetzt. Reichweite und Wirkungsbereich sind unverändert aufgebaut.

### Fixed - Atem anhalten

Beim Flusspferd stand „kann seinen Atem für {N} {Units} anhalten". Das Original sagt
zehn Minuten, und so steht es jetzt da.

### Fixed - Wurf statt Probe

18 Texte sagten „Probe", etwa „Probenbonus" oder „{tool}-Probe". Das SRD kennt das
Wort nicht und schreibt durchgehend **Wurf**. Mit dem Wort wechselt auch der Artikel,
aus „die Probe" wird „der Wurf".

Außerdem hieß *Disposition* an zwei Stellen „Gesinnung". Das ist die Übersetzung von
*Alignment*, zwei englische Begriffe teilten sich also ein deutsches Wort. Es heißt
jetzt **Haltung**.

Zwei übernommene Texte waren fehlerhaft und sind berichtigt: Bei der Konzentration
waren die Platzhalter mitübersetzt (`{Name}` statt `{name}`), und bei der
durchschnittlichen Schadensangabe fehlte das Element, mit dem dnd5e die Formel
formatiert.

## [14.2609.6] - 2026-09-07

### Fixed - Ein Wort je Kreaturentyp, belegt am deutschen SRD

Für *Celestial* standen fünf verschiedene deutsche Wörter im Modul: Himmlisch,
Celestier, Celestials, Himmelswesen und Himmelsbewohner. Das SRD 5.2.1 kennt genau
eines, nämlich **celestisches Wesen**, und schreibt „himmlisch" kein einziges Mal.

Ebenso vereinheitlicht:

| Typ | stand im Modul | SRD |
|---|---|---|
| Elemental | Elementarwesen | **Elementar**, 64 Belege |
| Fey | Fey, Feen | **Feenwesen**, 40 Belege |
| Fiend | Fiend, Teufel, einmal Feind | **Unhold**, 54 Belege |

„Teufel" ist für sich genommen richtig, es ist die Übersetzung von *Devil* und steht
im SRD 44-mal. Falsch war es nur in den Typenaufzählungen, wo im Englischen *fiend*
steht. Ersetzt wurden deshalb ganze Wendungen und keine einzelnen Wörter, damit ein
echter Teufel seinen Namen behält.

Der Zauber heißt im SRD **Feenwesen beschwören**, nicht „Feen beschwören".

### Fixed - Sprachnamen, Ausströmung und die fehlenden Dialogtexte

Fünfzehn Sprachnamen wichen vom SRD ab, darunter zwei, die den Namen des Volkes
trugen statt den der Sprache: „Ork" statt **Orkisch**, „Halbling" statt
**Halblingisch**. Das ist derselbe Fehler, den Fylson für *Elvish* gemeldet hat.
Ebenfalls berichtigt: Abyssisch, Aqual, Aural, Ignal, Terral, Celestisch,
Goblinisch, Urtümlich, Sylvanisch, Infernalisch, Diebessprache, Gemeinsprache der
Unterreiche und Gebärden-Gemeinsprache.

*Emanation* heißt auf Deutsch **Ausströmung**. Das SRD benutzt das Wort 91-mal und
definiert es als Wirkungsbereich neben Kegel, Kugel, Linie, Würfel und Zylinder;
„Emanation" kommt dort nicht vor.

Elf Schlüssel fehlten ganz. Neun davon sind `COMMON.*`-Texte, die in Dialogen
erscheinen (Abbrechen, Bestätigen, Löschen, Ja, Nein), dazu zwei Bewegungsarten.

Außerdem heißt *Adamantine* jetzt **Adamant** und *Habitat* heißt **Lebensraum**,
so wie es in 240 Statblocks des deutschen Monsterhandbuchs bereits steht.

## [14.2609.5] - 2026-09-07

### Changed - Der Schalter heißt jetzt schlicht „SRD-Kompendien übersetzen"

Zwischenschritt 14.2609.3 hatte ihn auf „Kompendien des dnd5e-Systems übersetzen"
gebracht. Richtig, aber umständlich: Worum es geht, ist das SRD — und genau das Wort
fehlte im Namen. Der Hinweistext sagt jetzt außerdem ausdrücklich, dass Kompendien
anderer Module sich bei Babele selbst anmelden und von diesem Schalter unberührt
bleiben. Das war die eigentliche Sorge hinter Issue #2.

## [14.2609.4] - 2026-09-07

### Fixed - Zwei Stellen fassten Kompendien an, die dem Modul nicht gehören

Beide hingen nicht am Schalter für die Kompendiumsübersetzung, liefen also auch dann,
wenn er ausgeschaltet war.

**Kompendiumsordner.** Die Umbenennung lief über *sämtliche* Ordner der Welt und
entschied nach dem Namen: Hieß einer „Monsters" oder „Player's Handbook", wurde er
übersetzt — gleich, zu welchem Modul er gehörte. Und das wird dauerhaft in die Welt
geschrieben. Jetzt werden nur noch Ordner angefasst, in denen tatsächlich Kompendien des
dnd5e-Systems liegen, samt ihrer Elternordner; ermittelt über die Packs selbst statt über
Namen.

Am Beispiel dieser Welt: Von sechs Ordnern, die die alte Fassung umbenannt hätte, gehört
einer dem deutschen Spielerhandbuch-Modul. Die neue Fassung lässt ihn in Ruhe und trifft
die fünf des Systems.

**Kapitelüberschriften.** Der Patch für das Inhaltsverzeichnis hängt am Prototyp der
Anzeigeklasse — und die gehört nicht uns, ein Abenteuermodul mit Buchkompendium bringt
dieselbe mit. Dort wurden ebenfalls Überschriften übersetzt, sobald sie zufällig eine
unserer 16 englischen Vorlagen trafen (*Spells*, *Equipment*, *Feats*). Der Patch prüft
jetzt, ob die angezeigte Seite überhaupt aus einem Kompendium des Systems stammt.

Aufgefallen beim Nachgehen von Issue #2: coffiarts hatte gefragt, ob unsere Übersetzung
mit seinen eigenen kollidieren kann. Für die Kompendiumsinhalte war die Antwort nein —
für diese beiden Stellen war sie ja.

## [14.2609.3] - 2026-09-07

### Changed - Die Einstellung heißt jetzt, was sie tut

Der Schalter hieß „Zusatzinhalte (Kompendien) übersetzen". Gemeint waren damit einmal
die Kompendien gekaufter Module — die kamen nie hinzu, weil dafür die Zustimmung von
Wizards of the Coast nötig gewesen wäre. Geblieben war ein Name, der etwas Fremdes
verspricht, obwohl der Schalter die SRD-Kompendien des Systems steuert. Genau daran
entzündete sich die Frage in Issue #2.

Er heißt jetzt **„Kompendien des dnd5e-Systems übersetzen"**, und der Hinweistext sagt,
welche gemeint sind und was abgeschaltet übrig bleibt. Beides liegt erstmals in
`de.json` und `en.json` statt hartkodiert im Skript — ein englischer Client sah bisher
deutschen Text.

### Fixed - Abhängigkeiten sagen jetzt, welches dnd5e gemeint ist

`dnd5e` stand unter `requires` statt unter `relationships.systems`; dort steht es jetzt
und blendet das Modul in fremden Systemen gar nicht erst ein. Beide Abhängigkeiten
nennen zusätzlich die Fassung, gegen die geprüft wurde — bisher stand nur ein Minimum
da, und niemand konnte sehen, worauf sich das bezieht:

* **dnd5e** — mindestens 5.0.0, geprüft gegen **5.3.3**
* **Babele** — mindestens 2.7.5, geprüft gegen **2.9.1**, mit Begründung, was ohne
  Babele fehlt

## [14.2609.2] - 2026-09-07

### Fixed - Acht Babele-Konverter trugen Allerweltsnamen und störten fremde Übersetzungen

Babele führt seine Konverter in **einer globalen Liste**. Wer einen Namen registriert,
den ein anderes Modul auch benutzt, überschreibt ihn — je nach Ladereihenfolge in der
einen oder der anderen Richtung. Dieses Modul registrierte acht Konverter unter
`alignment`, `type`, `race`, `languages`, `source`, `monstername`, `monsterenvironment`
und `monstertoken`. Das sind genau die Namen, die auch die verbreiteten deutschen
Babele-Pakete für Abenteuermodule verwenden.

Die Folge: Beim Übersetzen fremder Inhalte liefen unsere auf dnd5e-Monster
zugeschnittenen Funktionen. Zwei davon geben der mitgelieferten Übersetzung nicht
einmal den Vortritt — `alignment` sieht sie gar nicht an und schlägt stattdessen in
seiner eigenen Tabelle nach, `type` fragt sie erst, wenn die eigene Tabelle nichts
findet. Wer eine eigene Babele-Übersetzung für ein Abenteuer gebaut hatte, sah Teile
davon deshalb nur, wenn er *Zusatzinhalte (Kompendien) übersetzen* abschaltete.

Alle acht heißen jetzt `dnd5e55Monster…DeRuntime` wie die übrigen 40 Konverter des
Moduls. Damit kann kein fremdes Paket mehr getroffen werden. Die Namen wurden nur von
unserer eigenen `babele/dnd5e.monsters.json` benutzt; an der Übersetzung selbst ändert
sich nichts.

Gemeldet von **coffiarts** in Issue #2. Danke fürs Nachfragen — die Frage nach der
Einstellung hat einen Fehler aufgedeckt, der seit der ersten Fassung drinsteckte.

## [14.2609.1] - 2026-09-05

### Fixed - Elvish heißt Elfisch, nicht Elbisch

Die Standardsprache `Elvish` stand als „Elbisch" in der Sprachliste. Das ist die
Tolkien-Form aus dem deutschen *Herr der Ringe* — in D&D heißt sie *Elfisch*. Das
deutsche SRD 5.2.1 schreibt durchgehend „Elfisch" (17×) und „Elbisch" kein einziges
Mal; ebenso „Elfen" statt „Elben". Geändert in `languages/de.json` und in der
Vorschlagsliste `languages/de.suggestions.json`.

Die Kompendien beider Handbücher waren nicht betroffen — dort kam keine der beiden
Formen vor.

Gefunden und gemeldet von **Fylson**. Danke dafür.

Mit dieser Auslieferung folgt das Modul dem Versionsschema der übrigen Foundry-Module:
`<Foundry-Generation>.<Jahr+Monat>.<laufend>`. Aus 14.0.33 wird damit 14.2609.1 — die
Nummer sagt jetzt, aus welchem Monat der Stand ist. Die Zählung bleibt aufsteigend,
Updates werden also wie gewohnt angeboten. Die Zwischenstände 14.0.32 und 14.0.33 hatten
kein eigenes Release und gehen in dieser Version auf.

## [14.0.32] - 2026-09-05

### Fixed - Zwei Kreaturentyp-Regelseiten trugen den falschen Titel

Beim Pruefen der Bogen-Tooltips aufgefallen: Der Hover auf dem Kreaturentyp *Humanoide* zeigte
als Ueberschrift **„Menschen“**, waehrend der Text darunter korrekt mit „Humanoide, zivilisiert
oder wild …“ beginnt. Zwei Seitentitel in `babele/dnd5e.rules.json` wichen von der
Kreaturentypliste des SRD 5.2.1 ab:

| Seite | war | ist |
|---|---|---|
| `Humanoids` | Menschen | **Humanoide** (SRD 58x, „Menschen“ ist *Humans*) |
| `Undead` | Undead | **Untote** (war gar nicht uebersetzt; SRD 36x) |

Die uebrigen zwoelf Kreaturentypen und alle fuenfzehn Zustandsseiten stimmen mit unserer
`languages/de.json` ueberein — gegengeprueft, nicht gestichprobt.

### Verified

`babele/dnd5e.rules.json` weiterhin gueltiges JSON, Schluesselzahl unveraendert (1.350). Im
laufenden Spiel liefert der Kreaturentyp-Hover 932 Zeichen deutschen Text.


## [14.0.31] - 2026-09-03

### Fixed - Tooltips fuer Regeln, Zustaende und Fertigkeiten blieben leer

Gemeldet: Beim Hovern auf dem Bogen kam nichts mehr. Reproduziert am Hover-Handler von
dnd5e: *„Cannot destructure property 'content' of undefined"*.

Die Ursache liegt in unserem eigenen Tooltip-Patch (seit v0.1.4). dnd5e hovert so:

    await (doc.richTooltip?.() ?? doc.system?.richTooltip?.() ?? {})

Sobald `richTooltip` auf dem Seiten-Prototyp existiert, nimmt dnd5e **immer** diesen Zweig —
der Rueckfall auf `system.richTooltip()` kommt nie mehr dran. Unser Patch haengt genau dort
und reichte fuer alle Seiten ausserhalb des eigenen Tooltip-Packs an ein `original` weiter, das
es nicht gibt: Weder der Foundry-Kern (0 Treffer in `foundry.mjs`) noch `JournalEntryPage5e`
definieren `richTooltip` selbst. Ergebnis: `undefined` fuer jede Glossar-, Regel- und
Systemseite, waehrend `page.system.richTooltip()` bei denselben Seiten Inhalt liefert
(*Bezaubert*: 655 Zeichen).

Der Patch baut den Rueckfall jetzt selbst nach: erst `original` (falls es je eines gibt), dann
`system.richTooltip()`, und fuer Fremdseiten nie mehr `undefined`, sondern `{}` — genau das,
was dnd5e ohne uns bekaeme. Nur fuer Seiten aus dem eigenen Pack greift weiterhin die
Vorlage `page-rule-tooltip.hbs`.

### Verified

Im laufenden Spiel: Glossarseite *Bezaubert* liefert ueber `richTooltip()` Inhalt, der
dnd5e-Hover-Handler wirft nicht mehr, die Fertigkeits-Tooltips aus dem eigenen Pack rendern
unveraendert.


## [14.0.30] - 2026-08-03

### Fixed - Die Uebersetzungen der englischen Originalmodule hingen bei radiant zurueck

Die generierten Overrides uebersetzen auch die **englischen** Module — der dritte Ort der
Dreifach-Regel, und dort standen die alten Begriffe noch:

- **5 Radiant-Namen**: Gleissende Schlaege (2x), Gleissende Flamme, Gleissendes Horn,
  Gleissendes Schwert, Gleissendes Teleportieren.
- **11x „Donnerschaden"** -> Schallschaden, 1x „strahlenden Schaden" -> gleissenden Schaden,
  1x „Strahlendem Schaden" -> Gleissendem (content24).
- **Zwei Typnamen-Reihen** nutzten Fliesstext-Komposita und Altbegriffe als Typnamen: die
  Auswahlliste der Widerstands-Gegenstaende („Saeure, Wuchtschaden, …, Strahlend, … oder
  Donner") und die Effektnamen *Teuflische Widerstandsfaehigkeit: X* — beide stehen jetzt auf
  den 13 SRD-Typnamen (Wucht, Stich, Hieb, Gleissend, Schall …), ebenso die
  Ring-der-Widerstandsfaehigkeit-Effektliste.

Unangetastet: „strahlendem Licht/Feuer" als Prosa (SRD-Wortlaut) und die Paladin-Flavourzeile
„Streiter in strahlender Ruestung" (SRD woertlich).

### Verified

JS-Syntax und JSON gueltig; verbleibende „strahlend"-Treffer in den Live-Dateien sind
ausschliesslich Prosa ohne radiant-Bezug (modern 4, legacy 3).


## [14.0.29] - 2026-07-25

### Fixed - Ein Absturz beim Weltstart riss 23 Zuweisungen mit

Gemeldet: *„Cannot create property 'PhysicalBypass' on string 'Schaden'"*. Drei Aufrufe
schrieben auf den Pfad `DND5E.Damage.PhysicalBypass.*` — den kann es nicht geben: `DND5E.Damage`
ist im System der String „Damage" (bei uns „Schaden"), nur `DND5E.DAMAGE` ist ein Objekt. Die
drei standen als Absicherung gegen gemischte Schreibweise da und waren nie ein gueltiger Pfad.

Schlimmer als die Meldung war die Folge: `setProperty` **wirft**, also brach die Funktion an
dieser Stelle ab. **Alles danach lief nie** — 23 weitere Zuweisungen, darunter saemtliche
flachen Schadensart-Schluessel und, am Ende der Funktion, die Uebergabe der deutschen
Beschriftungen an `CONFIG.DND5E.damageTypes` und `CONFIG.DND5E.itemProperties`
(*Adamantin*, *Magisch*, *Versilbert*).

Die drei Aufrufe sind entfernt. Zusaetzlich prueft `setRuntimeKey` jetzt vorher, ob ein
Zwischenglied des Pfades ein String ist, und ueberspringt mit einer Warnung statt zu werfen —
damit kann ein einzelner Fehlpfad nie wieder den Rest mitreissen.

### Fixed - Energieschaden kam als Wuchtschaden heraus

Der schwerste Fund. In der Fliesstext-Zuordnung des Sprachmoduls standen **bludgeoning und
force beide auf „Wuchtschaden"**. Jeder *force damage* wurde damit zu Wuchtschaden — wer
Resistenz gegen Wucht hat, zieht den falschen Schaden ab. Das ist ein Regelfehler, kein
Sprachfehler.

Dazu widersprachen sich Skript und Sprachdatei bei vier weiteren Arten. Das SRD 5.2.1
entscheidet jede eindeutig:

| | Skript sagte | SRD | Nennungen |
|---|---|---|---|
| force | Wuchtschaden | **Energieschaden** | 61 |
| piercing | Durchschlagend | **Stich** | 215 |
| radiant | Strahlend | **Gleissend** | 17 (Strahlend: 0) |
| thunder | Donner | **Schall** | 26 |
| bludgeoning | Wuchtschaden | **Wucht** | 146 |

Angeglichen in allen drei Zuordnungen (Fliesstext, Beschriftung, CONFIG-Schluessel) und den
Altschluesseln. Gegenprobe: 13 Schadensarten, 13 verschiedene Woerter — keine zieht mehr auf
das Wort einer anderen.

### Changed - `Magie-Aktion` -> `Magieaktion`, 105 Stellen

Handbuch und Monsterhandbuch sind laengst einheitlich (38 bzw. 161 Nennungen, Bindestrichform
**0**). Das Sprachmodul stand bei 12 : 105 — der Abgleich ueber alle drei Orte war damals nicht
nachgezogen worden.

### Verified

`babele-register.js` syntaktisch gueltig, alle JSON-Dateien gueltig. Kein `setRuntimeKey`
schreibt mehr auf einen String-Elternpfad (vorher 3). Keine der 13 Schadensarten teilt sich
noch ein Wort mit einer anderen.


## [14.0.28] - 2026-07-25

### Changed - „Rettungswurf auf Konstitution" heisst „Konstitutionsrettungswurf"

Beim Nachbauen der Seite *Finstere Gaben* standen zwei Fassungen nebeneinander:
*Rettungswurf auf Weisheit* und *Weisheitsrettungswurf*. Das SRD 5.2.1 entscheidet das
eindeutig — **411 Komposita, keine einzige Praepositionalfuegung**. Auch bei mehreren
Attributen: es schreibt *„Intelligenz- und in Weisheitsrettungswuerfen"*, also mit
Bindestrich-Ellipse.

Vereinheitlicht ueber alle drei Module, **298 Stellen** in 16 Wortformen:

| | |
|---|---|
| Rettungswurf auf Konstitution | **Konstitutionsrettungswurf** |
| Rettungswuerfe auf Weisheit | **Weisheitsrettungswuerfe** |
| Rettungswuerfen auf Staerke, Geschicklichkeit und Konstitution | **Staerke-, Geschicklichkeits- und Konstitutionsrettungswuerfen** |
| Rettungswurf auf Intelligenz, Weisheit oder Charisma | **Intelligenz-, Weisheits- oder Charismarettungswurf** |

Die Flexion zieht mit — *Rettungswuerfen auf Staerke* wird zu *Staerkerettungswuerfen*, nicht
zu *…wurf*. Genus und Kasus bleiben gleich (*der* Rettungswurf → *der*
Konstitutionsrettungswurf), Artikel und Adjektive davor stimmen also weiter.

Zwei Stellen fehlten zunaechst: dort steht der Zeilenumbruch als Escape-Folge, deren
literales `n` direkt am Wort klebt — die Wortgrenze im Suchmuster griff nicht. Nachgezogen.

Im Sprachmodul **79 Stellen**: 18 in `babele/dnd5e.content24.json`, 61 in den generierten
Overrides `scripts/babele-runtime-overrides.modern.generated.js`. Die Werkzeug- und
Sicherungsdateien unter `tools/` sowie der Referenzstand `oldmod_ref_20260315/` sind
absichtlich unberuehrt — die sollen den alten Stand zeigen.

### Verified

Babele-Schluesselzahl unveraendert (2.788), kein Pfad verschwunden oder hinzugekommen,
JSON und JS-Syntax gueltig. Alte Form: **0**.


## [14.0.27] - 2026-07-25

### Fixed - Dieselben acht Regelbegriffe, dritter Ort

Der Dreifach-Sync zu Handbuch 2.2.9.0 und Monsterhandbuch 1.4.12.0. Betroffen waren
`languages/de.json` (1), `babele/dnd5e.content24.json` (13), `babele/dnd5e.rules.json` (2)
und die generierten Overrides (33) — zusammen 49 Stellen.

`Benutzen` → **Verwenden** · `Handlungsunfähig` → **Kampfunfähig** ·
`Gefesselt` → **Festgesetzt** · `Ergriffen` → **Gepackt** ·
`Wahrsicht` / `Wahre Sicht` → **Wahrer Blick** · `Attributsprobe` → **Attributswurf**

Jede Form ist am deutschen SRD 5.2.1 belegt; die jeweils ersetzte kommt dort **0×** vor.
Besonders wichtig hier: `dnd5e.rules.json` ist nach englischem Zustandsnamen verschlüsselt und
speist die `&Reference`-Verweise — dort standen zwei Zustände noch in der alten Fassung.


## [14.0.26] - 2026-07-24

### Fixed - Die Statblock-Kopfzeile wird hier gebaut, und sie war dreifach falsch

Das System setzt die Kopfzeile jedes Monsters aus einer Vorlage dieses Moduls zusammen:

    DND5E.CreatureTag = "{size} {type}, {alignment}"

Alle drei Bausteine wichen vom SRD 5.2.1 ab. Gerendert stand dort
*„Mittelgross Humanoider, Chaotisch böse"* statt *„Mittelgroßer Humanoide, chaotisch böse"*.

| Schlüssel | war | ist | Beleg |
|---|---|---|---|
| `CreatureHumanoid` | Humanoider | **Humanoide** | SRD 26× „mittelgroßer Humanoide", 0× „Humanoider" |
| `SizeMedium` | Mittelgross | **Mittelgroß** | deutsches ß; zwei Zeilen darüber steht „Größe" bereits korrekt |
| `SizeLarge` | Gross | **Groß** | dito |

`CreatureHumanoid` steuert die Kopfzeile **aller humanoiden Monster** — die Stelle war beim
Dreifach-Sync von 2.2.5.1 übersehen worden, während daneben 5 Einzelstellen geändert wurden.

### Fixed - „ungesinnt" gegen „gesinnungslos"

Der Gesinnungsabschnitt schrieb *„Ungesinnte Kreaturen"* und *„sie sind ungesinnt"* — im SRD
steht im wortgleichen Abschnitt **„gesinnungslos"** (132×, „ungesinnt" 0×), und genau dieses
Wort tragen inzwischen 199 Aktoren. Der Textblock war in 14.0.25 angefasst worden, das Wort
daneben blieb stehen.

Ausdrücklich geprüft und unverändert: `CreatureOoze` = **Schlick** stimmt mit dem SRD überein
(die Vermutung „Schleim" war falsch), und für `CreatureCelestial` gibt das SRD nichts her —
„Celestisch" kommt dort nur als Sprachname vor.


## [14.0.25] - 2026-07-24

### Fixed - Gesinnungen folgen jetzt der SRD-Schreibung

Das Gesinnungs-Auswahlfeld zeigte *„Chaotisch Böse"*, der Gesinnungsabschnitt schrieb
*„Rechtschaffen Gute Kreaturen"*. Beides widerspricht dem offiziellen deutschen SRD 5.2.1,
das denselben Abschnitt so setzt:

> Chaotisch böse (CB): Chaotisch böse Kreaturen handeln mit brutaler…
> …der nach Belieben raubt und mordet, ist wahrscheinlich neutral böse.

Im ganzen SRD steht das zweite Wort **0×** groß. Daraus zwei Regeln, kontextgerecht
angewandt auf 61 Stellen in vier Dateien:

1. Das zweite Wort ist immer klein.
2. Das erste ist groß am Satzanfang, als Lemma und im Auswahlfeld — klein mitten im Satz
   (*„ist wahrscheinlich chaotisch gut."*, exakt die neun Beispielsätze des SRD).

Betrifft `languages/de.json` (die 9 Auswahl-Beschriftungen), `babele/dnd5e.content24.json`
(den Gesinnungsabschnitt), `babele/dnd5e.tables24.json` und die generierten Overrides —
alle drei Orte des Dreifach-Syncs zusammen mit Handbuch 2.2.5.1 und Monsterhandbuch 1.4.7.0.


## [14.0.20] - 2026-07-20

*Eintrag am 28.08.2026 aus der Commit-Historie nachgetragen.*

### Fixed - 13 Kennungen standen als Anzeigename da

In `babele/dnd5e.content24.json` waren 19 Anzeigenamen Pseudo-Kennungen: ein frueherer Lauf
hatte die **IDs** uebersetzt statt der Namen (`phbbgAcolyte0000` wurde zu
`phbbgAkolyth0000`). Im Spiel stand ueber der Zwergen-Seite woertlich „phbspZwerg000000".
13 davon sind eindeutig und korrigiert, belegt an den englischen Originalnamen aus dem
System-Pack. Sechs blieben zunaechst zurueckgehalten, weil dort eine Konventionsfrage steckte
(Komma-Schreibweise bei Elf, und *Sage*) — sie folgen in 14.0.21.

### Fixed - 11 Werte wichen vom SRD ab

Die generierten Overrides ueberschreiben zur Laufzeit die Pack-Namen — was Spieler sehen,
kommt von dort. Elf Werte gingen auseinander:

- `phbsplWindWall00` hiess *Windwand*; das SRD schreibt an allen drei Stellen exakt
  **Windwall**. Auch die zwei Linktexte nachgezogen.
- `phbinvAgonizingB` hiess *Qualvoller Stoss*, waehrend der eigene Linktext im selben Modul
  **Qualvoller Strahl** sagte — so auch das SRD.
- `phbwlkEldritchMa` *Eldritch-Meister* -> **Mystischer Meister** (SRD).
- 2x *Wasser (Pint)* -> **Wasser (0,5 l)** (das SRD metriert Pint zu 0,5 Liter).
- Tiefling: *Abyssal/Infernal* -> **Abyssisch/Infernalisch**, jeweils Name und Text.

## [14.0.21] - 2026-07-20

*Eintrag am 28.08.2026 aus der Commit-Historie nachgetragen.*

### Fixed - 18 Groessenspannen, bei denen nur die zweite Zahl umgerechnet war

Eine ganze Fehlerklasse, aufgefallen beim Pruefen der Speziesseiten: *„Mittel (etwa 5–2,1 m
gross)"* — die 5 stand noch in Fuss. Alle **18** korrigiert (erste Zahl x0,3). Dazu 31
Groessenkategorien *Mittel* -> **Mittelgross** und 2 *Drachengeboren\** -> **Drachenbluetig\***.

### Changed - Die sechs zurueckgehaltenen Bezeichnernamen

Gesetzt im Komma-Schema des Originals (*Elf, Drow* / *Elf, Hochelf* / *Elf, Waldelf* /
*Tiefling, Abyssisch* …), damit die Untertypen unter ihrer Spezies sortieren; die zwei bereits
deutschen Tiefling-Seiten ziehen mit. Der *Sage*-Hintergrund heisst **Weiser** — der kaputte
Wert lautete „phbHintergrWeiser0000000", der fruehere Autor hatte also dasselbe gemeint.

## [14.0.22] - 2026-07-20

*Eintrag am 28.08.2026 aus der Commit-Historie nachgetragen.*

### Changed - „Expend Use" und „Escape Check" wie im Monster-Handbuch

36 Stellen: *Verbrauch nutzen* -> **Einsatz verbrauchen** (23x), *Entkommen-Wurf* ->
**Entkommen-Probe** (13x). Das SRD schreibt durchgehend „entkommen", nie „entweichen", und
eine Attributspruefung heisst Probe, nicht Wurf. Dazu die im babele-Ordner liegengebliebene
Sicherungsdatei entfernt.

## [14.0.23] - 2026-07-20

*Eintrag am 28.08.2026 aus der Commit-Historie nachgetragen.*

### Changed - Ebenennamen aufs SRD

Feenwildnis, Schattensaum, Limbus, Pandaemonium, Berg Celestia, Neun Hoellen — und
**Arkadien -> Arcadia**, so schreibt es das SRD.

Nur Werte, keine Babele-Schluessel: Schluesselzahl vorher wie nachher 10.734, JSON und
ES-Modul-Syntax geprueft.

## [14.0.24] - 2026-07-23

### Hinzugefügt - &Reference löst jetzt auf das deutsche Glossar auf

Bisher zeigte `&Reference[prone]` und Ähnliches auf die **englischen** Regelseiten des Systems,
während alle `@UUID`-Verweise im Handbuch (2211 Stück) längst auf das **deutsche** Glossar
zeigen. Grund: das Modul bog schon die *Fertigkeits*-Referenzen um (`applySkillReferenceMapping`),
die *Zustände* und *Regeln* aber nicht.

Neu ist `applyGlossaryReferenceMapping()`, analog zur bestehenden Skill-Lösung. Sie biegt im
`ready`-Hook `CONFIG.DND5E.conditionTypes[…].reference` und `CONFIG.DND5E.rules[…]` auf das
Glossar-Journal `mFRNYJCXrMxqgnkv` im Spielerhandbuch-Modul um. Das ist ohne Begriffstabelle
möglich, weil die **Seiten-IDs mit denen des englischen Systemanhangs identisch** sind — es
genügt, die letzte UUID-Komponente in den deutschen Journal-Pfad einzusetzen.

**Defensiv:** umgebogen wird nur, wenn die Zielseite im Glossar tatsächlich existiert. Fehlt
das Spielerhandbuch-Modul, bleibt alles bei den englischen Referenzen, damit die Verweise nicht
ins Leere zeigen. 19 der 21 Zustände haben eine deutsche Seite (`diseased` und `falling` nicht).

Wirkung über die Module hinaus: auch Inhalte, die `&Reference` benutzen (Spielleiterhandbuch,
Abenteuer), schlagen damit deutsch auf.

## [14.0.19] - 2026-07-20

### Changed - Spielleiter-Abkuerzung: SL -> DM (Angleichung ans Handbuch)

Das Spielerhandbuch nutzt seit 2.2.0.63 durchgaengig **DM**; hier standen dagegen 348x "SL"
gegen 5x "DM". Angeglichen, damit im selben Foundry nicht zwei Abkuerzungen fuer dieselbe Person
nebeneinander stehen -- im Handbuch "der DM", im Regelglossar daneben "der SL".

348 Vorkommen in `babele/dnd5e.content24.json` (111), `babele/dnd5e.rules.json` (91),
`scripts/babele-runtime-overrides.legacy.generated.js` (66),
`scripts/babele-runtime-overrides.modern.generated.js` (54), `dnd5e.tables24.json` (11),
`dnd5e.tables.json` (7), `languages/de.json` (5), `babele-runtime-overrides.js` (2),
`dnd5e.monsters.json` (1).

**Grammatik mitgezogen**, sonst waere Unsinn entstanden: 85 Stellen schrieben "die SL" bzw.
"deine SL" (feminin) -- alle 85 im Nominativ, jetzt "der DM" / "dein DM". Genau **eine** Stelle
war Akkusativ und heisst jetzt "den DM": *"Eine Spieler*in koennte auch den DM fragen, ob die
Uebung in einer bestimmten Fertigkeit anwendbar ist."* Sie war zunaechst durchgerutscht, weil im
Rohtext `&nbsp;`-Entities zwischen den Woertern stehen.

Gegenprobe: 0 verbleibende "SL", 0 falsche Kongruenzen ("die DM", "deine DM"); Babele-Schluessel
unberuehrt (SL kam dort nie vor); alle Skripte `node --check` OK, alle JSON gueltig.

## [14.0.18] - 2026-07-20

### Fixed - Zwei Zaubernamen am Glossar korrigiert

- **Druidcraft**: hiess hier "Druidenzauber", laut Glossar aber **Druidenkunst**. Korrigiert wurden
  ausschliesslich die Stellen, die tatsaechlich den Zaubertrick meinen -- also der Eintrag unter
  `phbsplDruidcraft` und die Link-Beschriftungen dahinter. Die uebrigen ~20 Vorkommen von
  "Druidenzauber" bleiben: dort heisst es schlicht *Zauber des Druiden* ("Druidenzauberliste",
  "deine Druidenzauber", "Druidenzaubertrick") und ist voellig richtig.
- **Chill Touch**: hiess "Kalter Griff", laut Glossar **Kalte Hand**. Ebenfalls ID-verankert
  korrigiert (`phbsplChillTouch`), 4 Stellen.

9 Vorkommen in `babele/dnd5e.content24.json` und
`scripts/babele-runtime-overrides.modern.generated.js`. Alle Skripte `node --check` OK, JSON gueltig.
Das Spielerhandbuch schreibt beide Namen bereits korrekt.

## [14.0.17] - 2026-07-20

### Fixed - 7 Konverter des Legacy-Monsterpacks waren nie registriert

`babele/dnd5e.monsters.json` verlangt in seinem Mapping neun Konverter, registriert waren davon
nur zwei. Die übrigen sieben — `type`, `race`, `languages`, `monstername`, `monsterenvironment`,
`source`, `monstertoken` — fehlten in `registerConverters`, sodass Babele diese Felder still
unübersetzt ließ: Kreaturentyp, Volk, Sprachen, Lebensraum, Quellenangabe und der Token-Name
blieben englisch, obwohl für alle 325 Einträge deutsche Übersetzungen vorlagen.

Alle sieben ergänzt. Die Begriffe sind **nicht** neu erfunden, sondern aus den eigenen Modulen
belegt: die Kreaturentypen aus der Ordnerstruktur des deutschen Monster-Handbuchs
(Aberration, Tier, Himmlisches Wesen, Konstrukt, Drache, Elementar, Feenwesen, Unhold, Riese,
Humanoid, Monstrosität, Schleim, Pflanze, Schwarm, Untoter), die Völker aus dem Spielerhandbuch
(Drachenblütiger, Felsgnom, Waldgnom, Waldelf, Drow …). Der Sprachen-Konverter teilt sich den
Wortschatz mit dem modernen Gegenstück (`ACTOR_LANGUAGE_TOKEN_MAP`), damit nicht zwei
unterschiedliche deutsche Wörter für dieselbe Sprache entstehen.

Gegenprobe: 42 von den Mappings verlangte Konverter, 42 registriert, 0 Lücken; alle registrierten
Namen zeigen auf existierende Funktionen; `node --check` für alle drei Skripte grün.

## [14.0.16] - 2026-07-20

### Fixed - "Windstoss" → "Windstoß"

Der Zauber *Gust of Wind* (`FSMy6VAjDnXY9vWz`) stand hier in der Schweizer Schreibung ohne ß --
sowohl als Zaubername in den Runtime-Overrides als auch in fünf Link-Labels der Regeln-Journale.
Offiziell (und im Glossar als Hauptform hinterlegt) ist **Windstoß**; das Spielerhandbuch schreibt
es an allen 10 Stellen bereits so.

6 Vorkommen korrigiert (`babele/dnd5e.rules.json` 4×, `scripts/babele-runtime-overrides.legacy.generated.js` 2×).
Gleicher Begriff parallel im deutschen Monster-Manual (3 Stellen) und im Glossar-`quickLookup`
nachgezogen, damit alle drei Orte denselben Begriff führen.

## [14.0.15] - 2026-07-19

### Fixed - 513 englische System-Kompendium-Link-Labels deutsch (Ziel-aufgelöst)

Nach dem Zeilenumbruch-Fix (14.0.14) blieben ~680 `@UUID[Compendium.dnd5e…]`-Links mit
rein englischer Beschriftung (Fireball, Wish, Longsword, Darkness, Quiver, Scimitar,
Succubus, Traveler's Clothes, Pact of the Blade …). Jedes Label pro Vorkommen am echten
Ziel aufgelöst (Arbeitsregel #1: Label = deutscher Name der Zielseite): **513 Vorkommen /
248 einzigartige Labels** übersetzt. Enthält 7 maschinenübersetzungs-beschädigte
Reste, denen die Umlaute/ß fehlten (Giftsprhsto → Giftsprühstoß, Grere Wiederherstellung
→ Vollständige Genesung, Hllische Zurechtweisung → Höllische Zurechtweisung …).

Sicherheit: Eine Agenten-Klassifikation trennte echte englische Namen von Fallen; jede
Entscheidung gegengeprüft. **Bewusst NICHT angefasst:**
- **Fragment-Spaltenwerte** (16), deren Ziel ein Container-Item ist: Größen
  (Tiny/Small/Large/Huge → „… Beseeltes Objekt"), Ioun-Stein-Qualitäten
  (Agility/Strength/… → „Ionenstein der/des …"), Horn-Materialien (Silver/Brass/Iron)
  und Elementarjuwelen (Emerald) — sie sind Tabellenspalten, nicht Eigennamen.
- **Deutsche Grammatik-/Numerus-Varianten** (Pfeilen, Dolche, Wurfspeere) — Numerus/Fall
  ändern würde den Satz zerstören.
- **Generische deutsche Wörter / Falschziele** (Tabelle → „Fliegender Teppich", Netz,
  Bolzen, „leichte Armbrust", hill/frost/stone → „Trank der Riesenstärke").

Verbleibend: 151 ASCII-Labels — überwiegend genau diese bewusst gelassenen. Alle drei
Wörterbuch-Skripte `node --check` OK, JSON gültig.

## [14.0.14] - 2026-07-19

### Fixed - 350 kaputte Link-Beschriftungen mit Zeilenumbruch-Defekt (\n) repariert

Über die gesamten Live-Wörterbücher (`babele-runtime-overrides.modern.generated.js`,
`babele/dnd5e.content24.json`, `babele/dnd5e.rules.json`) trugen 350 `@UUID`-Links
englische Beschriftungen mit einem `\n` mitten im Text (z. B. `{Gust of\nWind}`,
`{Figurine of\nWondrous Power}`, `{Calligrapher's\nSupplies}`) — ein Alt-Artefakt der
Wörterbuch-Generierung. In Foundry zerbrach das die Anzeige über zwei Zeilen und
verhinderte jede Übersetzung.

Auflösung nach Arbeitsregel #1 (Label = was der Link öffnet):
- **284× über die Ziel-ID** zum deutschen Namen der Zielseite aufgelöst (Windstoß,
  Magisches Geschoss, Magie bannen, Kalligraphiewerkzeuge, Vollständige Genesung …).
- **1× über den Babele-Eintragsnamen** (Charaktererschaffung).
- **65× kuratiert** für editoriale Verweise (35 einzigartige), jeweils am SRD/Glossar
  belegt: Kapitel N, X-Zauberliste / X-Merkmalstabelle / X-Merkmale (Klassennamen
  deutsch), Regeln zur Klassenkombination, Regeln zum Zauberwirken, Epische Gabe,
  Optionen der Schauerlichen Anrufungen, Schule der Hervorrufung, Abenteuerausrüstung …

Rest-`\n`-Labels danach: **0**. Alle drei Wörterbuch-Skripte bestehen `node --check`,
beide JSON-Dateien sind gültig. Das `\n` beweist auto-generierte (nicht handkuratierte)
Labels — Ziel-Auflösung ist hier eindeutig korrekt.

Bekannt/ausgenommen: zwei rein deutsche Nicht-Link-Labels mit Umbruch
(`Emanationsgröße\n(Fuß)` Tabellenkopf, `1d10 ×\n10` Würfelformel) bleiben unangetastet.

## [14.0.13] - 2026-07-19

### Fixed - base-monster alignment now translated (missing Babele converter)

The monster mapping (babele/dnd5e.monsters.json) declared `{"converter": "alignment"}` for
system.details.alignment, but no converter of that name was ever registered — so all ~325
base-system monsters showed English alignment ("Unaligned", "Lawful Evil", …).

Added `convertMonsterAlignmentRuntime` (SRD 5.2.1 map: Unaligned -> gesinnungslos, Lawful ->
Rechtschaffen, Chaotic -> Chaotisch, Good -> gut, Evil -> böse; two-word first-word-capitalised)
and registered it under the name `alignment`. Case-insensitive; unknown values pass through
unchanged; only applies on a German UI. Mirrors the handbook's own creatures (2.2.0.32).

Note: languages/race/environment/source/token converters for the same mapping are likewise
unregistered — those monster fields remain untranslated (separate follow-up).

## [14.0.12] - 2026-07-18

### Fixed - "Bedingung" → "Zustand" for real game states; two Restrained remnants

Only where an actual game-state condition is meant (SRD term "Zustand"). Trigger/weather/
requirement/licence "Bedingungen" (Control Weather tables, Geas/Imprisonment triggers, activation
conditions, CC-licence terms — 41 in total) correctly stay.

    Bedingung -> Zustand   15 spots in the modern runtime override, genus-aware (die Bedingung ->
                           den/der Zustand, die Bedingungen -> die Zustände, der Bedingung [dat.]
                           -> dem Zustand). Includes "&Reference[condition] Bedingung hat" restruc-
                           tured to "den Zustand &Reference[condition] hat".
    Restrained             removed MT glue "&Reference[Restrained]Gefesselt__" -> "&Reference[
                           Restrained]"; "den Zustand 'Gefesselt'" -> "den Zustand 'Festgesetzt'".

Ambiguous "Gefesselt"/"Bewegungsunfähig" effect labels (Entangle/net/chain flavour) were left —
"bound" is plausibly intentional there. Verified counts; JS syntax re-checked.

## [14.0.11] - 2026-07-18

### Fixed - Incapacitated/Frightened labels: capitalised remnants (SRD)

14.0.10 only caught the lowercase predicate forms; the runtime override still carried the
capitalised condition labels/names. Found via a terminology audit of this module:

    Incapacitated   "Handlungsunfähig" -> "Kampfunfähig"   50x (mapping entry, effect labels,
                    "den Zustand Handlungsunfähig", combined labels like "Bezaubert & …")
    Frightened      "Eingeschüchtert"  -> "Verängstigt"     1x (effect label under Rage)

All in scripts/babele-runtime-overrides.modern.generated.js. The module already used
"Kampfunfähig" 20x correctly alongside. Verified counts; residual 0.

Still open in this module (noted for a follow-up): "Bedingung"->"Zustand" for ~14 real
game-state cases; Restrained "Gefesselt" vs "Festgesetzt" (per-case); and the base-monster
alignment field is not translated at all (declared Babele "alignment" converter is missing).

## [14.0.10] - 2026-07-18

### Fixed - Incapacitated: handlungsunfähig → kampfunfähig (in sync with the handbook)

    Incapacitated   handlungsunfähig -> kampfunfähig   (SRD 5.2.1: "Kampfunfähig"; running text
                    lowercase. "handlungsunfähig" 0x in the SRD.)

Two predicate uses ("wenn du handlungsunfähig bist") in content24 + the modern runtime override.

## [14.0.9] - 2026-07-18

### Fixed - Ink Pen name onto the official SRD term (in sync with the handbook)

    Ink Pen   Schreibfeder -> Tintenfüller   (SRD 5.2.1: "Tintenfüller" 6x, "Schreibfeder" 0x)

Item name in the legacy runtime override (3x). The Barbarian's "Inkarnation der Wildheit"
(incarnation of ferocity) is legitimate German and was left as is. A broader "Bedingung"->
"Zustand" pass over the Babele translation (56 occurrences, mostly trigger/weather conditions
that must stay) is deferred to a dedicated audit.

## [14.0.8] - 2026-07-18

### Fixed - species-feature names pulled onto the official SRD 5.2.1 forms (in sync with the handbook)

The standalone handbook module unified these names to the official SRD 5.2.1 (its v2.2.0.27);
this brings the Babele translation of the core dnd5e system onto the same terms. Verified in
the German SRD species sections:

    Otherworldly Presence  Jenseitige Präsenz     -> Außerweltliche Präsenz   (Tiefling)
    Stone's Endurance      Steinerne Ausdauer     -> Felsenfestigkeit         (Goliath, „(Steinriese)“ stays)
    Relentless Endurance   Unerbittliche Ausdauer -> Durchhaltevermögen       (Ork; other spots already said so)
    Powerful Build         Mächtiger Körperbau    -> Kräftiger Körperbau      (Goliath)
    Drow (flavor/tables)   Dunkelelf(e/en)        -> Drow

Patched in the Babele sources (content24, tables) AND the generated runtime overrides
(modern + legacy) that babele-register.js loads live, plus one label in languages/de.json.
Every rule verified with an exact expected count; JSON re-validated. Legitimate prose
("geschärfte Sinne", "scharfe Sinne") left untouched.

## [14.0.7] - 2026-07-17

### Fixed - imperial units were labelled with metric names

A mile is 1.6 km and a cubic foot is 0.028 m³. These keys are **labels**, not
conversions - they name a value without changing it. So `10 mi` displayed as
"10 Kilometer" while meaning 16 km, and `mi` and `km` became indistinguishable in
the interface: `CONFIG.DND5E.movementUnits` showed *Kilometer / km* for both.

| Key | Original | Was | Now |
| --- | --- | --- | --- |
| `DISTANCE.Mile.Label` | Miles | `Kilometer` | `Meilen` |
| `DISTANCE.Mile.Abbreviation` | mi | `km` | `mi` |
| `DISTANCE.Mile.Template` | Miles | `Kilometer` | `Meilen` |
| `TRAVEL.Mile.Label` | Miles | `Kilometer` | `Meilen` |
| `TRAVEL.Mile.AbbreviationDay` | mi/d | `km/T` | `mi/T` |
| `TRAVEL.Mile.AbbreviationHour` | mph | `km/h` | `mi/h` |
| `VOLUME.CubicFoot.Abbreviation` | ft³ | `m³` | `ft³` |
| `VOLUME.CubicFoot.Counted.narrow` | {number}ft³ | `{number}m³` | `{number}ft³` |
| `VOLUME.CubicFoot.Counted.short` | {number} cu ft | `{number} m³` / untranslated | `{number} ft³` |

The module contradicted itself, which is what settles it: `Foot` is `Fuß` / `ft`,
`CubicFoot.Label` is `Kubikfuß`, and `DND5E.DistMi` already renders *Miles* as
`Meilen`. Only these keys pulled the other way.

Converting to metric is what the world setting **Metrische Längeneinheiten
verwenden** (`dnd5e.metricLengthUnits`) is for - it changes the number, using the
system's factor of 3.333, which is the SRD's own: 30 feet = 9 m. Renaming the unit
does not convert anything; it only makes the sheet lie.

Also `TRAVEL.Kilometer.AbbreviationDay` was `km/d` - the *d* is *day*, and the mile
key already used `/T`. Now `km/T`.

Key count verified unchanged: `languages/de.json` 3584.

## [14.0.6] - 2026-07-17

### Fixed - the runtime dictionaries had never been included

The terminology passes 14.0.1 through 14.0.3 cleaned `babele/*.json` and
`languages/de.json` and never touched
`scripts/babele-runtime-overrides.{modern,legacy}.generated.js` - 3 MB together,
imported by `babele-register.js` and therefore live. Those entries said what this
module said a year ago:

| Term | Was | Now | Evidence |
| --- | --- | --- | --- |
| Bardic Inspiration | `Bardeninspiration` (11x) | `Bardische Inspiration` | SRD 5x |
| Bardic Inspiration die | `Bardeninspirationswürfel` (9x) | `Bardische-Inspiration-Würfel` | SRD, with hyphens |
| Armor Training | `Rüstungstraining` (13x) | `Rüstungsvertrautheit` | SRD 18x |
| Tinderbox | `Zunderbüchse` (8x) | `Zunderkästchen` | SRD 11x |
| Epic Boon | `Epischer Segen` (7x) | `Epische Gabe` | SRD 26x |
| Waterskin | `Wasserschlauch` (5x) | `Trinkschlauch` | SRD 8x |
| Ability Check | `Attributsprobe` (7x) | `Attributswurf` | SRD 48x; `Attributsprobe` 0x |
| Greater Restoration | `Größere Wiederherstellung` (2x) | `Vollständige Genesung` | SRD 19x |
| Multiclassing | `Mehrklassigkeit` | `Klassenkombination` | SRD 28x |

Half of these change gender, so the article had to travel with them - "**eine**
Zunderbüchse" is "**ein** Zunderkästchen", "**eine** Attributsprobe" is "**einen**
Attributswurf". Each was read in place first. The definition of Ability Check was
doubly wrong and is now right in both respects:

    was  Eine Attributsprobe ist ein W20-Prüfung, der die Verwendung …
    now  Ein Attributswurf ist eine W20-Prüfung, die die Verwendung …

### Fixed - Ring Mail said the wrong armor

    EN   This armor is leather armor with heavy rings sewn into it.
    was  Bei dieser Rüstung handelt es sich um einen Lederpanzer, in dem …
    now  Bei dieser Rüstung handelt es sich um eine Lederrüstung, in die …

`Lederpanzer` appears 0x in the SRD. It is tempting to read it as Hide Armor -
`Fellrüstung` - because that item used to be called `Lederpanzer` in the handbook.
It is not: here it renders *leather armor*, which is `Lederrüstung` (SRD 25x).
Fellrüstung would have been a confident, wrong answer.

Key counts verified after every edit: content24 2788, rules 1350, de.json 4798;
both runtime dictionaries still import with 2174 and 2114 entries.

## [14.0.5] - 2026-07-17

### Fixed

14.0.4 renamed the two feats where they were *mentioned*, but not where they are
*named*. The runtime dictionary carries the feat's own `name` field, and it still
said the old thing, so the compendium entry itself was unchanged:

    phbftSkilled0000   name: Geübt         -> Begabt
    phbftMagicInitia   name: Magiekundiger -> Eingeweihter der Magie

Caught by asking the running game what the feats are called rather than by reading
the file - the file looked done.

Why `Begabt` and not `Geübt`, given that *proficient* is `geübt` everywhere: the
SRD entry answers it.

    EN   Skilled / Origin Feat / You gain proficiency in any combination of three
         skills or tools of your choice.
    DE   Begabt / Herkunftstalent / Du bist in drei Fertigkeiten oder Werkzeugen
         deiner Wahl in beliebiger Kombination geübt.

The feat is `Begabt`; `geübt` inside its own description is *proficient*. Naming
the feat `Geübt` would collide with the word its own text needs. Four terms, four
words: proficient = geübt, Proficiency Bonus = Übungsbonus, Skill = Fertigkeit,
Skilled = Begabt.

## [14.0.4] - 2026-07-17

### Fixed

Kept in sync with Spielerhandbuch-Deutsch 2.2.0.6, which unified the feat
vocabulary against the official German SRD 5.2.1. This module said different
things than the handbook for the same terms:

| Term | Was | Now | Evidence |
| --- | --- | --- | --- |
| `Origin feat` | `Ursprungstalent`, `Herkunfts-Talent`, and the untranslated `Origin feat` | `Herkunftstalent` | SRD 12x |
| `Epic Boon feat` | `Talente der epischen Gaben`, untranslated `Epic Boon feat` | `Epische-Gabe-Talent` | SRD 21x |
| `Fighting Style feat` | untranslated `Fighting Style feat` | `Kampfstil-Talent` | SRD 6x |
| `Ability Score Improvement` | `Attributsverbesserung` - including the feat's own name | `Attributswerterhöhung` | SRD 84x |
| `Skilled` | `Geübt` | `Begabt` | SRD 2x; `Geübt` 0x |
| `Magic Initiate` | `Magiekundiger` | `Eingeweihter der Magie` | SRD 3x; `Magiekundiger` 0x |

The English leftovers all shared one tell: a line break inside the link label -
`{Origin\nfeat}`, `{Epic\nBoon feat}`, `{Fighting\nStyle feat}`. The newline
broke the lookup of whatever translated the rest, so exactly those were skipped.

### Deliberately not changed

- **`geübt`, 168 places.** That is *proficient* ("in der Fertigkeit Akrobatik geübt")
  and correct. Only the 3 places where `Geübt` was the name of the feat *Skilled*
  were touched, anchored on the feat id `phbftSkilled0000`, never on the word.
- **`Inkarnation`, 2 places.** In the Barbarian text it is ordinary German - "eine
  Inkarnation der Wildheit eines Raubtiers" - not the Eldritch Invocation.
- **All Babele keys.** They are English and are how Babele finds the document to
  translate; only values were changed. Key counts verified unchanged after every
  edit: content24 2788, feats24 folders 46, de.json 3584, the runtime dictionaries
  2174 and 2114 entries, and both still import.

### Known limitations

70 link labels in the runtime dictionary are still English, all with the same line
break defect: `Figurine of\nWondrous Power` (9x), `Gust of\nWind` (5x), `Pact of the
Blade` (3x), `Boon of Dimensional\nTravel` (3x), `Pact of the Tome` (2x),
`Book of Shadows` (2x). Those are magic items, spells and warlock invocations - a separate
family, to be done with the SRD and the glossary rather than folded in here.

## [14.0.3] - 2026-07-16

### Fixed

Kept in sync with Spielerhandbuch-Deutsch 2.2.0.1:

| Term | Was | Now | Evidence |
| --- | --- | --- | --- |
| Dim Light | `schwaches Licht` | `dämmriges Licht` | SRD: "Dämmriges Licht, auch als Schatten bezeichnet" |
| Ball Bearings | `Kugellager` | `Metallkügelchen` | SRD 6x |
| Ink Pen | `Schreibfeder` | `Tintenfüller` | SRD 6x |

Checked and deliberately NOT changed - each is a homonym, not a stale term:

- `Verstricken` in monsters.json is the Entangle spell (it sits in a druid
  spell list next to "Mit Tieren sprechen"), not Bane.
- `{number} Kugeln` in de.json is the ammunition counter, not Ball Bearings.
- `Verkleidungsausrüstung` is the Disguise Kit, not Costume.
- `@UUID[...spells...]{Fesseln}` is the Enthrall spell, not Manacles.
- `Elementar beschwören` in monsters.json is Conjure Elemental and correct;
  only the Summon spells moved to "herbeirufen".

Babele keys verified byte-stable.

## [14.0.2] - 2026-07-16

### Fixed

Kept in sync with the Spielerhandbuch-Deutsch module, which was unified against
the official German SRD 5.2.1 in the same pass. Six terms diverged:

| Term | Was | Now | Evidence |
| --- | --- | --- | --- |
| Armor Training | `Rüstungstraining` | `Rüstungsvertrautheit` | SRD 18x |
| Waterskin | `Wasserschlauch` | `Trinkschlauch` | SRD 8x |
| Tinderbox | `Zunderbüchse` | `Zunderkästchen` | SRD 11x |
| Bardic Inspiration | `Bardeninspiration` | `Bardische Inspiration` | SRD 5x |
| Greater Restoration | `Größere Wiederherstellung` | `Vollständige Genesung` | SRD 19x |
| Halfling Nimbleness | `Halbling-Flinkheit` | `Halblingsgewandtheit` | SRD 1x |

Deliberately left unchanged after checking: `"id": "Multiattack"` and the other
143 `id` values in `babele/dnd5e.monsters.json`. These are Babele's English
matching keys, not display names -- the German name sits next to them and is
already correct (`{"id": "Multiattack", "name": "Mehrfachangriff"}`). Renaming
them would silently disable those translations. `id` is now treated as a key.

Babele keys verified byte-stable against git: `languages/de.json` 4798,
`babele/dnd5e.content24.json` 2788, `babele/dnd5e.rules.json` 1350,
`babele/dnd5e.tables24.json` 1194 -- none added, none removed.

## [14.0.1] - 2026-07-16

### Fixed

Terminology now follows the **official German System Reference Document 5.2.1**,
published by Wizards of the Coast on 2025-12-08 under CC-BY-4.0. It covers the
2024 rules edition this module translates:

    https://media.dndbeyond.com/compendium-images/srd/5.2/DE_SRD_CC_v5.2.1.pdf

This source was previously believed not to exist, and terms were derived instead
(see the correction under *Changed* below). Every entry here is now backed by a
literal quotation from it.

| Term | Was | Now | Evidence in SRD 5.2.1 (de) |
| --- | --- | --- | --- |
| D20 Test | `D20 Test` / `W20-Probe` / `W20-Test` | `W20-Prüfung` | "Solche Würfe heißen W20-Prüfungen." (39x) |
| Weapon Mastery | `Waffenmeisterschaft` | `Waffenbeherrschung` | "1. Stufe: Waffenbeherrschung" (15x) |
| Multiclassing | `Mehrklassigkeit` | `Klassenkombination` | 28x |
| condition (before a condition name) | `die Bedingung Vergiftet` | `den Zustand Vergiftet` | `Zustand` 215x |

Damage types and conditions from the previous entry were re-checked against the
SRD 5.2.1 and are all confirmed: `Wucht`, `Stich`, `Hieb`, `Feuer`, `Kälte`,
`Blitz`, `Schall`, `Säure`, `Gift`, `Nekrotisch`, `Gleißend`, `Energie`,
`Psychisch`, and all 15 condition names. `Zaubergrad` is confirmed (64x).

**`Attributswurf` was already correct here and is unchanged.** The sibling
Spielerhandbuch-Deutsch module had been unified onto `Attributsprobe`, a term
that appears 0x in the official SRD; that module was corrected to match this
one, not the other way round.

Deliberately left unchanged:

- `Fertigkeitsübung(en)`. The SRD's term is the class-table heading
  "Fertigkeiten, in denen du geübt bist" — a full sentence. In this module the
  word is a UI checkbox label (`DND5E.TRANSFORM.Setting.Keep.Skills.Label`) and
  running prose ("die Fertigkeitsübungen eines Monsters"). Substituting the
  sentence would wreck both.
- `Bedingung` as ordinary German ("ungesunden Bedingungen", "unter den
  Bedingungen der Creative Commons"). It appears 16x in the SRD in this sense.
  Only occurrences directly preceding a condition name were changed.

Babele keys are byte-stable: `languages/de.json` 4798 keys and
`babele/dnd5e.content24.json` 2788 keys before and after, none added, none
removed. `D20 Test` and `D20 Tests` remain as keys — only their labels and
values were translated.

### Changed

- README: documents SRD 5.2.1 conformance and the evidence rule for terminology.
- README: added optional beta participation guidance, including practical risk
  notes for test-only usage and backup recommendations.

### Corrected

The previous entry stated that no official German source could be sourced for
the 2024 terminology — "the D3 dictionary covers the 2014 PHB only, the D3
errata database lists no PHB24, and the German SRD is 5.1" — and tagged several
terms `derived` / `needs-official-check`. **That is no longer true.** The German
SRD 5.2.1 was published on 2025-12-08 and confirms all of them:

| Term | Status then | SRD 5.2.1 (de) |
| --- | --- | --- |
| Tier of Play -> `Stufenbereich` | `derived`, unsourced | confirmed, 13x |
| Emanation -> `Ausströmung` | from reviews only | confirmed, 91x |
| Heroic Inspiration -> `Heldische Inspiration` | from reviews only | confirmed, 15x |

The master glossary has been updated accordingly: 523 entries are now tagged
`srd-5.2.1` with the source recorded, and the `needs-official-check` backlog
dropped from 29 to 24.


## [14.0.0] - 2026-04-22
### Changed
- Adopted Foundry-visible versioning (`14.x.y`) to make target compatibility generation immediately recognizable in releases.
- Bumped module release version to `14.0.0` for the first Foundry-v14-verified line.
- Kept dual support contract: `compatibility.minimum = 13`, `compatibility.verified = 14`, and `dnd5e` requirement at `5.x`.
- Added dual render-hook coverage (`renderApplication` + `renderApplicationV2`) for runtime localization passes in mixed V13/V14 app paths.

## [1.0.7] - 2026-03-23
### Fixed
- Added missing spells folder mappings for `Cantrips` and `Supplemental Items` in both modern and legacy spell packs.
- Folder labels now resolve to German consistently in the sidebar:
  - `Cantrips` -> `Zaubertricks`
  - `Supplemental Items` -> `Zusätzliche Inhalte`

## [1.0.6] - 2026-03-23
### Fixed
- Restored class chapter subsection rendering in modern rules content (`content24`), so class TOC entries like `Ein ... werden ...`, `Als Charakter der Stufe 1`, and `Als Multiklassen-Charakter` are available consistently across all core classes.
- Added missing `phbAppendixClass` class-specific page mappings referenced by chapter embeds, eliminating class-specific gaps where only Barbarian showed the expected subsection blocks.

### Changed
- Synchronized appendix-backed class chapter structure with existing German class translations to keep chapter navigation and in-page heading anchors stable.

## [1.0.5] - 2026-03-20
### Changed
- Expanded modern/legacy damage localization compatibility by adding key-safe coverage for both flat and nested dnd5e i18n key families used across 5.x.
- Hardened runtime damage label mapping for resistance/immunity/vulnerability dialogs and physical bypass property labels.

### Fixed
- Fixed remaining English `Physical Bypasses`/hint text in damage trait dialogs by mapping the correct system keys instead of DOM-level rewrites.
- Fixed untranslated legacy damage labels (e.g. `Acid`, `Fire`, `Bludgeoning`) in dialogs that still use flat `DND5E.Damage*` keys.
- Kept Babele-safe behavior intact while removing brittle UI patching paths that could drift with system template changes.

## [1.0.4] - 2026-03-18
### Changed
- Expanded modern origins/content coverage and repaired appendix-based species/background localization paths.
- Improved runtime handling for modern origins/class-related data and additional advancement text mapping.

### Fixed
- Fixed broken/misaligned appendix translations (e.g. wrong content assignments in species pages).
- Prevented nested-embed recursion issues that could cause sluggish windows and repeated Foundry warnings.
- Improved UTF-8/encoding handling in UI labels and item names, including robust display of `ß`, `ä`, `ö`, and `ü`.

## [1.0.3] - 2026-03-17
### Changed
- Expanded modern SRD translation coverage across multiple packs (including substantial additions in spells, origins, classes/features, feats, and content journals).
- Improved metric conversion/runtime handling for additional spell fields and modern data structures.

### Notes
- Modern SRD/compendium translation is now much broader than previous releases, but still beta and not yet fully complete in all areas.

## [1.0.2] - 2026-03-15
### Changed
- Localized compendium folder names more robustly for legacy and modern sidebar structures.
- Standardized legacy SRD pack labels to include `(SRD, DE)` consistently (heroes, rules, tables, monsters).

### Fixed
- Legacy folder headers (`D&D Legacy Content`, `Character Features`, `Items & Spells`, `Monsters`) now localize reliably in-world.
- `Player's Handbook` sidebar label now localizes to `Spielerhandbuch`.

## [1.0.1] - 2026-03-15
### Changed
- Expanded runtime TOC heading localization for modern rules overview chapters.
- Centralized TOC heading map used by both context patching and DOM fallback localization.

### Fixed
- Remaining English overview headings (e.g. `Spells`, `Magic Items`, `Feats`, `Tracking Sheets`) now localize consistently in German UI.

## [1.0.0] - 2026-03-15
### Added
- First beta release (`1.0.0`).
- Stable Babele runtime mapping for equipment-focused translation in:
  - `dnd5e.items` (legacy)
  - `dnd5e.equipment24` (modern)
- Folder and subfolder translation mappings for the equipment packs.

### Changed
- README updated with German-first structure and explicit beta scope.
- Scope messaging aligned: current release focuses on equipment content.

### Fixed
- UTF-8 umlaut handling in equipment folder labels.
- Additional modern equipment folder labels completed.
