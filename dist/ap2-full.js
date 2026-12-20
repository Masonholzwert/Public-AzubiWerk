// Full-size AP2 written exams: four Handlungsschritte of 25 points around one company situation, 90 minutes.
// Own tasks in the format of the written IHK exams. The earlier short sets stay available as Kurztraining.
const fullSetNote = 'Wie in der IHK-Prüfung: vier Handlungsschritte zu je 25 Punkten rund um eine betriebliche Situation, 90 Minuten, offene Aufgaben. Plane etwa 20 Minuten je Handlungsschritt.';

const ap2FullSets = {
  anwendungsentwicklung: [
    {
      id: 'ae-software-satz', title: 'Planen eines Softwareproduktes – Prüfungssatz',
      summary: 'VeloCity GmbH: Planung einer Buchungs-App für Leihräder in vier Handlungsschritten.',
      cases: [
        hs('Anforderungen und Vorgehen', 'Die VeloCity GmbH verleiht Fahrräder an 14 Stationen. Bisher wird telefonisch reserviert. Eine App soll Reservierung, Abholung und Rückgabe abbilden. Der Geschäftsführer kann noch nicht alle Anforderungen benennen und möchte früh Zwischenstände sehen.', [
          scored(6, 'Unterscheide funktionale und nicht-funktionale Anforderungen und nenne für die App je zwei Beispiele.',
            [2, 'Funktional: was das System leisten soll. Nicht-funktional: wie gut es das leisten soll (Qualitätsmerkmale).'],
            [2, 'Zwei funktionale Beispiele, etwa Rad an einer Station reservieren, Buchung stornieren, Rückgabe erfassen.'],
            [2, 'Zwei nicht-funktionale Beispiele, etwa Antwortzeit unter 2 Sekunden, DSGVO-konforme Speicherung, Bedienbarkeit auf dem Smartphone.']),
          scored(8, 'Vergleiche das Wasserfallmodell mit Scrum und empfiehl ein Vorgehen für dieses Projekt.',
            [3, 'Wasserfall: Phasen nacheinander, Anforderungen werden früh festgelegt, spätere Änderungen sind teuer.'],
            [3, 'Scrum: kurze Sprints, priorisiertes Product Backlog, Sprint Review mit dem Auftraggeber, Änderungen lassen sich einplanen.'],
            [2, 'Empfehlung Scrum, begründet mit den unklaren Anforderungen und dem Wunsch nach Zwischenständen.']),
          scored(5, 'Formuliere die Anforderung „Kunden sollen ein Rad reservieren können“ als User Story mit zwei Akzeptanzkriterien.',
            [2, 'Form: „Als Kunde möchte ich ein Rad an einer Station reservieren, damit ich sicher eines bekomme.“'],
            [3, 'Zwei überprüfbare Akzeptanzkriterien, etwa: Nur freie Räder sind wählbar. Nach der Reservierung erscheint eine Buchungsnummer.']),
          scored(6, 'Berechne die Projektkosten laut Anlage 1 und die Amortisationszeit, wenn die App monatlich 1.150 € Personalkosten in der Telefonannahme einspart.',
            [3, 'Kosten: 2 × 120 h × 65 € = 15.600 €, 40 h × 80 € = 3.200 €, Einrichtung 1.200 €, zusammen 20.000 €.'],
            [3, 'Amortisation: 20.000 € ÷ 1.150 € je Monat ≈ 17,4 Monate, also im 18. Monat.'])
        ], [{ title: 'Kalkulationsgrundlage', body: sheet(['Position', 'Menge', 'Satz'], [['Entwicklung (2 Personen)', 'je 120 h', '65 € je h'], ['Projektleitung', '40 h', '80 € je h'], ['Einrichtung Hosting und Stores', 'pauschal', '1.200 €']]) }]),
        hs('Modellierung', 'Die App verwaltet Kunden, Fahrräder, Stationen und Buchungen. Ein Fahrrad steht zu jedem Zeitpunkt an höchstens einer Station. Eine Buchung bezieht sich auf genau ein Fahrrad und einen Kunden.', [
          scored(8, 'Erstelle ein UML-Klassendiagramm für Kunde, Fahrrad, Station und Buchung mit Attributen und Multiplizitäten. Eine Darstellung in Textform genügt.',
            [3, 'Klassen mit sinnvollen Attributen, etwa Buchung(beginn, ende, status), Fahrrad(rahmennummer, typ).'],
            [3, 'Beziehungen: Kunde 1 – 0..* Buchung, Fahrrad 1 – 0..* Buchung, Station 0..1 – 0..* Fahrrad.'],
            [2, 'Multiplizitäten an beiden Enden korrekt notiert.']),
          scored(7, 'Beschreibe die Zustände einer Buchung als UML-Zustandsdiagramm in Textform: reserviert, aktiv, abgeschlossen, storniert.',
            [3, 'Start → reserviert. reserviert → aktiv bei Abholung. aktiv → abgeschlossen bei Rückgabe.'],
            [2, 'reserviert → storniert bei Stornierung oder wenn die Abholfrist abläuft.'],
            [2, 'Ereignisse stehen an den Übergängen, abgeschlossen und storniert sind Endzustände.']),
          scored(6, 'Erkläre den Unterschied zwischen Aggregation und Komposition mit je einem Beispiel aus dem Szenario.',
            [3, 'Komposition: Das Teil existiert nicht ohne das Ganze, etwa eine Buchungsposition ohne Buchung.'],
            [3, 'Aggregation: Das Teil kann für sich existieren, etwa ein Fahrrad, das die Station wechselt.']),
          scored(4, 'Nenne zwei Vorteile eines Anwendungsfalldiagramms im Gespräch mit dem Auftraggeber.',
            [2, 'Akteure und Funktionen sind ohne technische Details verständlich.'],
            [2, 'Der Umfang des Systems wird abgegrenzt, fehlende Anwendungsfälle fallen auf.'])
        ]),
        hs('Schnittstelle und Architektur', 'Die App greift über eine REST-Schnittstelle auf den Server zu. Mehrere Kunden können gleichzeitig dasselbe Rad sehen.', [
          scored(8, 'Entwirf Endpunkte zum Abfragen freier Räder einer Station, zum Anlegen und zum Stornieren einer Buchung. Gib HTTP-Methode, Pfad und Statuscode im Erfolgsfall an.',
            [3, 'GET /stationen/{id}/fahrraeder?frei=true → 200 OK.'],
            [3, 'POST /buchungen mit fahrradId und Beginn → 201 Created.'],
            [2, 'DELETE /buchungen/{id} → 204 No Content oder PATCH mit status=storniert → 200 OK.']),
          scored(6, 'Gib ein Beispiel für die JSON-Antwort beim Anlegen einer Buchung an.',
            [3, 'Gültiges JSON mit buchungId, fahrradId, beginn im ISO-8601-Format und status.'],
            [3, 'Sinnvolle Datentypen. Keine Zahlungs- oder Zugangsdaten in der Antwort.']),
          scored(6, 'Zwei Kunden buchen im selben Moment dasselbe Rad. Wie verhindert der Server eine Doppelbuchung, und was erhält der zweite Kunde?',
            [3, 'Prüfung und Anlage in einer Transaktion, etwa mit eindeutiger Bedingung oder Sperre auf dem Fahrrad.'],
            [3, 'Die zweite Anfrage erhält 409 Conflict. Die App zeigt eine verständliche Meldung und lädt freie Räder neu.']),
          scored(5, 'Erkläre das MVC-Muster und ordne die Buchungsübersicht der App zu.',
            [3, 'Model: Daten und Geschäftslogik. View: Darstellung. Controller: verarbeitet Eingaben und steuert.'],
            [2, 'Buchungsdaten = Model, Liste in der App = View, Tippen auf „Stornieren“ wird vom Controller verarbeitet.'])
        ]),
        hs('Qualitätssicherung', 'Vor dem Start der App soll die Preisberechnung getestet werden: Jede angefangene halbe Stunde kostet 2 €, höchstens jedoch 20 € je Tag.', [
          scored(8, 'Entwickle Testfälle mit Äquivalenzklassen und Grenzwerten für die Mietdauer in Minuten mit erwartetem Preis.',
            [3, 'Grenzen der halben Stunde: 1 min → 2 €, 30 min → 2 €, 31 min → 4 €.'],
            [3, 'Tageshöchstbetrag: 270 min → 18 €, 300 min → 20 €, 301 min → 20 € statt 22 €.'],
            [2, 'Ungültige Klasse: 0 oder negative Minuten führen zu einer Fehlermeldung.']),
          scored(6, 'Unterscheide Black-Box- und White-Box-Tests und ordne Komponententest und Abnahmetest zu.',
            [3, 'Black-Box: gegen die Spezifikation ohne Kenntnis des Codes. White-Box: auf Basis des Codes, etwa mit Zweigabdeckung.'],
            [3, 'Komponententest meist White-Box durch die Entwicklung, Abnahmetest Black-Box durch den Auftraggeber.']),
          scored(6, 'Nenne drei Maßnahmen, mit denen du die personenbezogenen Daten der Kunden schützt.',
            [2, 'Verschlüsselte Übertragung mit TLS.'],
            [2, 'Passwörter nur als Hash mit Salt speichern, etwa mit bcrypt oder Argon2.'],
            [2, 'Datensparsamkeit, Rollen und Rechte oder Löschfristen.']),
          scored(5, 'Erkläre den Nutzen einer Versionsverwaltung mit Branches und Code-Reviews im Team.',
            [3, 'Änderungen sind nachvollziehbar, Teams arbeiten parallel in Branches, ältere Stände sind wiederherstellbar.'],
            [2, 'Reviews finden Fehler früh und verteilen Wissen im Team.'])
        ])
      ]
    },
    {
      id: 'ae-algorithmen-satz', title: 'Entwicklung und Umsetzung von Algorithmen – Prüfungssatz',
      summary: 'Lagerhaus Nord: Pseudocode, Sortieren und Suchen, SQL und Objektorientierung.',
      cases: [
        hs('Bestellungen auswerten', 'Das Lagerhaus Nord erhält Bestellungen als Liste von Paaren (artikel, menge). Für die Kommissionierung wird die Gesamtmenge je Artikel benötigt.', [
          scored(8, 'Schreibe eine Funktion in Pseudocode, die aus der Liste die Gesamtmenge je Artikel berechnet.',
            [3, 'Verwendet ein Dictionary oder eine Map und durchläuft die Liste einmal.'],
            [3, 'Ist der Artikel schon vorhanden, wird die Menge addiert, sonst mit der Menge angelegt.'],
            [2, 'Gibt die Map zurück, der Ablauf ist nachvollziehbar notiert.']),
          scored(6, 'Führe mit den Daten aus Anlage 1 einen Schreibtischtest durch und gib das Ergebnis an.',
            [3, 'Zwischenstände nach jeder Bestellung sind nachvollziehbar.'],
            [3, 'Ergebnis: A = 7, B = 7, C = 1.']),
          scored(5, 'Gib die Zeitkomplexität deiner Lösung an und vergleiche sie mit einer Lösung, die für jeden Artikel die ganze Liste erneut durchläuft.',
            [3, 'Eigene Lösung O(n) bei konstantem Zugriff auf die Map.'],
            [2, 'Doppelte Schleife: O(n · k), im ungünstigsten Fall O(n²).']),
          scored(6, 'Erweitere die Funktion: Bestellungen mit einer Menge ≤ 0 werden nicht gezählt, sondern in einer Fehlerliste zurückgegeben.',
            [3, 'Bedingung menge <= 0 fügt die Bestellung der Fehlerliste hinzu und überspringt sie.'],
            [3, 'Beide Ergebnisse werden zurückgegeben, gültige Mengen werden weiter korrekt summiert.'])
        ], [{ title: 'Testdaten', body: listing('[("A", 3), ("B", 2), ("A", 4), ("C", 1), ("B", 5)]') }]),
        hs('Sortieren und Suchen', 'Für die Lagerplatzsuche werden Listen sortiert und durchsucht.', [
          scored(8, 'Sortiere 7, 3, 9, 1, 5 mit Bubblesort aufsteigend und gib die Liste nach jedem Durchlauf an.',
            [4, 'Durchlauf 1: 3, 7, 1, 5, 9. Durchlauf 2: 3, 1, 5, 7, 9.'],
            [4, 'Durchlauf 3: 1, 3, 5, 7, 9. Ein vierter Durchlauf ohne Tausch beendet das Verfahren.']),
          scored(7, 'Beschreibe die binäre Suche und gib an, mit welchen Elementen bei der Suche nach 23 in [2, 5, 8, 12, 16, 23, 38, 56, 72, 91] verglichen wird. Die Mitte wird abgerundet.',
            [3, 'Voraussetzung: sortierte Liste. Mitte vergleichen und die Hälfte verwerfen, in der der Wert nicht liegen kann.'],
            [4, 'Vergleiche mit 16 (Index 4), 56 (Index 7) und 23 (Index 5, gefunden).']),
          scored(4, 'Vergleiche den Aufwand von linearer und binärer Suche bei 1.000.000 Elementen im ungünstigsten Fall.',
            [2, 'Linear: bis zu 1.000.000 Vergleiche, O(n).'],
            [2, 'Binär: etwa 20 Vergleiche, O(log n).']),
          scored(6, 'Erkläre Rekursion am Beispiel der Fakultät und nenne eine Gefahr.',
            [3, 'fak(n) = 1 für n ≤ 1, sonst n · fak(n − 1). Die Abbruchbedingung ist nötig.'],
            [3, 'Gefahr: fehlende Abbruchbedingung oder zu tiefe Rekursion führt zum Stack Overflow.'])
        ]),
        hs('Datenbankabfragen', 'Die Bestellungen liegen in einer relationalen Datenbank (Anlage 1).', [
          scored(6, 'Gib die Namen aller Kunden aus Köln alphabetisch sortiert aus.',
            [3, "SELECT name FROM Kunde WHERE ort = 'Köln'"],
            [3, 'ORDER BY name (aufsteigend).']),
          scored(7, 'Ermittle je Kunde Name und Bestellwert aller Positionen, absteigend nach Bestellwert.',
            [3, 'JOIN Kunde, Bestellung und Position über kunde_id und bestell_id.'],
            [2, 'SUM(p.menge * p.preis) mit GROUP BY k.kunde_id, k.name.'],
            [2, 'ORDER BY der Summe absteigend (DESC).']),
          scored(6, 'Gib alle Kunden aus, die noch nie bestellt haben.',
            [3, 'LEFT JOIN Bestellung und Filter WHERE b.bestell_id IS NULL.'],
            [3, 'Alternativ korrekt mit NOT EXISTS oder NOT IN.']),
          scored(6, 'Erhöhe alle Preise der Positionen von Artikel 4711 um 5 % und erkläre, warum du dafür eine Transaktion nutzt.',
            [3, 'UPDATE Position SET preis = preis * 1.05 WHERE artikel_id = 4711;'],
            [3, 'Transaktion: Bei einem Fehler wird mit ROLLBACK alles zurückgenommen. Das Ergebnis lässt sich vor dem COMMIT prüfen.'])
        ], [{ title: 'Tabellen', body: listing('Kunde(kunde_id, name, ort)\nBestellung(bestell_id, kunde_id, datum)\nPosition(bestell_id, artikel_id, menge, preis)') }]),
        hs('Objektorientierung', 'Für ein internes Abrechnungsmodul werden Konten objektorientiert modelliert.', [
          scored(7, 'Erkläre Kapselung und zeige an einer Klasse Konto, wie der Kontostand geschützt wird.',
            [3, 'Attribute sind privat, Zugriff nur über Methoden.'],
            [4, 'einzahlen(betrag) prüft betrag > 0, abheben(betrag) prüft die Deckung, es gibt keinen öffentlichen Setter für den Saldo.']),
          scored(6, 'Erkläre Vererbung und Polymorphie am Beispiel von Girokonto und Sparkonto.',
            [3, 'Eine Basisklasse Konto, die Unterklassen erben Attribute und Methoden.'],
            [3, 'abheben() wird überschrieben, etwa mit Dispo beim Girokonto, und über den Basistyp aufgerufen.']),
          scored(6, 'Beschreibe, wie der Fehler „Deckung reicht nicht“ mit Exceptions behandelt wird.',
            [3, 'abheben() wirft eine eigene Exception.'],
            [3, 'Der Aufrufer fängt sie mit try/catch und zeigt eine Meldung, der Kontostand bleibt unverändert.']),
          scored(6, 'Nenne zwei Unterschiede zwischen einem Interface und einer abstrakten Klasse.',
            [3, 'Eine abstrakte Klasse kann Attribute und implementierte Methoden enthalten.'],
            [3, 'Eine Klasse kann mehrere Interfaces implementieren, erbt aber in vielen Sprachen nur von einer Klasse.'])
        ])
      ]
    }
  ],
  systemintegration: [
    {
      id: 'si-administration-satz', title: 'Konzeption und Administration von IT-Systemen – Prüfungssatz',
      summary: 'Steuerkanzlei Berger: Server, Datensicherung, Berechtigungen und Betrieb.',
      cases: [
        hs('Server und Speicher', 'Die Steuerkanzlei Berger mit 40 Beschäftigten ersetzt zwei alte Server durch einen virtualisierten Host. Die geplanten virtuellen Maschinen stehen in Anlage 1.', [
          scored(6, 'Vergleiche Typ-1- und Typ-2-Hypervisoren und empfiehl einen für die Kanzlei.',
            [2, 'Typ 1 läuft direkt auf der Hardware (bare metal).'],
            [2, 'Typ 2 läuft auf einem Host-Betriebssystem, eher für Tests und Arbeitsplätze.'],
            [2, 'Empfehlung Typ 1 wegen Leistung, Stabilität und zentraler Verwaltung.']),
          scored(7, 'Berechne den Arbeitsspeicherbedarf mit 20 % Reserve und wähle eines der Servermodelle aus Anlage 1.',
            [4, 'Summe 88 GB, mit Reserve 105,6 GB.'],
            [3, 'Modell mit 128 GB, denn das Modell mit 96 GB reicht nicht.']),
          scored(6, 'Erkläre RAID 1, RAID 5 und RAID 10 und berechne die Nutzkapazität von RAID 5 mit vier 4-TB-Festplatten.',
            [3, 'RAID 1 spiegelt, RAID 5 verteilt Paritätsdaten und verkraftet einen Plattenausfall, RAID 10 verbindet Spiegelung und Striping.'],
            [3, 'RAID 5: (4 − 1) × 4 TB = 12 TB.']),
          scored(6, 'Begründe mit zwei Argumenten, warum ein RAID keine Datensicherung ersetzt.',
            [3, 'Versehentliches Löschen, Ransomware oder logische Fehler werden sofort mitgespiegelt.'],
            [3, 'Kein Schutz bei Brand, Diebstahl oder Controllerdefekt und keine älteren Versionsstände.'])
        ], [{ title: 'Geplante VMs und Servermodelle', body: sheet(['VM', 'RAM'], [['Domänencontroller', '8 GB'], ['Dateiserver', '16 GB'], ['Dokumentenmanagement', '32 GB'], ['Mailserver', '24 GB'], ['Reserve Hypervisor', '8 GB']]) + '<p>Servermodelle: S1 mit 96 GB, S2 mit 128 GB, S3 mit 256 GB RAM.</p>' }]),
        hs('Datensicherung', 'Die Kanzlei sichert sonntags voll. Montag bis Samstag wird abends zusätzlich gesichert. Am Donnerstagmorgen müssen die Daten auf den Stand vom Mittwochabend zurückgesetzt werden.', [
          scored(8, 'Erkläre Voll-, inkrementelle und differenzielle Sicherung und gib an, welche Sicherungen für die Wiederherstellung jeweils benötigt werden.',
            [3, 'Inkrementell sichert die Änderungen seit der letzten Sicherung, differenziell die Änderungen seit der letzten Vollsicherung.'],
            [3, 'Inkrementell: Voll vom Sonntag sowie Montag, Dienstag und Mittwoch.'],
            [2, 'Differenziell: Voll vom Sonntag und die Sicherung vom Mittwoch.']),
          scored(6, 'Erkläre die 3-2-1-Regel und wende sie auf die Kanzlei an.',
            [3, 'Drei Kopien, zwei verschiedene Medien, eine Kopie außer Haus.'],
            [3, 'Beispiel: Produktivdaten, Sicherung auf NAS, verschlüsselte Kopie offline oder in der Cloud, gegen Ransomware unveränderbar.']),
          scored(5, 'Berechne die Dauer einer Vollsicherung von 1,8 TB bei effektiv 200 MB/s.',
            [3, '1,8 TB = 1.800.000 MB, 1.800.000 ÷ 200 = 9.000 s.'],
            [2, '9.000 s = 2,5 Stunden. Mit binären Einheiten sind etwa 2,6 Stunden ebenfalls richtig.']),
          scored(6, 'Wie stellst du sicher, dass die Sicherungen im Ernstfall funktionieren?',
            [3, 'Regelmäßige, dokumentierte Wiederherstellungstests.'],
            [3, 'Überwachung der Sicherungsjobs mit Alarm bei Fehlern und klarer Zuständigkeit.'])
        ]),
        hs('Benutzer und Berechtigungen', 'Im Ordner „Mandanten“ sollen Steuerberater Dateien ändern und das Sekretariat Dateien nur lesen dürfen.', [
          scored(7, 'Entwirf ein Berechtigungskonzept nach dem AGDLP-Prinzip.',
            [3, 'Benutzerkonten kommen in globale Gruppen, etwa GG_Steuerberater und GG_Sekretariat.'],
            [2, 'Globale Gruppen werden domänenlokalen Gruppen zugeordnet, etwa DL_Mandanten_Ändern und DL_Mandanten_Lesen.'],
            [2, 'Berechtigungen werden nur den domänenlokalen Gruppen auf der Ressource erteilt.']),
          scored(6, 'Erkläre das Prinzip der minimalen Rechte und zwei Folgen für Administratorkonten.',
            [2, 'Jede Person erhält nur die Rechte, die sie für ihre Aufgabe braucht.'],
            [4, 'Getrennte Admin-Konten ohne Nutzung im Alltag, MFA oder zeitlich begrenzte Rechte.']),
          scored(6, 'Eine Mitarbeiterin verlässt die Kanzlei. Beschreibe vier Schritte im Offboarding.',
            [6, 'Etwa Konto deaktivieren, Passwörter und Tokens widerrufen, Geräte zurücknehmen, Postfach und Daten übergeben, Gruppen entfernen, dokumentieren.']),
          scored(6, 'Erkläre den Unterschied zwischen Authentifizierung und Autorisierung und beschreibe MFA.',
            [3, 'Authentifizierung prüft die Identität, Autorisierung legt die Rechte fest.'],
            [3, 'MFA kombiniert mindestens zwei Faktoren aus Wissen, Besitz und Inhärenz.'])
        ]),
        hs('Betrieb und Überwachung', 'Der Server soll überwacht werden. Die Kanzlei verlangt im Monat (30 Tage) eine Verfügbarkeit von 99,5 %.', [
          scored(8, 'Schreibe ein Skript in Pseudocode, PowerShell oder Bash, das täglich alle Laufwerke prüft und eine Warnung protokolliert, wenn weniger als 10 % frei sind.',
            [3, 'Laufwerke ermitteln und in einer Schleife durchlaufen.'],
            [3, 'Freien Anteil berechnen (frei ÷ gesamt) und mit 0,1 vergleichen.'],
            [2, 'Ausgabe ins Log oder per E-Mail, täglicher Start über Aufgabenplanung oder cron.']),
          scored(6, 'Nenne drei Werte, die du am Server überwachst, mit je einem sinnvollen Schwellwert.',
            [6, 'Etwa CPU über 90 % für 10 Minuten, freier Speicher unter 10 %, RAID-Status nicht optimal, fehlgeschlagener Sicherungsjob, gestoppter Dienst.']),
          scored(5, 'Erkläre den Unterschied zwischen Incident und Problem im IT-Service-Management.',
            [3, 'Incident: ungeplante Störung, der Dienst wird schnell wiederhergestellt.'],
            [2, 'Problem: die Ursache eines oder mehrerer Incidents, sie wird dauerhaft beseitigt.']),
          scored(6, 'Berechne die höchstens zulässige Ausfallzeit im Monat.',
            [3, '30 × 24 h = 720 h, davon 0,5 % = 3,6 h.'],
            [3, '3,6 h = 3 Stunden und 36 Minuten.'])
        ])
      ]
    },
    {
      id: 'si-netze-satz', title: 'Analyse und Entwicklung von Netzwerken – Prüfungssatz',
      summary: 'Möbelwerk Krause: Subnetting, VLANs, IPv6 und Netzwerksicherheit.',
      cases: [
        hs('Adressierung', 'Das Möbelwerk Krause trennt sein Netz 192.168.40.0/24 in vier gleich große Bereiche: Verwaltung, Produktion, Server und Gäste.', [
          scored(10, 'Bilde vier gleich große Subnetze. Gib Präfix, Maske sowie je Netz Netzadresse, ersten und letzten Host und Broadcast an.',
            [4, 'Präfix /26, Maske 255.255.255.192, 62 Hosts je Netz.'],
            [6, '192.168.40.0 (Hosts .1–.62, Broadcast .63), .64 (.65–.126, .127), .128 (.129–.190, .191), .192 (.193–.254, .255).']),
          scored(6, 'Wie viele Hosts sind in einem /22-Netz möglich? Gib die Maske an.',
            [3, '2¹⁰ − 2 = 1.022 Hosts.'],
            [3, 'Maske 255.255.252.0.']),
          scored(5, 'Können 192.168.40.70/26 und 192.168.40.130/26 ohne Router kommunizieren? Begründe.',
            [3, '.70 liegt im Netz .64/26, .130 im Netz .128/26.'],
            [2, 'Verschiedene Netze, deshalb ist ein Router oder Layer-3-Switch nötig.']),
          scored(4, 'Nenne zwei Vorteile der Aufteilung in Subnetze.',
            [4, 'Kleinere Broadcast-Domänen, Trennung aus Sicherheitsgründen, bessere Struktur und Fehlersuche.'])
        ]),
        hs('VLANs und Switching', 'Die Bereiche werden auf gemeinsamen Switches als VLANs umgesetzt. Die Switches sind redundant miteinander verbunden.', [
          scored(7, 'Erkläre VLANs sowie Access- und Trunk-Ports nach IEEE 802.1Q.',
            [3, 'VLANs trennen Broadcast-Domänen logisch auf derselben Hardware.'],
            [4, 'Access-Port: ein VLAN, ungetaggt. Trunk: mehrere VLANs, Frames tragen ein Tag mit der VLAN-ID.']),
          scored(6, 'Wie kommunizieren Verwaltung und Produktion miteinander, und wie wird das Gäste-VLAN abgeschottet?',
            [3, 'Inter-VLAN-Routing über Layer-3-Switch oder Router.'],
            [3, 'ACL oder Firewall: Gäste erreichen nur das Internet, keine internen Netze.']),
          scored(6, 'Wie lernt ein Switch seine MAC-Adresstabelle, und was passiert bei unbekannter Ziel-MAC?',
            [3, 'Er speichert die Quell-MAC eines Frames mit dem Eingangsport.'],
            [3, 'Unbekannte Ziele werden an alle Ports des VLANs außer dem Eingangsport geflutet.']),
          scored(6, 'Wozu dient das Spanning Tree Protocol?',
            [3, 'Es verhindert Schleifen in redundanten Layer-2-Netzen und damit Broadcast-Stürme.'],
            [3, 'Redundante Ports werden blockiert und bei Ausfall aktiviert.'])
        ]),
        hs('IPv6 und Dienste', 'Das Werk führt IPv6 ein. Gleichzeitig melden Nutzer, dass Webseiten nicht laden.', [
          scored(6, 'Kürze 2001:0db8:0000:0000:0a00:0000:0000:0001 so weit wie möglich.',
            [3, 'Führende Nullen je Block entfallen.'],
            [3, '2001:db8::a00:0:0:1. Bei gleich langen Nullblöcken wird der erste gekürzt, „::“ nur einmal.']),
          scored(6, 'Erkläre SLAAC und den Unterschied zu DHCPv6.',
            [3, 'SLAAC: Der Router meldet das Präfix, der Host bildet seine Adresse selbst.'],
            [3, 'DHCPv6 vergibt Adressen zentral und kann sie nachvollziehbar dokumentieren.']),
          scored(7, 'Ein Client erreicht www.beispiel.de nicht, 8.8.8.8 antwortet aber auf ping. Beschreibe dein Vorgehen.',
            [3, 'Netz und Gateway funktionieren, die Namensauflösung ist verdächtig.'],
            [4, 'Mit nslookup oder dig prüfen, DNS-Server in der Konfiguration kontrollieren, Cache leeren, Port 53 in der Firewall prüfen.']),
          scored(6, 'Gib zu HTTPS, DNS, SSH und SMTP den Standardport und das Transportprotokoll an.',
            [6, 'HTTPS 443/TCP, DNS 53/UDP und TCP, SSH 22/TCP, SMTP 25/TCP (Einlieferung 587).'])
        ]),
        hs('WLAN und Sicherheit', 'Für Mitarbeitende und Gäste wird ein neues WLAN aufgebaut. Außendienstler sollen von unterwegs auf interne Systeme zugreifen.', [
          scored(7, 'Vergleiche WPA2-Personal, WPA3-Personal und WPA2/3-Enterprise und empfiehl Lösungen für Mitarbeitende und Gäste.',
            [3, 'Personal: gemeinsamer Schlüssel. WPA3 mit SAE schützt besser gegen Wörterbuchangriffe.'],
            [4, 'Enterprise mit 802.1X und RADIUS für Mitarbeitende. Gäste getrennt mit eigener SSID, eigenem VLAN und Captive Portal.']),
          scored(6, 'Wie lange dauert die Übertragung von 6 GB über eine Leitung mit 100 Mbit/s?',
            [3, '6 GB × 8 = 48.000 Mbit.'],
            [3, '48.000 ÷ 100 = 480 s = 8 Minuten.']),
          scored(6, 'Erkläre den Zweck einer DMZ und beschreibe einen Aufbau mit zwei Firewalls.',
            [3, 'Von außen erreichbare Dienste werden vom internen Netz getrennt.'],
            [3, 'Internet – äußere Firewall – DMZ mit Webserver – innere Firewall – internes Netz.']),
          scored(6, 'Nenne drei Vorteile eines VPN für den Außendienst und einen Nachteil.',
            [4, 'Verschlüsselter Tunnel, Zugriff auf interne Ressourcen, Authentifizierung der Nutzer.'],
            [2, 'Nachteil: Bandbreite und Latenz über den Firmenanschluss oder Verwaltungsaufwand.'])
        ])
      ]
    }
  ],
  datenprozess: [
    {
      id: 'dp-prozess-satz', title: 'Durchführen einer Prozessanalyse – Prüfungssatz',
      summary: 'Versandhaus Hellwig: Retourenprozess aufnehmen, auswerten, automatisieren und dokumentieren.',
      cases: [
        hs('Prozess aufnehmen', 'Das Versandhaus Hellwig bearbeitet 6.000 Retouren im Jahr. Kunden beschweren sich über lange Wartezeiten bis zur Gutschrift. Den Ablauf und die gemessenen Zeiten zeigen die Anlagen.', [
          scored(7, 'Modelliere den Retourenprozess aus Anlage 1 als BPMN-Diagramm oder EPK. Eine Darstellung in Textform genügt.',
            [3, 'Startereignis „Retoure eingegangen“, Aktivitäten in der richtigen Reihenfolge.'],
            [2, 'Exklusive Verzweigung „Ware einwandfrei?“ mit beiden Zweigen.'],
            [2, 'Rollen oder Lanes für Lager, Buchhaltung und Kundenservice, Endereignisse.']),
          scored(6, 'Berechne die Durchlaufzeit aus Anlage 2 und den Anteil der Liegezeit.',
            [3, 'Durchlaufzeit 20 h + 0,5 h + 15 h + 0,5 h = 36 h.'],
            [3, 'Liegezeit 35 h ÷ 36 h ≈ 97,2 %.']),
          scored(6, 'Nenne drei Ursachen für lange Liegezeiten und je eine Maßnahme.',
            [6, 'Etwa Stapelbearbeitung → laufende Bearbeitung, Medienbruch → digitale Erfassung, unklare Zuständigkeit → feste Rollen und Vertretung.']),
          scored(6, 'Formuliere zwei messbare Kennzahlen (KPIs) für den verbesserten Prozess.',
            [6, 'Mit Messgröße, Zielwert und Zeitraum, etwa „90 % der Gutschriften innerhalb von 48 Stunden“ oder „Fehlerquote unter 2 % pro Monat“.'])
        ], [
          { title: 'Ablauf laut Lagerleitung', body: '<p>Die Retoure trifft im Lager ein. Das Lager prüft den Zustand. Ist die Ware einwandfrei, wird sie wieder eingelagert und die Buchhaltung erstellt die Gutschrift. Andernfalls informiert der Kundenservice den Kunden und entscheidet über Kulanz.</p>' },
          { title: 'Gemessene Zeiten', body: sheet(['Schritt', 'Art', 'Dauer'], [['Warten auf Prüfung', 'Liegezeit', '20 h'], ['Zustand prüfen', 'Bearbeitung', '0,5 h'], ['Warten auf Buchhaltung', 'Liegezeit', '15 h'], ['Gutschrift erstellen', 'Bearbeitung', '0,5 h']]) }
        ]),
        hs('Prozessdaten auswerten', 'Aus dem Warenwirtschaftssystem wird ein Event-Log exportiert, um den tatsächlichen Ablauf mit Process Mining zu analysieren.', [
          scored(7, 'Welche drei Merkmale braucht ein Event-Log mindestens? Begründe jeweils.',
            [3, 'Fall-ID, Aktivität und Zeitstempel.'],
            [4, 'Fall-ID ordnet Ereignisse einer Retoure zu, die Aktivität beschreibt den Schritt, der Zeitstempel liefert Reihenfolge und Dauer.']),
          scored(6, 'Bei 8 % der Fälle fehlen Zeitstempel. Wie gehst du vor?',
            [3, 'Anteil und Muster prüfen: zufällig oder systematisch, etwa nur an einem Standort.'],
            [3, 'Regel festlegen und dokumentieren: ausschließen, nachpflegen oder gesondert auswerten, Auswirkungen benennen.']),
          scored(6, 'Formuliere eine SQL-Abfrage für die durchschnittliche Bearbeitungsdauer je Aktivität aus Event(fall_id, aktivitaet, start, ende).',
            [3, 'AVG über die Differenz von ende und start mit einer passenden Datumsfunktion.'],
            [3, 'GROUP BY aktivitaet.']),
          scored(6, 'Erkläre den Unterschied zwischen Soll-Prozess und tatsächlichem Prozess und warum Abweichungen wichtig sind.',
            [3, 'Soll: dokumentiertes Modell. Ist: aus den Daten rekonstruierter Ablauf.'],
            [3, 'Abweichungen zeigen Schleifen, Umgehungen und Risiken für Qualität oder Vorgaben.'])
        ]),
        hs('Automatisieren und bewerten', 'Die Prüfung von Gutschriften soll teilweise automatisiert werden. Die Lösung kostet einmalig 18.000 € und jährlich 2.400 €. Sie spart 0,2 Stunden je Retoure bei 45 € je Stunde.', [
          scored(8, 'Berechne die jährliche Einsparung und die Amortisationszeit.',
            [4, '6.000 × 0,2 h = 1.200 h × 45 € = 54.000 €, abzüglich 2.400 € = 51.600 € netto im Jahr.'],
            [4, '18.000 € ÷ 51.600 € ≈ 0,35 Jahre, also etwa 4,2 Monate.']),
          scored(6, 'Nenne zwei Voraussetzungen, unter denen sich ein Prozessschritt für Robotic Process Automation eignet.',
            [6, 'Regelbasiert, strukturierte digitale Daten, viele Wiederholungen, stabile Oberflächen.']),
          scored(5, 'Nenne zwei Risiken der Automatisierung und eine Gegenmaßnahme.',
            [3, 'Ausfall bei geänderten Oberflächen, Fehler werden massenhaft wiederholt.'],
            [2, 'Überwachung, Ausnahmen an Menschen übergeben, Tests vor Änderungen.']),
          scored(6, 'Wie bindest du die Beschäftigten in die Prozessänderung ein?',
            [6, 'Früh informieren, an der Ist-Aufnahme beteiligen, schulen, Feedback einholen. Bei Leistungsauswertung den Betriebsrat beteiligen (§ 87 BetrVG).'])
        ]),
        hs('Datenschutz und Ergebnis', 'Die Ergebnisse sollen der Geschäftsleitung vorgestellt und der Prozess dokumentiert werden. Das Event-Log enthält eine Bearbeiter-ID.', [
          scored(7, 'Prüfe, ob das Event-Log personenbezogene Daten enthält, und nenne zwei Schutzmaßnahmen.',
            [3, 'Bearbeiter-ID und gegebenenfalls Kundendaten sind personenbezogen.'],
            [4, 'Pseudonymisierung, Zugriffsbeschränkung, Zweckbindung, Löschkonzept, Beteiligung des Betriebsrats.']),
          scored(6, 'Unterscheide Anonymisierung und Pseudonymisierung.',
            [3, 'Anonymisiert: Personenbezug nicht mehr herstellbar, die DSGVO gilt nicht mehr.'],
            [3, 'Pseudonymisiert: mit Zusatzwissen wieder zuordenbar, weiterhin personenbezogen.']),
          scored(6, 'Welche Diagramme wählst du für die Durchlaufzeit je Monat und für die Anteile der Retourengründe?',
            [3, 'Linien- oder Säulendiagramm für den zeitlichen Verlauf.'],
            [3, 'Sortiertes Balkendiagramm für die Anteile. Ein Kreisdiagramm nur bei wenigen Gründen.']),
          scored(6, 'Nenne drei Inhalte einer Prozessdokumentation.',
            [6, 'Prozessmodell, Rollen und Verantwortlichkeiten, Kennzahlen, Schnittstellen, Version und Änderungshistorie.'])
        ])
      ]
    },
    {
      id: 'dp-daten-satz', title: 'Sicherstellen der Datenqualität – Prüfungssatz',
      summary: 'Großhandel Brandt: Datenqualität prüfen, normalisieren, aufbereiten und schützen.',
      cases: [
        hs('Datenqualität prüfen', 'Der Großhandel Brandt will seine Kundendaten in ein neues CRM übernehmen. Einen Auszug zeigt Anlage 1.', [
          scored(8, 'Nenne vier Datenqualitätsprobleme im Auszug und die betroffene Qualitätsdimension.',
            [8, 'Etwa Dublette 1001/1002 (Eindeutigkeit), fehlende E-Mail bei 1003 (Vollständigkeit), vierstellige PLZ bei 1003 (Gültigkeit), PLZ 80331 passt nicht zu Berlin (Konsistenz), E-Mail „becker@“ ungültig (Gültigkeit). Je 2 Punkte.']),
          scored(6, 'Formuliere drei Prüfregeln, die solche Fehler bei der Eingabe verhindern.',
            [6, 'Etwa PLZ genau fünf Ziffern, E-Mail-Format prüfen, Pflichtfelder, Dublettenprüfung, Abgleich von PLZ und Ort.']),
          scored(5, 'Schreibe eine SQL-Abfrage, die E-Mail-Adressen findet, die mehrfach vorkommen.',
            [3, 'SELECT email, COUNT(*) FROM Kunde GROUP BY email'],
            [2, 'HAVING COUNT(*) > 1']),
          scored(6, 'Erkläre an zwei Beispielen, welche Folgen schlechte Datenqualität für den Betrieb hat.',
            [6, 'Etwa Fehlversand und Kosten, falsche Entscheidungen, Verstoß gegen den Grundsatz der Richtigkeit (Art. 5 DSGVO), unzufriedene Kunden.'])
        ], [{ title: 'Auszug Kundendaten', body: sheet(['Nr.', 'Name', 'PLZ', 'Ort', 'E-Mail'], [['1001', 'Müller GmbH', '50667', 'Köln', 'info@mueller.de'], ['1002', 'Mueller GmbH', '50667', 'Koeln', 'info@mueller.de'], ['1003', 'Schmidt KG', '5067', 'Köln', ''], ['1004', 'Becker AG', '80331', 'Berlin', 'becker@']]) }]),
        hs('Datenmodell', 'Aufträge werden bisher in einer einzigen Tabelle gespeichert: Auftrag(auftrag_nr, datum, kunde_nr, kunde_name, artikel_nr, artikel_bez, menge, preis). Ein Auftrag kann mehrere Artikel enthalten.', [
          scored(9, 'Überführe die Tabelle in die dritte Normalform.',
            [3, '1. NF: atomare Werte, je Auftrag und Artikel eine Zeile.'],
            [3, '2. NF: Position(auftrag_nr, artikel_nr, menge) und Artikel(artikel_nr, artikel_bez, preis) getrennt.'],
            [3, '3. NF: Kunde(kunde_nr, kunde_name) getrennt, Auftrag(auftrag_nr, datum, kunde_nr).']),
          scored(5, 'Erkläre Primärschlüssel, Fremdschlüssel und referentielle Integrität.',
            [5, 'Der Primärschlüssel identifiziert eine Zeile eindeutig. Ein Fremdschlüssel verweist auf den Primärschlüssel einer anderen Tabelle. Referentielle Integrität verhindert Verweise auf nicht vorhandene Datensätze.']),
          scored(5, 'Wann kann eine bewusste Denormalisierung sinnvoll sein?',
            [5, 'Für Auswertungen und Data Warehouses mit vielen Lesezugriffen, wenn Redundanz kontrolliert gepflegt wird.']),
          scored(6, 'Unterscheide eine operative Datenbank (OLTP) von einem Data Warehouse (OLAP).',
            [3, 'OLTP: viele kleine Schreib- und Lesezugriffe im Tagesgeschäft, normalisiert.'],
            [3, 'OLAP: Auswertungen über große, historisierte Datenmengen, oft denormalisiert, etwa im Sternschema.'])
        ]),
        hs('Daten aufbereiten', 'Die Verkaufsdaten von drei Filialen werden zusammengeführt. Eine Filiale meldet diese Tagesumsätze: 120 €, 130 €, 125 €, 135 € und 990 €.', [
          scored(7, 'Beschreibe die Schritte eines ETL-Prozesses für die drei Filialen.',
            [7, 'Extract aus den Quellsystemen, Transform mit Bereinigung, einheitlichen Formaten und Dublettenprüfung, Load ins Zielsystem, mit Protokollierung.']),
          scored(8, 'Berechne Mittelwert und Median und beurteile, welcher Wert aussagekräftiger ist.',
            [3, 'Mittelwert 1.500 € ÷ 5 = 300 €.'],
            [3, 'Median 130 €.'],
            [2, 'Der Median ist robuster, weil der Ausreißer 990 € den Mittelwert verzerrt.']),
          scored(5, 'Wie gehst du mit dem Wert 990 € um?',
            [5, 'Ursache klären (Eingabefehler oder echte Großbestellung), Entscheidung dokumentieren und nicht ungeprüft löschen.']),
          scored(5, 'Erkläre den Unterschied zwischen Korrelation und Kausalität an einem Beispiel.',
            [5, 'Korrelation: zwei Größen verändern sich gemeinsam. Kausalität: die eine verursacht die andere. Beispiel: Eis- und Getränkeverkauf steigen beide durch warmes Wetter.'])
        ]),
        hs('Verantwortung und Schutz', 'Brandt führt ein Data-Governance-Konzept ein und überträgt auch Bewerberdaten in ein neues System.', [
          scored(7, 'Erläutere die Rollen Data Owner und Data Steward.',
            [4, 'Data Owner: fachlich verantwortlich, entscheidet über Zugriff und Qualitätsanforderungen.'],
            [3, 'Data Steward: setzt Regeln im Alltag um, pflegt Definitionen und überwacht die Qualität.']),
          scored(6, 'Nenne drei Grundsätze für die Verarbeitung personenbezogener Daten nach Art. 5 DSGVO.',
            [6, 'Etwa Rechtmäßigkeit, Zweckbindung, Datenminimierung, Richtigkeit, Speicherbegrenzung, Integrität und Vertraulichkeit.']),
          scored(6, 'Entwirf ein Löschkonzept für Bewerberdaten.',
            [6, 'Zweck und Frist festlegen (etwa sechs Monate nach Absage), Verantwortliche benennen, automatisch löschen, Löschung protokollieren.']),
          scored(6, 'Wie stellst du die Integrität der Daten bei der Übertragung zwischen Systemen sicher?',
            [6, 'Prüfsummen oder Hashes, TLS, Validierung, Abgleich von Datensatzzahlen, Transaktionen.'])
        ])
      ]
    }
  ],
  digitalevernetzung: [
    {
      id: 'dv-diagnose-satz', title: 'Diagnose und Störungsbeseitigung in vernetzten Systemen – Prüfungssatz',
      summary: 'Kunststoffwerk Peters: Netzstörungen, IoT-Protokolle, OT-Sicherheit und Messtechnik.',
      cases: [
        hs('Störung analysieren', 'Im Kunststoffwerk Peters liefert ein Temperatursensor an Spritzgussmaschine 4 seit heute früh keine Daten mehr. Das Gateway der Maschine zeigt die Ausgabe aus Anlage 1.', [
          scored(7, 'Beschreibe ein systematisches Vorgehen entlang des OSI-Modells.',
            [3, 'Von unten nach oben: Kabel, Link und Stromversorgung, dann Sicherungsschicht, dann IP und Erreichbarkeit, dann Anwendung.'],
            [4, 'Konkrete Werkzeuge wie Link-Status, ARP-Tabelle, ping, traceroute, Port-Test und Logs. Änderungen dokumentieren.']),
          scored(6, 'Werte die Ausgabe in Anlage 1 aus und nenne die wahrscheinliche Ursache.',
            [3, '169.254.x.x ist eine APIPA-Adresse: Das Gateway hat keine Adresse vom DHCP-Server erhalten.'],
            [3, 'DHCP-Server, VLAN-Zuordnung des Switchports und Verbindung prüfen, danach die Adresse neu anfordern.']),
          scored(6, 'Ordne die Fehlerbilder einer OSI-Schicht zu: defekter Stecker, Duplex-Mismatch, falsches Standardgateway, abgelaufenes TLS-Zertifikat.',
            [6, 'Stecker Schicht 1, Duplex-Mismatch Schicht 1/2, Gateway Schicht 3, Zertifikat Schichten 5–7.']),
          scored(6, 'Nenne drei Angaben, die in ein Störungsticket gehören.',
            [6, 'Betroffenes Gerät oder Dienst, Fehlerbild mit Zeitpunkt, Auswirkung und Priorität, bisherige Schritte, Ansprechperson.'])
        ], [{ title: 'Ausgabe am Gateway', body: listing('Ethernet-Adapter LAN:\n   Verbindungsstatus . . . : verbunden, 1 Gbit/s\n   IPv4-Adresse  . . . . . : 169.254.12.7\n   Subnetzmaske  . . . . . : 255.255.0.0\n   Standardgateway . . . . :') }]),
        hs('Industrielle Kommunikation', 'Die Maschinendaten werden per MQTT an eine Auswertung übertragen. Einige Sensoren liefern ein analoges 4–20-mA-Signal.', [
          scored(7, 'Erkläre das Publish-Subscribe-Prinzip von MQTT mit Broker, Topic und QoS.',
            [3, 'Clients veröffentlichen Nachrichten unter Topics, der Broker verteilt sie an Abonnenten.'],
            [4, 'QoS 0 höchstens einmal, QoS 1 mindestens einmal, QoS 2 genau einmal.']),
          scored(6, 'Vergleiche MQTT und OPC UA für die Anbindung von Maschinen.',
            [3, 'MQTT: leichtgewichtig, für Telemetrie geeignet, braucht einen Broker, Datenformat frei.'],
            [3, 'OPC UA: standardisiertes Informationsmodell und Semantik, integrierte Sicherheitsfunktionen.']),
          scored(6, 'Ein Sensor liefert 4–20 mA für 0–100 °C. Welche Temperatur entspricht 14 mA?',
            [3, '(14 mA − 4 mA) ÷ 16 mA × 100 °C.'],
            [3, '62,5 °C.']),
          scored(6, 'Warum beginnt das Signal bei 4 mA und nicht bei 0 mA?',
            [6, 'Live Zero: Ein Drahtbruch (0 mA) lässt sich vom Messwert 0 °C unterscheiden, und der Sensor kann über die Schleife versorgt werden.'])
        ]),
        hs('Sicherheit in der Produktion', 'Büro- und Produktionsnetz sind bisher nicht getrennt. Am Gateway fallen viele fehlgeschlagene Anmeldungen auf.', [
          scored(7, 'Beschreibe, wie du Büro- und Produktionsnetz nach dem Zonenmodell trennst.',
            [3, 'Zonen mit gleichem Schutzbedarf bilden, etwa Büro, Produktion, Fernwartung.'],
            [4, 'Übergänge nur über kontrollierte Verbindungen mit Firewall und Freigaben nach dem Prinzip „so wenig wie möglich“.']),
          scored(6, 'Nenne drei Maßnahmen gegen Angriffe auf IoT-Geräte.',
            [6, 'Standardpasswörter ändern, Firmware aktualisieren, ungenutzte Dienste abschalten, Netz segmentieren, verschlüsselte Protokolle nutzen.']),
          scored(6, 'Wie reagierst du auf die fehlgeschlagenen Anmeldungen?',
            [3, 'Quelle und Muster im Log prüfen, betroffenes Konto sperren oder Zugriff begrenzen.'],
            [3, 'Vorfall melden und dokumentieren, Passwort und Zugang härten, etwa mit MFA oder Sperrzeiten.']),
          scored(6, 'Erkläre Vertraulichkeit, Integrität und Verfügbarkeit mit Beispielen aus der Produktion.',
            [6, 'Vertraulichkeit: Rezepturen bleiben geheim. Integrität: Sollwerte werden nicht unbemerkt verändert. Verfügbarkeit: die Steuerung bleibt erreichbar.'])
        ]),
        hs('Messen und dokumentieren', 'Nach einem Umbau wird die Verkabelung gemessen. An einem Switch hängen 12 PoE-Kameras.', [
          scored(7, 'Die Messung einer Cat-6A-Strecke zeigt „NEXT fail“. Was bedeutet das, und was tust du?',
            [3, 'Das Nahnebensprechen zwischen Adernpaaren am Messende ist zu hoch.'],
            [4, 'Auflegung prüfen (Verdrillung bis zum Kontakt), Stecker oder Dose neu anschließen, erneut messen und dokumentieren.']),
          scored(6, 'Jede Kamera braucht 6,5 W, der Switch hat ein PoE-Budget von 90 W und eine Grundlast von 40 W. Reicht das Budget?',
            [3, '12 × 6,5 W = 78 W, das Budget von 90 W reicht.'],
            [3, 'Reserve 12 W. Gesamtaufnahme des Switches etwa 118 W plus Verluste.']),
          scored(6, 'Nenne drei Inhalte einer Netzwerkdokumentation.',
            [6, 'Netzplan, IP- und VLAN-Plan, Port-Belegung, Messprotokolle, Zugangsdaten-Verwaltung, Änderungshistorie.']),
          scored(6, 'Unterscheide Inspektion, Wartung und Instandsetzung.',
            [6, 'Inspektion stellt den Zustand fest, Wartung erhält den Sollzustand, Instandsetzung stellt die Funktion wieder her.'])
        ])
      ]
    },
    {
      id: 'dv-betrieb-satz', title: 'Betrieb und Erweiterung von vernetzten Systemen – Prüfungssatz',
      summary: 'Kunststoffwerk Peters: Halle 3 erweitern, Daten verarbeiten, Betrieb absichern, Kosten bewerten.',
      cases: [
        hs('Erweiterung planen', 'Halle 3 erhält 40 neue Sensoren und zwei Gateways. Das Werk nutzt das Netz 10.20.0.0/16.', [
          scored(8, 'Plane ein /24-Netz für die Sensoren und ein /27-Netz für die Gateways.',
            [4, 'Etwa 10.20.30.0/24 für Sensoren mit 254 nutzbaren Adressen und Reserve.'],
            [4, 'Etwa 10.20.31.0/27 für Gateways: 30 Hosts, Netzadresse .0, Broadcast .31.']),
          scored(6, 'Vergleiche DHCP-Reservierungen und statische Adressen für die Sensoren.',
            [3, 'Reservierungen: zentral verwaltet und trotzdem feste Adressen.'],
            [3, 'Statisch: unabhängig vom DHCP-Server, aber fehleranfällig und aufwendig zu pflegen.']),
          scored(5, 'Begründe, ob du die Sensoren per WLAN oder per Kabel anbindest.',
            [5, 'Abwägung von Störsicherheit, Latenz, Stromversorgung (etwa PoE), Mobilität und Kosten mit begründeter Entscheidung.']),
          scored(6, 'Erstelle einen Ablauf für die Inbetriebnahme mit Rückfalloption.',
            [6, 'Vorbereitung und Test im Labor, Umsetzung im Wartungsfenster, Funktionsprüfung, Abbruchkriterium und Rückkehr zum alten Stand, Dokumentation.'])
        ]),
        hs('Daten verarbeiten', 'Die 40 Sensoren senden alle fünf Sekunden eine Nachricht mit 200 Byte. Die Auswertung soll künftig in der Cloud laufen.', [
          scored(7, 'Erkläre Edge Computing und nenne zwei Vorteile für die Maschinendaten.',
            [3, 'Daten werden nah an der Maschine vorverarbeitet.'],
            [4, 'Geringere Latenz, weniger Datenvolumen, Betrieb bei Ausfall der Internetverbindung.']),
          scored(6, 'Berechne das Datenvolumen pro Tag.',
            [3, '86.400 s ÷ 5 s = 17.280 Nachrichten je Sensor.'],
            [3, '40 × 17.280 × 200 Byte = 138.240.000 Byte ≈ 138 MB.']),
          scored(6, 'Vergleiche IaaS, PaaS und SaaS für die Auswertungsplattform.',
            [6, 'IaaS: virtuelle Infrastruktur, eigene Verwaltung des Betriebssystems. PaaS: Plattform und Laufzeit gestellt. SaaS: fertige Anwendung. Je weniger Verwaltung, desto weniger Kontrolle.']),
          scored(6, 'Nenne drei Kriterien für die Auswahl eines Cloud-Anbieters.',
            [6, 'Etwa Serverstandort und DSGVO, Vertrag zur Auftragsverarbeitung, Verfügbarkeit laut SLA, Kosten, Exportmöglichkeiten.'])
        ]),
        hs('Betrieb absichern', 'Die Produktion verlangt für die Sensorplattform feste Zusagen. Gateway und Switch sind in Reihe geschaltet.', [
          scored(7, 'Erkläre ein SLA mit Reaktions- und Wiederherstellungszeit und formuliere ein Beispiel.',
            [3, 'SLA: vereinbarte Leistung mit messbaren Werten.'],
            [4, 'Beispiel: Reaktion bei Priorität 1 innerhalb von 30 Minuten, Wiederherstellung innerhalb von 4 Stunden, Servicezeit Mo–Fr 6–22 Uhr.']),
          scored(6, 'Beschreibe den Change-Prozess für ein Firmware-Update der Gateways.',
            [6, 'Antrag mit Risikoabschätzung, Test, Freigabe, Umsetzung im Wartungsfenster, Rückfallplan, Kontrolle und Dokumentation.']),
          scored(6, 'Wie erhöhst du die Verfügbarkeit des Gateways?',
            [6, 'Redundantes zweites Gateway mit Failover, etwa VRRP oder Cluster, getrennte Stromversorgung, Überwachung.']),
          scored(6, 'Berechne die Gesamtverfügbarkeit, wenn das Gateway 99 % und der Switch 98 % verfügbar sind.',
            [3, 'In Reihe werden die Verfügbarkeiten multipliziert.'],
            [3, '0,99 × 0,98 = 0,9702 = 97,02 %.'])
        ]),
        hs('Kosten und Abnahme', 'Für die Erweiterung werden zwölf Gateways dauerhaft betrieben. Jedes nimmt 15 W auf. Strom kostet 0,30 € je kWh.', [
          scored(7, 'Berechne die jährlichen Stromkosten der zwölf Gateways.',
            [3, '15 W × 8.760 h = 131,4 kWh je Gateway.'],
            [4, '12 × 131,4 kWh = 1.576,8 kWh × 0,30 € = 473,04 €.']),
          scored(6, 'Vergleiche Kauf und Leasing der Gateways mit je zwei Argumenten.',
            [6, 'Kauf: Eigentum, langfristig günstiger, bindet Kapital. Leasing: schont Liquidität, planbare Raten, Austausch nach Laufzeit, insgesamt meist teurer.']),
          scored(6, 'Formuliere zwei messbare Abnahmekriterien für die Erweiterung.',
            [6, 'Etwa „Alle 40 Sensoren liefern 24 Stunden lang ohne Ausfall Daten“ oder „Nachrichten kommen in unter 2 Sekunden in der Auswertung an“.']),
          scored(6, 'Wie weist du nach, dass die Erweiterung das bestehende Produktionsnetz nicht beeinträchtigt?',
            [6, 'Vorher-nachher-Messung von Auslastung, Latenz und Fehlern, Überwachung im Pilotbetrieb, dokumentierte Ergebnisse.'])
        ])
      ]
    }
  ],
  systemelektronik: [itseServiceSet, itseStromSet],
  digitalisierungsmanagement: [
    {
      id: 'dm-geschaeftsmodell-satz', title: 'Entwicklung eines digitalen Geschäftsmodells – Prüfungssatz',
      summary: 'Getränke Haas: ein Liefer-Abo entwickeln, kalkulieren, rechtssicher anbieten und vermarkten.',
      cases: [
        hs('Geschäftsmodell entwerfen', 'Der regionale Getränkehandel Haas will ein Online-Abo anbieten: Kunden erhalten regelmäßig Getränkekisten nach Hause geliefert.', [
          scored(8, 'Fülle vier Felder des Business Model Canvas konkret für das Abo aus.',
            [8, 'Etwa Kundensegmente (Familien, Büros in der Region), Wertangebot (kein Schleppen, feste Termine), Kanäle (Website, App), Einnahmequellen (monatliche Abogebühr). Je Feld 2 Punkte.']),
          scored(6, 'Führe eine SWOT-Analyse mit je einem Punkt durch.',
            [6, 'Stärke etwa regionale Bekanntheit, Schwäche wenig Online-Erfahrung, Chance Bequemlichkeitstrend, Risiko große Lieferdienste.']),
          scored(5, 'Erkläre B2B und B2C und ordne das Abo zu.',
            [5, 'B2B: Geschäfte zwischen Unternehmen. B2C: zwischen Unternehmen und Verbrauchern. Das Abo bedient beides, etwa Haushalte und Büros.']),
          scored(6, 'Nenne zwei Erlösmodelle und begründe eines für das Abo.',
            [6, 'Etwa Abonnement, Einzelverkauf, Provision, Freemium. Begründung für das Abo: planbare Umsätze und Kundenbindung.'])
        ]),
        hs('Kalkulation', 'Eine Kiste kostet im Einkauf 14 €. Haas rechnet mit 25 % Handlungskosten und 10 % Gewinn. Die monatlichen Fixkosten des Abos betragen 9.000 €.', [
          scored(8, 'Kalkuliere den Netto- und den Bruttoverkaufspreis je Kiste bei 19 % Umsatzsteuer.',
            [4, 'Selbstkosten 14 € × 1,25 = 17,50 €, Nettoverkaufspreis 17,50 € × 1,10 = 19,25 €.'],
            [4, 'Brutto 19,25 € × 1,19 = 22,91 €.']),
          scored(6, 'Wie viele Kisten müssen monatlich verkauft werden, wenn der Deckungsbeitrag 4,50 € je Kiste beträgt?',
            [3, 'Gewinnschwelle = Fixkosten ÷ Deckungsbeitrag je Stück.'],
            [3, '9.000 € ÷ 4,50 € = 2.000 Kisten.']),
          scored(5, 'Ein Abokunde bringt im Monat 6 € Deckungsbeitrag und bleibt im Schnitt 18 Monate. Berechne den Customer Lifetime Value ohne Abzinsung.',
            [5, '6 € × 18 = 108 € je Kunde.']),
          scored(6, 'Für 4.800 € Werbung gewinnt Haas 160 Abokunden. Berechne die Kosten je Neukunde und bewerte sie.',
            [3, '4.800 € ÷ 160 = 30 € je Neukunde.'],
            [3, '30 € liegen deutlich unter dem Kundenwert von 108 €, die Werbung lohnt sich.'])
        ]),
        hs('Recht und Datenschutz', 'Das Abo wird über einen Onlineshop verkauft, den ein externer Dienstleister betreibt.', [
          scored(7, 'Nenne die wichtigsten Pflichtangaben für den Onlineshop.',
            [7, 'Impressum (§ 5 DDG), Widerrufsbelehrung für Verbraucher, Datenschutzerklärung, Endpreise mit Umsatzsteuer, Bestellbutton „zahlungspflichtig bestellen“, AGB.']),
          scored(6, 'Nenne zwei Rechtsgrundlagen nach Art. 6 DSGVO für die Verarbeitung von Kundendaten im Abo.',
            [6, 'Vertragserfüllung (Art. 6 Abs. 1 lit. b), Einwilligung für Werbung (lit. a), rechtliche Pflicht für Aufbewahrung (lit. c), berechtigtes Interesse (lit. f).']),
          scored(6, 'Ein Verbraucher widerruft das Abo zehn Tage nach Erhalt der ersten Lieferung. Was gilt?',
            [3, 'Die Widerrufsfrist beträgt 14 Tage, der Widerruf ist rechtzeitig.'],
            [3, 'Haas muss Zahlungen innerhalb von 14 Tagen erstatten und kann bis zur Rücksendung der Ware zurückhalten.']),
          scored(6, 'Was regelt ein Vertrag zur Auftragsverarbeitung mit dem Shopbetreiber?',
            [6, 'Gegenstand und Dauer, Art der Daten, Weisungsbindung, technische und organisatorische Maßnahmen, Unterauftragnehmer, Löschung nach Vertragsende (Art. 28 DSGVO).'])
        ]),
        hs('Marketing und Erfolgsmessung', 'Im ersten Monat besuchen 12.500 Personen die Aboseite, 250 schließen ein Abo ab.', [
          scored(7, 'Berechne die Conversion Rate und nenne zwei Wege, sie zu verbessern.',
            [3, '250 ÷ 12.500 = 2 %.'],
            [4, 'Etwa einfacherer Bestellprozess, Probeabo, Vertrauenssiegel, klare Preise.']),
          scored(6, 'Nenne drei Online-Marketing-Maßnahmen für die Region.',
            [6, 'Lokales Suchmaschinenmarketing, Social-Media-Werbung mit Regionsbezug, Newsletter mit Einwilligung, Kooperationen.']),
          scored(6, 'Erkläre einen A/B-Test am Beispiel der Bestellseite.',
            [6, 'Zwei Varianten werden zufällig verschiedenen Besuchern gezeigt. Gemessen wird dieselbe Kennzahl, etwa die Conversion Rate, über ausreichend viele Besuche.']),
          scored(6, 'Formuliere zwei SMART-Ziele für das erste Jahr.',
            [6, 'Spezifisch, messbar, attraktiv, realistisch, terminiert, etwa „1.000 aktive Abos bis 31. Dezember“.'])
        ])
      ]
    }
  ],
  itsystemmanagement: [
    {
      id: 'ism-systemloesung-satz', title: 'Einführen einer IT-Systemlösung – Prüfungssatz',
      summary: 'Dachdeckerei Vogt: Tablets mit Geräteverwaltung anbieten, planen, einführen und betreuen.',
      cases: [
        hs('Bedarf und Angebot', 'Die Dachdeckerei Vogt will 15 Tablets für ihre Monteure mit zentraler Geräteverwaltung (MDM). Du erstellst das Angebot.', [
          scored(7, 'Nenne vier Fragen für die Bedarfsanalyse beim Kunden.',
            [7, 'Etwa genutzte Anwendungen, Einsatzumgebung (Staub, Kälte), Mobilfunk oder WLAN, private Nutzung erlaubt, vorhandene IT, Budget, Termin.']),
          scored(8, 'Kalkuliere das Angebot: Tablets 420 € Einkauf mit 20 % Aufschlag, MDM-Lizenz 4 € je Gerät und Monat für 12 Monate ohne Aufschlag, Einrichtung 6 h zu 85 €. Gib Netto und Brutto an.',
            [5, '15 × 420 € × 1,2 = 7.560 €, Lizenzen 15 × 4 € × 12 = 720 €, Einrichtung 510 €, zusammen 8.790 € netto.'],
            [3, '8.790 € × 1,19 = 10.460,10 € brutto.']),
          scored(5, 'Vergleiche Kauf und Miete der Tablets (Device as a Service) für den Kunden.',
            [5, 'Kauf: Eigentum, einmalig hohe Ausgabe. Miete: planbare Raten, Austausch und Service inklusive, insgesamt oft teurer.']),
          scored(5, 'Welcher Vertragstyp liegt bei der Einrichtung vor? Begründe.',
            [5, 'Werkvertrag, weil ein Erfolg geschuldet ist: eingerichtete, funktionierende Geräte mit Abnahme. Beim Dienstvertrag wäre nur die Tätigkeit geschuldet.'])
        ]),
        hs('Technische Lösung', 'Die Tablets sollen zentral verwaltet werden. Einige Monteure möchten auch private Apps nutzen. Morgens synchronisieren alle 15 Tablets gleichzeitig je 40 MB.', [
          scored(7, 'Nenne vier Funktionen eines MDM-Systems.',
            [7, 'Geräte registrieren, Richtlinien wie PIN und Verschlüsselung durchsetzen, Apps verteilen, Updates steuern, Gerät orten oder aus der Ferne löschen.']),
          scored(6, 'Vergleiche BYOD und Firmengeräte mit je zwei Argumenten.',
            [6, 'BYOD: geringere Kosten, gewohnte Geräte, aber schwierige Kontrolle und Datenschutzfragen. Firmengeräte: volle Kontrolle und einheitlich, aber höhere Kosten.']),
          scored(6, 'Wie trennst du private und dienstliche Daten auf den Geräten?',
            [6, 'Arbeitsprofil oder Container, verwaltete Apps, selektives Löschen nur dienstlicher Daten.']),
          scored(6, 'Berechne die nötige Bandbreite, wenn die Synchronisation höchstens zwei Minuten dauern darf.',
            [3, '15 × 40 MB = 600 MB = 4.800 Mbit.'],
            [3, '4.800 Mbit ÷ 120 s = 40 Mbit/s plus Reserve.'])
        ]),
        hs('Einführung planen', 'Für die Einführung liegen die Vorgänge aus Anlage 1 vor.', [
          scored(8, 'Erstelle den Netzplan und ermittle kritischen Pfad, Projektdauer und Puffer.',
            [4, 'Kritischer Pfad A–B–D–E, Projektdauer 10 Tage.'],
            [4, 'Puffer: C hat 2 Tage, F hat 3 Tage. Früheste und späteste Lagen korrekt.']),
          scored(6, 'Erkläre das magische Dreieck des Projektmanagements.',
            [6, 'Zeit, Kosten und Qualität beziehungsweise Leistung hängen voneinander ab. Ändert sich eine Größe, wirkt sich das auf die anderen aus.']),
          scored(5, 'Wer erstellt das Lastenheft, und was steht darin?',
            [5, 'Der Auftraggeber. Es beschreibt Ausgangslage, Anforderungen und Rahmenbedingungen, also was und wofür.']),
          scored(6, 'Plane die Schulung der Monteure nach Inhalt, Form und Zeitpunkt.',
            [6, 'Inhalte wie Anmeldung, wichtigste Apps und Verhalten bei Verlust, kurze Präsenzschulung in kleinen Gruppen, kurz vor der Ausgabe der Geräte, Kurzanleitung zum Nachlesen.'])
        ], [{ title: 'Vorgangsliste', body: sheet(['Vorgang', 'Beschreibung', 'Dauer', 'Vorgänger'], [['A', 'Bedarfsanalyse', '2 Tage', '–'], ['B', 'Beschaffung', '5 Tage', 'A'], ['C', 'MDM einrichten', '3 Tage', 'A'], ['D', 'Geräte konfigurieren', '2 Tage', 'B, C'], ['E', 'Schulung', '1 Tag', 'D'], ['F', 'Dokumentation', '2 Tage', 'C']]) }]),
        hs('Übergabe und Betreuung', 'Die Lösung wird übergeben. Vogt möchte danach einen Supportvertrag. Du schätzt sechs Stunden Aufwand im Monat zu 75 €.', [
          scored(7, 'Nenne fünf Inhalte eines Abnahmeprotokolls.',
            [7, 'Projekt und Beteiligte, Datum, geprüfte Leistungen mit Ergebnis, festgestellte Mängel mit Frist, Unterschriften.']),
          scored(6, 'Formuliere ein SLA für den Support mit Servicezeit, Prioritäten und Reaktionszeiten.',
            [6, 'Etwa Mo–Fr 7–17 Uhr, Priorität 1 (alle Geräte gestört) Reaktion 1 Stunde, Priorität 3 (Einzelfrage) nächster Werktag.']),
          scored(6, 'Nach der Abnahme meldet Vogt einen Mangel. Welche Rechte hat er aus dem Werkvertrag?',
            [6, 'Zuerst Nacherfüllung (§ 634 BGB). Schlägt sie fehl: Selbstvornahme, Rücktritt oder Minderung, gegebenenfalls Schadensersatz.']),
          scored(6, 'Berechne die monatliche Supportpauschale mit 10 % Risikozuschlag.',
            [3, '6 h × 75 € = 450 €.'],
            [3, '450 € × 1,10 = 495 € netto im Monat.'])
        ])
      ]
    }
  ]
};

const supportProcessCases = [
  hs('Beschaffung', 'Die Nordlicht IT GmbH beschafft 25 Softwarelizenzen. Zwei Angebote liegen vor (Anlage 1). Die Rechnung wird innerhalb der Skontofrist bezahlt.', [
    scored(8, 'Vergleiche die Angebote rechnerisch.',
      [4, 'A: 25 × 120 € = 3.000 €, minus 10 % = 2.700 €, minus 2 % Skonto = 2.646 €.'],
      [4, 'B: 25 × 112 € = 2.800 €, minus 3 % Skonto = 2.716 €, plus 150 € Einrichtung = 2.866 €. A ist 220 € günstiger.']),
    scored(6, 'Nenne drei qualitative Kriterien für die Lieferantenauswahl und erkläre, wie eine Nutzwertanalyse sie berücksichtigt.',
      [3, 'Etwa Support, Zuverlässigkeit, Vertragslaufzeit, Datenschutz.'],
      [3, 'Kriterien gewichten, Angebote bewerten, gewichtete Punkte addieren, höchster Nutzwert gewinnt.']),
    scored(5, 'Lohnt sich der Skontoabzug von 2 % bei Zahlung in 10 statt 30 Tagen? Berechne den Jahreszins näherungsweise.',
      [3, '2 % × 360 ÷ (30 − 10) = 36 % (genauer etwa 36,7 %).'],
      [2, 'Ja, Skonto lohnt sich, selbst wenn dafür ein Kontokorrentkredit genutzt wird.']),
    scored(6, 'Bei der Lieferung fehlt eine Lizenz. Was muss Nordlicht als Kaufmann tun?',
      [6, 'Die Lieferung unverzüglich prüfen und den Mangel rügen (§ 377 HGB), sonst gilt die Ware als genehmigt. Danach Nacherfüllung verlangen.'])
  ], [{ title: 'Angebote', body: sheet(['', 'Angebot A', 'Angebot B'], [['Preis je Lizenz', '120 €', '112 €'], ['Rabatt', '10 %', '–'], ['Skonto', '2 %', '3 %'], ['Einrichtung', 'inklusive', '150 € (nicht skontierbar)']]) }]),
  hs('Rechnungswesen', 'Im Juli kauft Nordlicht zehn Notebooks zu je 900 € netto auf Ziel.', [
    scored(8, 'Bilde den Buchungssatz für den Kauf bei 19 % Umsatzsteuer.',
      [4, 'Betriebs- und Geschäftsausstattung 9.000 € und Vorsteuer 1.710 €.'],
      [4, 'an Verbindlichkeiten aus Lieferungen und Leistungen 10.710 €.']),
    scored(6, 'Berechne die lineare Abschreibung bei drei Jahren Nutzungsdauer für das erste Jahr.',
      [3, '9.000 € ÷ 3 = 3.000 € im Jahr.'],
      [3, 'Zeitanteilig für Juli bis Dezember: 6/12 = 1.500 €. Hinweis: Steuerlich ist für Computerhardware auch ein Jahr Nutzungsdauer zulässig.']),
    scored(5, 'Unterscheide Aufwand und Kosten an einem Beispiel.',
      [5, 'Aufwand ist jeder Werteverzehr in der Finanzbuchhaltung. Kosten sind nur der betriebsbedingte Teil. Beispiel: Spende ist Aufwand, aber keine Kosten.']),
    scored(6, 'Im Monat fallen 8.400 € Umsatzsteuer und 5.900 € Vorsteuer an. Berechne die Zahllast und erkläre sie.',
      [3, '8.400 € − 5.900 € = 2.500 €.'],
      [3, 'Die Zahllast wird an das Finanzamt abgeführt, die Umsatzsteuer ist für das Unternehmen ein durchlaufender Posten.'])
  ]),
  hs('Personal', 'Nordlicht besetzt eine Stelle im Service Desk neu. Das Bruttogehalt beträgt 3.600 € im Monat bei 13 Gehältern. Nimm einen Arbeitgeberanteil zur Sozialversicherung von 21 % an.', [
    scored(8, 'Berechne die jährlichen Personalkosten der Stelle.',
      [4, '3.600 € × 13 = 46.800 € brutto im Jahr.'],
      [4, '46.800 € × 1,21 = 56.628 € einschließlich Arbeitgeberanteil.']),
    scored(6, 'Beschreibe drei Schritte der Personalbeschaffung.',
      [6, 'Bedarf und Anforderungsprofil festlegen, intern oder extern ausschreiben, Bewerbungen auswählen, Gespräche führen, einstellen.']),
    scored(5, 'Was muss ein qualifiziertes Arbeitszeugnis enthalten?',
      [5, 'Art und Dauer der Tätigkeit sowie Leistung und Verhalten, klar, wahr und wohlwollend formuliert (§ 109 GewO).']),
    scored(6, 'Welche Rechte hat der Betriebsrat bei der Einstellung?',
      [6, 'In Unternehmen mit mehr als 20 wahlberechtigten Beschäftigten muss er unterrichtet werden und zustimmen (§ 99 BetrVG). Er kann die Zustimmung aus bestimmten Gründen innerhalb einer Woche verweigern.'])
  ]),
  hs('Controlling', 'Die Geschäftsleitung will die Lage des Unternehmens mit Kennzahlen beurteilen. Die IT-Kosten waren mit 48.000 € geplant, tatsächlich betrugen sie 52.800 €.', [
    scored(8, 'Berechne Umsatz- und Eigenkapitalrentabilität aus Anlage 1.',
      [4, 'Umsatzrentabilität 120.000 € ÷ 1.500.000 € = 8 %.'],
      [4, 'Eigenkapitalrentabilität 120.000 € ÷ 800.000 € = 15 %.']),
    scored(6, 'Unterscheide operatives und strategisches Controlling.',
      [6, 'Operativ: kurzfristig, Wirtschaftlichkeit und Budgets. Strategisch: langfristig, Erfolgspotenziale und Wettbewerbsposition.']),
    scored(5, 'Nenne zwei Grenzen einer reinen Steuerung über Kennzahlen.',
      [5, 'Kennzahlen zeigen nur Ausschnitte, Vergangenheitsbezug, qualitative Faktoren wie Zufriedenheit fehlen, Fehlanreize möglich.']),
    scored(6, 'Führe eine Abweichungsanalyse für die IT-Kosten durch.',
      [3, 'Abweichung +4.800 €, das sind 10 % über Plan.'],
      [3, 'Ursachen klären (Preis, Menge, ungeplante Anschaffung) und Maßnahmen ableiten.'])
  ], [{ title: 'Kennzahlen des Vorjahres', body: sheet(['Größe', 'Wert'], [['Umsatz', '1.500.000 €'], ['Gewinn', '120.000 €'], ['Eigenkapital', '800.000 €']]) }])
];
ap2FullSets.digitalisierungsmanagement.push({
  id: 'dm-unterstuetzung-satz', title: 'Kaufmännische Unterstützungsprozesse – Prüfungssatz',
  summary: 'Nordlicht IT GmbH: Beschaffung, Buchhaltung, Personal und Controlling.', cases: supportProcessCases
});
ap2FullSets.itsystemmanagement.push({
  id: 'ism-unterstuetzung-satz', title: 'Kaufmännische Unterstützungsprozesse – Prüfungssatz',
  summary: 'Nordlicht IT GmbH: Beschaffung, Buchhaltung, Personal und Controlling.', cases: supportProcessCases
});

for (const [track, sets] of Object.entries(ap2FullSets)) {
  const profile = ap2Tracks[track];
  if (!profile) continue;
  for (const exam of profile.exams) {
    exam.short = true;
    exam.summary = `Kurztraining mit etwa 10 Punkten: ${exam.summary}`;
  }
  for (const set of sets) Object.assign(set, { realistic: fullSetNote, source: ap2Source, lessonId: set.id.replace(/-satz$/, '') });
  profile.exams.unshift(...sets);
}

// The older AP1 set is not exam-shaped (34 points), so it is offered as a shorter training.
Object.assign(ap1Mock, { short: true, minutes: 30, summary: `Kurztraining mit 34 Punkten: ${ap1Mock.summary}` });
