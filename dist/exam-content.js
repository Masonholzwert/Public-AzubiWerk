const ap2Source = 'https://www.ihk.de/hagen/bildung/abschlusspruefungen/it-berufe-index-812540';
const examCase = (title, scenario, tasks) => ({ title, scenario, tasks });
const written = (prompt, ...criteria) => ({ prompt, criteria, points: criteria.length });
const choice = (prompt, choices, correct, explanation) => ({ prompt, choices, correct, criteria: [explanation], points: 1 });

const ap1Mock = {
  id: 'ap1-arbeitsplatz', stage: 'AP1', title: 'Einrichten eines IT-gestützten Arbeitsplatzes', minutes: 90,
  summary: 'Begleite einen Arbeitsplatzauftrag von der Bedarfsermittlung bis zur Übergabe.',
  cases: [
    examCase('Kundenbedarf ermitteln', 'Ein Planungsbüro stattet vier neue Arbeitsplätze aus. Das Team arbeitet mit großen Zeichnungen, benötigt zwei Monitore pro Platz und hält regelmäßig Videokonferenzen. Ein Teil der Mitarbeitenden arbeitet mobil.', [
      written('Formuliere zwei Rückfragen, mit denen du die Anforderungen an die Rechner konkretisierst.',
        'Eine Frage klärt die eingesetzte Software, typische Dateigrößen oder deren Leistungsanforderungen.', 'Eine Frage klärt die mobile Nutzung, etwa Akkulaufzeit, Gewicht oder Docking.'),
      written('Formuliere zwei überprüfbare Muss-Anforderungen für die Abnahme.',
        'Genau zwei vorhandene Monitore müssen gleichzeitig in ihrer vereinbarten Auflösung und Bildrate betrieben werden können.', 'Ein Testanruf muss Bild und verständlichen Ton in beide Richtungen liefern.'),
      written('Welche zwei Informationen aus der bestehenden IT-Umgebung brauchst du vor der Auswahl?',
        'Erfasse verfügbare Anschlüsse, Auflösung und Modelle der vorhandenen Monitore.', 'Kläre die freigegebenen Betriebssysteme, Anwendungen und Anforderungen der zentralen Geräteverwaltung.')
    ]),
    examCase('Angebote vergleichen und beschaffen', 'Angebot A kostet pro Notebook 720 € plus 110 € für eine nötige Dockingstation. Angebot B kostet pro Notebook 860 € inklusive Dock. Beide Preise sind netto. A hat einmalig 80 € Versand, B liefert versandkostenfrei. Benötigt werden vier Geräte.', [
      written('Berechne den Nettogesamtpreis für beide Angebote.',
        'Angebot A: 4 × (720 € + 110 €) + 80 € = 3.400 € netto.', 'Angebot B: 4 × 860 € = 3.440 € netto.'),
      written('Berechne für das günstigere Angebot den Bruttogesamtpreis bei vorgegebenen 19 %.',
        'Angebot A ist netto 40 € günstiger.', '3.400 € × 1,19 = 4.046 € brutto.'),
      written('Nenne zwei Prüfungen, die du vor der Bestellung trotz des niedrigeren Preises vornimmst.',
        'Prüfe, ob Notebook und Dock die vereinbarten Anforderungen erfüllen, insbesondere den gleichzeitigen Betrieb der Monitore.', 'Vergleiche Liefertermin, Support, Garantiebedingungen oder Folgekosten und dokumentiere die Freigabe.')
    ]),
    examCase('Arbeitsplatz konfigurieren', 'Der Arbeitsplatz wird per Dock mit dem Unternehmensnetz verbunden. Die IPv4-Konfiguration kommt von DHCP. Die Anwendung wird über die zentrale Softwareverteilung installiert.', [
      written('Nenne zwei Einstellungen, die DHCP neben der IPv4-Adresse typischerweise liefern kann.',
        'Die Subnetzmaske legt die lokale Netzgröße fest.', 'Standardgateway und DNS-Server sind typische weitere Einstellungen. Eine der beiden Angaben genügt hier.'),
      written('Du kannst einen internen Dienst per IP erreichen, über seinen Namen aber nicht. Nenne die naheliegende Ursache und eine Prüfung.',
        'Die DNS-Auflösung ist fehlerhaft oder unvollständig.', 'Prüfe konfigurierte DNS-Server und frage den konkreten Namen dort ab. Vergleiche die erwartete mit der gelieferten Adresse.'),
      written('Was prüfst du nach der zentralen Installation der Fachanwendung?',
        'Überprüfe, dass die freigegebene Version installiert ist und unter dem vorgesehenen Benutzertyp startet.', 'Öffne eine geeignete Testdatei und kontrolliere mindestens einen typischen Arbeitsschritt.')
    ]),
    examCase('IT-Sicherheit und Datenschutz', 'Für eine Vorführung wird vorübergehend ein Zugang benötigt. Das Gerät enthält keine Anwendungsdaten, wird aber später für vertrauliche Kundenzeichnungen verwendet.', [
      written('Beschreibe zwei Merkmale eines passenden Vorführzugangs.',
        'Nutze ein getrenntes Konto mit den für die Vorführung nötigen Rechten, ohne allgemeine Administrationsrechte.', 'Begrenze die Gültigkeit und entziehe den Zugang nach der Vorführung.'),
      written('Nenne zwei Maßnahmen für das später mobil genutzte Gerät und erkläre ihren Zweck.',
        'Laufwerksverschlüsselung schützt gespeicherte Daten bei Verlust des ausgeschalteten Geräts.', 'Eine automatische Sitzungssperre schützt einen unbeaufsichtigten Arbeitsplatz. Alternativ können MFA oder zentral verwaltete Updates mit passendem Zweck genannt werden.'),
      written('Welche Daten würdest du für den Anwendungstest verwenden und warum?',
        'Verwende geeignete synthetische oder ausreichend anonymisierte Testdaten aus der freigegebenen Quelle.', 'So lässt sich die Funktion prüfen, ohne für den Test echte Kundeninformationen verarbeiten zu müssen.')
    ]),
    examCase('Prüfen und protokollieren', 'Beim ersten Test funktionieren zwei externe Monitore. Beim Neustart bleibt einer davon schwarz. Der Fehler ist reproduzierbar.', [
      written('Beschreibe zwei sinnvolle Prüfschritte, die den Fehler eingrenzen.',
        'Dokumentiere die Ausgangslage und teste jeweils nur eine Änderung, beispielsweise das Kabel oder den Anschluss zu tauschen.', 'Vergleiche die getestete Monitor-, Dock- und Treiberkonfiguration mit der Freigabe und wiederhole den Neustarttest.'),
      written('Welche vier Angaben gehören für diesen Fehler in das Testprotokoll?',
        'Nenne den Testaufbau und den konkreten Prüfschritt, beispielsweise zwei Monitore am Dock und einen vollständigen Neustart.', 'Halte Soll- und Ist-Ergebnis fest, etwa „beide Monitore aktiv“ und „Monitor 2 bleibt schwarz“.'),
      written('Wann und wie würdest du die Abnahme durchführen?',
        'Korrigiere den Mangel und weise die Funktion durch einen wiederholbaren Test nach, oder vereinbare eine dokumentierte Ausnahme.', 'Lass das Ergebnis bzw. offene Punkte und Zuständigkeiten von den Beteiligten bestätigen.')
    ]),
    examCase('Arbeitsplatz übergeben', 'Die technische Prüfung ist abgeschlossen. Eine Mitarbeiterin übernimmt das neue Gerät und wechselt mehrmals pro Woche zwischen Büro und Homeoffice.', [
      written('Skizziere eine kurze Einweisung mit zwei konkreten Handlungen.',
        'Zeige das Anschließen am Dock und lass die Mitarbeiterin die erwartete Bildschirmkonfiguration selbst aufrufen.', 'Führe den freigegebenen Zugang im mobilen Betrieb vor und lass die Mitarbeiterin einen üblichen Arbeitsschritt durchführen.'),
      written('Welche zwei organisatorischen Informationen nimmst du in die Übergabe auf?',
        'Dokumentiere Gerät bzw. Inventarnummer, Übergabedatum und verantwortliche Person.', 'Nenne den Supportweg sowie gegebenenfalls offene Punkte mit Zuständigkeit.')
    ])
  ]
};

const ap2Tracks = {
  anwendungsentwicklung: {
    project: 'Plane eine Softwarelösung für einen konkreten Geschäftsprozess. Begründe technische Alternativen und zeige anhand von Tests, dass die Lösung die Anforderungen erfüllt.',
    exams: [
      {
        id: 'ae-software', title: 'Planen eines Softwareproduktes',
        summary: 'Anforderungen, Datenmodelle, Schnittstellen und Testfälle.',
        cases: [
          examCase('Inventarverwaltung', 'Eine Schule erfasst Geräte, Ausleihen und Rückgaben. Ein Gerät kann im Zeitverlauf mehrfach verliehen werden. Jeder Ausleihvorgang gehört zu genau einem Gerät und einer Person.', [
            written('Skizziere das relationale Modell einschließlich Primär- und Fremdschlüsseln.',
              'Verwende Gerät(GerätID, …) und Person(PersonID, …) mit eindeutigen Primärschlüsseln.', 'Ausleihe(AusleiheID, GerätID, PersonID, Beginn, Ende) verweist über beide Fremdschlüssel auf Gerät und Person.'),
            written('Wie verhinderst du zwei gleichzeitige aktive Ausleihen desselben Geräts?',
              'Formuliere als Regel, dass je Gerät höchstens eine aktive Ausleihe mit offenem Ende existiert.', 'Setze die Regel transaktionssicher durch, etwa mit einer geeigneten eindeutigen Bedingung in der Datenbank oder Sperre und Prüfung innerhalb einer Transaktion.'),
            written('Formuliere zwei Akzeptanztests einschließlich erwartetem Ergebnis.',
              'Ein freies Gerät wird ausgeliehen und danach als vergeben angezeigt.', 'Beim erneuten Ausleihversuch für das vergebene Gerät erscheint ein Konflikt und es entsteht kein zweiter Vorgang.')
          ]),
          examCase('Termin-Schnittstelle', 'Eine mobile Oberfläche fragt freie Termine über einen Webdienst ab. Buchungen können zwischen Anzeige und Bestätigung von anderen Nutzern vorgenommen werden.', [
            written('Schlage je einen HTTP-Aufruf für das Lesen und für das Buchen vor.',
              'GET /termine?datum=… liefert freie Termine, ohne einen Termin zu buchen.', 'POST /buchungen übermittelt Termin-ID und nötige Eingaben und liefert im Erfolgsfall beispielsweise 201 mit der neuen Ressource.'),
            written('Wie sollte die Oberfläche einen Buchungskonflikt behandeln?',
              'Der Dienst prüft die Verfügbarkeit serverseitig bei der Buchung und meldet einen Konflikt, etwa mit HTTP 409.', 'Die Oberfläche zeigt die fehlgeschlagene Buchung eindeutig an, aktualisiert freie Termine und ermöglicht eine neue Auswahl.')
          ])
        ]
      },
      {
        id: 'ae-algorithmen', title: 'Entwicklung und Umsetzung von Algorithmen',
        summary: 'Pseudocode, Grenzfälle, Schleifen und SQL-Auswertung.',
        cases: [
          examCase('Bestand auswerten', 'Eine Liste enthält Artikelnummer und Bestand. Gesucht werden alle Artikel mit einem Bestand kleiner als der Mindestmenge. Gleiche Artikelnummern in der Eingabe werden vorher ausgeschlossen.', [
            written('Schreibe Pseudocode, der die passenden Artikelnummern als Liste zurückgibt.',
              'Initialisiere eine leere Ergebnisliste und iteriere genau einmal über alle Einträge.', 'Füge die Artikelnummer nur bei bestand < mindestmenge hinzu und gib die Ergebnisliste nach der Schleife zurück.'),
            written('Welche Ausgabe erwartest du bei Beständen 0, 5 und 6 und Mindestmenge 5? Was passiert bei leerer Eingabe?',
              'Nur die Artikelnummer zum Bestand 0 wird aufgenommen. Der Grenzwert 5 erfüllt das strikte Kleiner-als nicht.', 'Eine leere Eingabe führt zu einer leeren Ergebnisliste.'),
            written('Gib Zeitkomplexität und zusätzlichen Speicherbedarf an.',
              'Die Zeitkomplexität beträgt O(n), weil jeder Eintrag einmal betrachtet wird.', 'Bei k Treffern braucht das Ergebnis O(k) Speicher. Der zusätzliche Arbeitsspeicher ohne Ergebnisliste ist O(1).')
          ]),
          examCase('Summen je Kunde', 'Bestellung(id, kunde_id, netto) enthält mehrere Bestellungen pro Kunde. Gesucht sind Kundennummer und Nettosumme für Kunden ab 1.000 €.', [
            written('Formuliere eine passende SQL-Abfrage.',
              'SELECT kunde_id, SUM(netto) AS summe FROM Bestellung GROUP BY kunde_id gruppiert und summiert je Kunde.', 'Ergänze HAVING SUM(netto) >= 1000, damit auf der aggregierten Summe gefiltert wird.'),
            written('Welchen Vorteil bringt ein Test mit 999,99 €, 1.000,00 € und 1.000,01 €?',
              'Er deckt beide Seiten der Grenze direkt ab.', 'Nur 1.000,00 € und 1.000,01 € dürfen enthalten sein. Der mittlere Wert prüft die inklusive Bedingung.')
          ])
        ]
      }
    ]
  },
  systemintegration: {
    project: 'Plane eine betriebliche Systemintegration. Vergleiche Lösungen, definiere den Migrationsweg und dokumentiere die Abnahme und Rückfalloption.',
    exams: [
      {
        id: 'si-administration', title: 'Konzeption und Administration von IT-Systemen',
        summary: 'Rollen, Wiederherstellung, Migration und Betriebsübergabe.',
        cases: [
          examCase('Dateidienst migrieren', 'Ein Dateiserver soll virtualisiert werden. Die Fachabteilung benötigt höchstens zwei Stunden Unterbrechung und akzeptiert höchstens 30 Minuten verlorene Änderungen.', [
            written('Ordne die Zeitangaben den Begriffen RTO und RPO zu.',
              'RTO: Der Dienst muss spätestens nach zwei Stunden wieder verfügbar sein.', 'RPO: Der akzeptierte Datenverlust umfasst höchstens die letzten 30 Minuten.'),
            written('Skizziere einen Ablauf mit Vorabtest und Rückfallkriterium.',
              'Sichere die Daten und prüfe eine Wiederherstellung separat. Kopiere vorab und synchronisiere Änderungen im Wartungsfenster.', 'Definiere einen Zeitpunkt für den Rückfall zum Altdienst, etwa wenn Zugriffs- und Konsistenztests nicht rechtzeitig bestehen.'),
            written('Wie überprüfst du die Berechtigungen nach der Migration?',
              'Vergleiche Freigabe- und Dateisystemberechtigungen mit der freigegebenen Rollenmatrix.', 'Teste mit mindestens einem berechtigten und einem unberechtigten Konto.')
          ]),
          examCase('Neue Administrationsrolle', 'Der Service Desk soll Anwenderkonten entsperren können. Aufnahme in administrative Gruppen und Konfigurationsänderungen sind nicht vorgesehen.', [
            written('Wie würdest du die benötigten Rechte vergeben?',
              'Definiere eine Rolle, die nur Konten der vorgesehenen Organisationseinheiten entsperren kann.', 'Weise die Rolle über getrennte, nachvollziehbare Konten bzw. Gruppen zu und vermeide globale Administratorrechte.'),
            written('Nenne zwei Prüfungen für den Betrieb nach Einführung.',
              'Ein Funktionstest zeigt, dass berechtigte Konten die vorgesehene Aktion ausführen können, eine weitergehende Änderung aber scheitert.', 'Überprüfe, dass administrative Vorgänge dem ausführenden Konto zugeordnet und protokolliert werden.')
          ])
        ]
      },
      {
        id: 'si-netze', title: 'Analyse und Entwicklung von Netzwerken',
        summary: 'Subnetze, Segmentierung und systematische Netzdiagnose.',
        cases: [
          examCase('Netz für zwei Teams', '192.168.10.0/24 soll zwei Abteilungen versorgen. Verwaltung braucht 50 Host-Adressen, Werkstatt 20. Beide erhalten getrennte VLANs.', [
            written('Wähle passende möglichst kleine Subnetze und nenne jeweils Netz und Broadcast.',
              'Verwaltung: 192.168.10.0/26 mit Broadcast 192.168.10.63 und 62 klassischen Host-Adressen.', 'Werkstatt: 192.168.10.64/27 mit Broadcast 192.168.10.95 und 30 klassischen Host-Adressen. Andere nicht überlappende, korrekt ausgerichtete Netze sind möglich.'),
            written('Wie erlaubst du beiden Abteilungen denselben zentralen Dienst und begrenzt direkten Verkehr zwischen den VLANs?',
              'Richte VLAN-Gateways mit Routing an einem geeigneten Layer-3-Gerät ein.', 'Beschränke gerouteten Verkehr per Firewall-Regeln oder ACLs auf die notwendigen Dienste und Ziele.')
          ]),
          examCase('Teilweiser Ausfall', 'Nach einem Switchwechsel erhalten Endgeräte in einem VLAN keine IP-Adresse. Ein anderes VLAN am selben Switch funktioniert.', [
            written('Nenne zwei sinnvolle Prüfungen am Switch.',
              'Kontrolliere, ob die betroffenen Access-Ports dem richtigen VLAN zugeordnet sind.', 'Prüfe am Uplink, ob das VLAN auf dem Trunk zugelassen ist und passend getaggt wird.'),
            written('Welche Prüfung folgt, wenn die VLAN-Konfiguration korrekt ist?',
              'Prüfe, ob der passende DHCP-Bereich aktiv ist und freie Adressen enthält.', 'Überprüfe Erreichbarkeit und Konfiguration des DHCP-Relays, falls der Server in einem anderen Netz steht.')
          ])
        ]
      }
    ]
  },
  datenprozess: {
    project: 'Formuliere eine betriebliche Datenfrage, begründe die Auswahl und Aufbereitung der Quellen und überprüfe die Aussagekraft deiner Analyse.',
    exams: [
      {
        id: 'dp-prozess', title: 'Durchführen einer Prozessanalyse',
        summary: 'Ist-Prozess erfassen, Engpässe analysieren und Maßnahmen bewerten.',
        cases: [
          examCase('Supportanfragen', 'Anfragen kommen per E-Mail und Telefon. Sie werden erfasst, zugeordnet, bearbeitet und abgeschlossen. In einer Stichprobe dauerte die Zuordnung im Median acht Stunden, die Bearbeitung zwei Stunden.', [
            written('Wie modellierst du den Ist-Ablauf mit einer Rückschleife für fehlende Informationen?',
              'Zeige die Abfolge Eingang, Erfassung, Zuordnung, Bearbeitung und Abschluss mit klaren Zuständigkeiten.', 'Platziere nach dem Eingang oder der Erfassung eine Entscheidung „Angaben vollständig?“ mit Rückfrage und erneuter Prüfung.'),
            written('Welche Maßnahme würdest du zuerst erproben und wie misst du ihre Wirkung?',
              'Erprobe beispielsweise ein gemeinsames Formular und verbindliche Triage-Zeiten, um die Wartezeit bis zur Zuordnung zu senken.', 'Vergleiche unter ähnlichen Bedingungen den Median der Zuordnungszeit und kontrolliere zusätzlich die Falschzuordnungen.'),
            written('Welche Grenze hat diese Stichprobe?',
              'Ein Median beschreibt die Mitte, nicht Ausreißer oder den Anteil besonders spät zugeordneter Tickets.', 'Zusammensetzung und Umfang der Stichprobe können die Übertragbarkeit begrenzen. Betrachte beispielsweise Wochentage oder Tickettypen.')
          ]),
          examCase('Rechnungseingang', 'Rechnungen werden aus einem E-Mail-Postfach manuell übernommen und von der Buchhaltung geprüft. Rückfragen zu fehlenden Bestellnummern verzögern die Freigabe.', [
            written('Nenne einen geeigneten Prozessindikator und definiere ihn eindeutig.',
              'Eine mögliche Kennzahl ist der Anteil beim ersten Durchlauf vollständiger Rechnungen.', 'Teile die Zahl vollständig eingegangener Rechnungen durch alle eingegangenen Rechnungen im selben Zeitraum.'),
            written('Skizziere einen Soll-Prozess für die Prüfung der Bestellnummer.',
              'Lass Bestellnummern bei Eingang gegen zulässige Bestellungen prüfen.', 'Leite Abweichungen zur Klärung an eine verantwortliche Person und dokumentiere die Entscheidung.')
          ])
        ]
      },
      {
        id: 'dp-daten', title: 'Sicherstellen der Datenqualität',
        summary: 'Validierungsregeln, Dubletten und nachvollziehbare Bereinigung.',
        cases: [
          examCase('Zwei Quelldateien', 'Ein Export enthält Datumsangaben im Format TT.MM.JJJJ, ein anderer JJJJ-MM-TT. Manche Kundenkennungen fehlen. Einige Datensätze tauchen in beiden Exporten auf.', [
            written('Nenne zwei Regeln, die du vor der Zusammenführung anwendest.',
              'Parse die Datumswerte mit passender Quellregel und wandle gültige Datumsangaben in ein einheitliches Format um.', 'Prüfe Kundenkennungen auf zulässiges Format und Vorhandensein. Leite fehlende Werte zur Prüfung weiter.'),
            written('Wie behandelst du wahrscheinliche Dubletten ohne verlässliche Kennung?',
              'Nutze weitere freigegebene Merkmale, etwa normalisierten Namen und Auftrag, als Hinweis auf Übereinstimmung.', 'Prüfe unsichere Treffer manuell, bevor du Datensätze zusammenführst. Dokumentiere die Entscheidung.')
          ]),
          examCase('Qualität einer Auftragsliste', 'Eine Kontrolle von 500 Aufträgen findet 20 fehlende Bestellnummern. Weitere 10 Aufträge enthalten ein ungültiges Datum und haben eine Bestellnummer.', [
            written('Berechne die Vollständigkeit des Felds Bestellnummer und die Quote fehlerfreier Aufträge unter den genannten Regeln.',
              '480 von 500 Datensätzen haben eine Bestellnummer. Die Vollständigkeit beträgt 96 %.', 'Die Fehlergruppen überschneiden sich hier nicht. 470 von 500 sind unter den genannten Regeln fehlerfrei, also 94 %.'),
            written('Wie machst du eine Bereinigung reproduzierbar?',
              'Versioniere die Bereinigungs- und Validierungsregeln und halte die Eingangsquelle fest.', 'Protokolliere Änderungen oder Ausnahmen und vergleiche Kennzahlen vor und nach der Verarbeitung.')
          ])
        ]
      }
    ]
  },
  digitalevernetzung: {
    project: 'Plane eine Änderung in einem vernetzten technischen System. Berücksichtige Schnittstellen, Risiken im Betrieb und nachvollziehbare Prüf- und Abnahmeschritte.',
    exams: [
      {
        id: 'dv-diagnose', title: 'Diagnose und Störungsbeseitigung in vernetzten Systemen',
        summary: 'Signalwege, Zeitbezüge und reproduzierbare Fehlerdiagnose.',
        cases: [
          examCase('Verzögerte Messwerte', 'Ein Sensor sendet alle zehn Sekunden an ein Gateway. Im Dashboard erscheinen Werte gelegentlich mit zwei Minuten Verspätung. Das Gateway speichert Nachrichten bei fehlender Verbindung zwischen.', [
            written('Wie grenzt du den Ort der Verzögerung ein?',
              'Vergleiche die Zeitpunkte der Messung, des Gateway-Eingangs und der Verarbeitung im Backend.', 'Prüfe Uhrsynchronisation und verwende eine Nachrichten-ID, um dieselbe Messung über alle Stationen zu verfolgen.'),
            written('Welche Messgrößen unterscheiden Übertragungsausfall und langsame Verarbeitung?',
              'Überwache Verbindungsausfälle, Wiederverbindungen oder nicht bestätigte Nachrichten am Gateway.', 'Vergleiche Warteschlangentiefe und Verarbeitungszeit im Backend bei verfügbarer Verbindung.')
          ]),
          examCase('Ausfall nach Firmwarewechsel', 'Nach einem Firmwarewechsel liefert ein Gateway nur noch von einem Teil seiner Sensoren Messwerte. Für den Linienbetrieb gibt es ein vereinbartes Wartungsfenster.', [
            written('Beschreibe zwei sichere Diagnosehandlungen innerhalb des Wartungsfensters.',
              'Sichere Protokolle und Konfiguration und vergleiche betroffene und funktionierende Sensoren, etwa nach Gerätetyp oder Firmwarestand.', 'Prüfe Kompatibilität und Parameter anhand freigegebener Dokumentation und reproduziere den Fehler zuerst in geeigneter Testumgebung.'),
            written('Was muss ein Rückfallplan für dieses Update enthalten?',
              'Lege fest, wann der Rückfall ausgelöst wird, wer ihn freigibt und welche gesicherte Version und Konfiguration wiederhergestellt werden.', 'Definiere einen Funktionstest mit allen relevanten Sensortypen und dokumentiere das Ergebnis.')
          ])
        ]
      },
      {
        id: 'dv-betrieb', title: 'Betrieb und Erweiterung von vernetzten Systemen',
        summary: 'Telemetrie, Kapazitätsplanung und Trennung von Netzen.',
        cases: [
          examCase('Neue Messstelle', 'Eine Werkhalle ergänzt 30 Sensoren. Jeder Sensor sendet alle fünf Sekunden 200 Byte Nutzdaten. An den vorhandenen Gateway-Standorten ist die Funkabdeckung unterschiedlich.', [
            written('Berechne die zusätzliche durchschnittliche Nutzdatenrate für alle Sensoren.',
              '30 × 200 Byte ÷ 5 s ergibt 1.200 Byte/s.', '1.200 Byte/s entsprechen 9.600 bit/s. Protokoll-Overhead und Spitzenlast sind zusätzlich zu berücksichtigen.'),
            written('Wie prüfst du, ob das vorhandene Gateway ausreicht?',
              'Prüfe Gerätegrenzen und Lastspitzen im Vergleich mit den Herstellerangaben und vorhandenen Verbindungen.', 'Miss in einem Pilotbetrieb Funkabdeckung, Verlustrate und Latenz an den späteren Aufstellorten.')
          ]),
          examCase('Wartung und Segmentierung', 'Zustandsdaten aus einer Anlage sollen an ein zentrales Dashboard gehen. Reguläre Bürogeräte benötigen keinen direkten Zugriff auf Anlagenkomponenten.', [
            written('Skizziere eine sinnvolle logische Netztrennung.',
              'Trenne Anlagen- und Büronetz in eigene Segmente bzw. Sicherheitszonen.', 'Erlaube nur die erforderlichen Verbindungen des Vermittlungsdiensts zwischen den Zonen und protokolliere sie.'),
            written('Wie führst du eine Erweiterung mit möglichst wenig Unterbrechung ein?',
              'Teste Schnittstellen und Grenzfälle vorab in einer repräsentativen Umgebung und führe einen Pilotbetrieb durch.', 'Plane ein freigegebenes Zeitfenster mit Zuständigkeiten, Abnahmekriterien und Rückfalloption.')
          ])
        ]
      }
    ]
  }
};

Object.assign(ap2Tracks, {
  systemelektronik: {
    project: 'Plane eine Erweiterung einer IT-Infrastruktur mit klarer Schnittstelle zu den zuständigen Elektrofachkräften. Dokumentiere Auswahl, Installation und geprüfte Ergebnisse.',
    exams: [
      {
        id: 'itse-service', title: 'Installation von und Service an IT-Geräten, IT-Systemen und IT-Infrastrukturen',
        summary: 'Verkabelung, Installation, Fehlerlokalisierung und Abnahme.',
        cases: [
          examCase('Netzwerkdosen abnehmen', 'Ein Büro erhält acht neue Datendosen. Ein Prüfergebnis zeigt keine geeignete Übertragungsreserve auf zwei Strecken. Die restlichen Strecken bestehen.', [
            written('Welche Angaben brauchst du, um die zwei Strecken eindeutig zuzuordnen?',
              'Eindeutige Kennungen an Dose und Patchfeld sowie der zugehörige Raum oder Leitungsweg.', 'Ein Messprotokoll mit Streckenkennung, geprüfter Anforderung und dokumentiertem Fehlerbild.'),
            written('Wie grenzt du den Installationsfehler ein und dokumentierst die Korrektur?',
              'Prüfe Anschlüsse, spezifizierte Komponenten und den Leitungsweg anhand des Plans und der Messbefunde.', 'Wiederhole nach der Korrektur die relevante Messung, vergleiche Soll und Ist und aktualisiere das Streckenprotokoll.')
          ]),
          examCase('Servicefall am Arbeitsplatz', 'Ein Rechner verbindet sich am bisherigen Netzwerkanschluss nicht mehr. Ein Ersatzgerät funktioniert an derselben Dose mit demselben Kabel.', [
            written('Welche Fehlerquellen werden durch den Vergleich weniger wahrscheinlich?',
              'Das gemeinsame Patchkabel und die gemeinsame Netzwerkdose sind weniger wahrscheinlich.', 'Auch der benutzte Switchport ist weniger wahrscheinlich. Gerätespezifische Zugangsvorgaben bleiben als Ursache möglich.'),
            written('Nenne zwei gerätebezogene Prüfungen.',
              'Prüfe Zustand der Netzwerkschnittstelle und die aktive Treiber- oder Adapterkonfiguration.', 'Kontrolliere zugewiesene IP-Konfiguration und eventuelle geräte- oder kontobezogene Zugangsvoraussetzungen.')
          ])
        ]
      },
      {
        id: 'itse-strom', title: 'Anbindung von Geräten, Systemen und Betriebsmitteln an die Stromversorgung',
        summary: 'Leistungsdaten einordnen, eine USV bewerten und Informationen für die Fachprüfung vorbereiten.',
        cases: [
          examCase('USV für den Serverschrank', 'Ein Switch benötigt 80 W, ein Gateway 35 W und ein Server 250 W. Der Hersteller garantiert bei 400 W Last 20 Minuten Laufzeit. Benötigt werden 15 Minuten Überbrückung.', [
            written('Berechne die gesamte Wirkleistung und ordne die angebotene Laufzeit ein.',
              '80 W + 35 W + 250 W = 365 W Wirkleistung.', 'Die genannte Kurve liegt mit 20 Minuten bei 400 W über der Zielzeit von 15 Minuten. Der Nachweis setzt passende Betriebsbedingungen und Herstellerfreigaben voraus.'),
            written('Warum müssen bei der Auswahl gegebenenfalls sowohl Watt als auch VA geprüft werden?',
              'Watt bezeichnet Wirkleistung, VA bezeichnet Scheinleistung.', 'Die USV kann jeweils eigene Grenzwerte für Wirkleistung und Scheinleistung haben. Beide Lastwerte müssen innerhalb der spezifizierten Grenzen liegen.')
          ]),
          examCase('Dokumentation für einen neuen IT-Raum', 'Ein Betrieb plant drei zusätzliche Geräte. Vorhandene Unterlagen nennen die maximalen Leistungsaufnahmen, die Steckdosenbelegung und einen Stromkreisplan.', [
            written('Welche zwei Informationen aus den Geräteunterlagen helfen der für die Anlage zuständigen Fachkraft?',
              'Nennspannung und maximale Leistungsaufnahme oder Nennstrom der Geräte.', 'Anforderungen an Stromversorgung, Einschaltverhalten oder Herstellerangaben zu zulässigen Anschlussbedingungen.'),
            written('Wieso ist ein erfolgreiches Einschalten allein kein geeigneter Nachweis der elektrischen Sicherheit?',
              'Ein Funktionstest zeigt, dass das Gerät startet, erfasst aber nicht den Zustand der Schutzmaßnahmen.', 'Die fachlich zuständige Stelle dokumentiert die erforderliche Sicherheitsprüfung und die Ergebnisse vor der Freigabe.')
          ])
        ]
      }
    ]
  },
  digitalisierungsmanagement: {
    project: 'Analysiere einen bestehenden Prozess und entwickle eine digitale Lösung mit messbarem Nutzen. Begründe Auswahl, Datenschutz und Einführung.',
    exams: [
      {
        id: 'dm-geschaeftsmodell', title: 'Entwicklung eines digitalen Geschäftsmodells',
        summary: 'Kundennutzen, Erlösmodell und Wirtschaftlichkeit eines digitalen Angebots.',
        cases: [
          examCase('Digitales Terminportal', 'Ein Dienstleister möchte Wartezeiten am Telefon reduzieren. Ein webbasiertes Terminportal soll freien Zeiten automatisch eine Bestätigung zuordnen.', [
            written('Formuliere Zielgruppe und Nutzenversprechen als überprüfbare Annahme.',
              'Eine Zielgruppe sind Kunden, die ihre Termine außerhalb der telefonischen Erreichbarkeit buchen möchten.', 'Eine überprüfbare Annahme lautet, dass Kunden einen freien Termin online ohne Rückruf finden und bestätigen können.'),
            written('Welche zwei Kennzahlen würdest du in einem Pilotbetrieb erheben?',
              'Miss den Anteil erfolgreich abgeschlossener Online-Buchungen an begonnenen Buchungen.', 'Miss beispielsweise das Telefonaufkommen für Terminvereinbarungen oder die Zahl fehlerhafter Doppelbuchungen im gleichen Zeitraum.')
          ]),
          examCase('Digitaler Wartungsdienst', 'Ein Prototyp kostet im Monat 1.200 € fix. Jeder zahlende Kunde bringt 30 € Umsatz und verursacht 10 € variable Kosten pro Monat.', [
            written('Berechne den Deckungsbeitrag je Kunde und die Gewinnschwelle.',
              '30 € − 10 € = 20 € Deckungsbeitrag je Kunde und Monat.', '1.200 € ÷ 20 € = 60 Kunden zur Kostendeckung.'),
            written('Nenne zwei Unsicherheiten, die du im Pilotprojekt prüfen würdest.',
              'Prüfe, wie viele passende Interessenten tatsächlich zum vorgesehenen Preis abschließen.', 'Beobachte Betreuungsaufwand, Nutzungsverhalten oder Kündigungen, da sie Kosten und Erlöse verändern können.')
          ])
        ]
      },
      {
        id: 'dm-unterstuetzung', title: 'Kaufmännische Unterstützungsprozesse',
        summary: 'Angebote, Beschaffungsunterlagen und Wirtschaftlichkeitskontrolle.',
        cases: [
          examCase('Softwarebeschaffung', 'A kostet 9.000 € für die Einrichtung plus 1.200 € jährlich. B kostet 2.000 € für die Einrichtung plus 3.800 € jährlich. Verglichen werden drei Jahre ohne Abzinsung.', [
            written('Berechne die Gesamtkosten beider Angebote für den Zeitraum.',
              'A: 9.000 € + 3 × 1.200 € = 12.600 €.', 'B: 2.000 € + 3 × 3.800 € = 13.400 €.'),
            written('Welche zwei qualitativen Kriterien gehören zusätzlich in die Entscheidung?',
              'Prüfe fachliche Passung und Integrationsaufwand, etwa vorhandene Schnittstellen oder Datenexport.', 'Prüfe Support, Bindung und Wechselmöglichkeiten oder die für den Betrieb benötigte Verfügbarkeit.')
          ]),
          examCase('Rechnung prüfen', 'Die Bestellung enthält 40 Lizenzen. Nach dem Lieferschein werden bislang 30 bereitgestellt. Die Rechnung verlangt den Gesamtpreis für 40, ohne eine Teilzahlung zu nennen.', [
            written('Welche Unterlagen vergleichst du und was klärst du?',
              'Vergleiche Bestellung, dokumentierte Bereitstellung und Rechnung hinsichtlich Menge, Preis und Vereinbarungen.', 'Kläre, ob eine Teillieferung und volle Abrechnung vereinbart sind oder die Rechnung korrigiert werden muss.'),
            written('Wie behandelst du die Abweichung im Prozess?',
              'Dokumentiere die Differenz und leite sie an die zuständige Stelle sowie den Lieferanten zur Klärung weiter.', 'Erteile die Freigabe erst nach Klärung, etwa mit korrigierter Rechnung oder dokumentiertem Nachweis der Restlieferung.')
          ])
        ]
      }
    ]
  },
  itsystemmanagement: {
    project: 'Bearbeite einen Kundenauftrag von der Bedarfsermittlung bis zur Übergabe. Vergleiche Leistung und Kosten, dokumentiere Vereinbarungen und prüfe das Ergebnis.',
    exams: [
      {
        id: 'ism-systemloesung', title: 'Einführen einer IT-Systemlösung',
        summary: 'Kundenauftrag, Einführung, SLA und überprüfbare Abnahme.',
        cases: [
          examCase('Unterstützung für drei Standorte', 'Ein Kunde will zentralen Dateizugriff. Die Standorte sollen stabil auf ihre eigenen Projektbereiche zugreifen. Vor Projektbeginn sind die WAN-Kapazitäten noch nicht bekannt.', [
            written('Formuliere zwei messbare Abnahmekriterien.',
              'Definiere einen Dateitest mit repräsentativer Größe und vereinbarter maximaler Wartezeit an jedem Standort.', 'Ein Konto eines Standorts erhält Zugriff auf die eigenen Dateien; der Zugriff auf fremde Projektbereiche wird im Gegenversuch abgewiesen.'),
            written('Skizziere einen Einführungsplan für drei Standorte.',
              'Erhebe WAN-Kapazität, Volumen und Zugriffsanforderungen und richte einen Pilotstandort ein.', 'Plane die übrigen Standortwechsel nach bestandenem Pilot, inklusive Schulung, Abnahme und Rückfall auf den bisherigen Zugriff.')
          ]),
          examCase('Supportvertrag vergleichen', 'Anbieter A verspricht eine Reaktion innerhalb von zwei Stunden. Anbieter B verspricht die Wiederherstellung innerhalb von vier Stunden im definierten Servicefenster.', [
            written('Erläutere den Unterschied zwischen den Zusagen.',
              'Reaktionszeit beschreibt die Zeit bis zur qualifizierten Rückmeldung oder Aufnahme der Bearbeitung, je nach Vereinbarung.', 'Wiederherstellungszeit beschreibt die Zeit bis zur vereinbarten Wiederverfügbarkeit; sie gilt hier unter den definierten Servicebedingungen.'),
            written('Welche zwei Vertragsdetails musst du für einen fairen Vergleich zusätzlich prüfen?',
              'Prüfe vereinbarte Servicezeiten, Meldekanäle und Startpunkt des Zeitlaufs.', 'Prüfe Geltungsbereich der Zusage, Prioritätsstufen, Ausnahmen und Definition von Wiederherstellung.')
          ])
        ]
      },
      {
        id: 'ism-unterstuetzung', title: 'Kaufmännische Unterstützungsprozesse',
        summary: 'Angebotskalkulation, Marge und Soll-Ist-Vergleich.',
        cases: [
          examCase('Kundenangebot kalkulieren', 'Die Stückkosten liegen bei 390 €. Die Marge soll 25 % des Nettoverkaufspreises betragen. Der Kunde benötigt 12 Stück.', [
            written('Berechne den Nettoverkaufspreis je Stück.',
              'Die Kosten entsprechen 75 % des Verkaufspreises, weil sich die Marge auf den Verkaufspreis bezieht.', '390 € ÷ 0,75 = 520 € netto je Stück.'),
            written('Berechne den Nettogesamtpreis und Rohertrag vor weiteren Kosten.',
              '12 × 520 € = 6.240 € Nettogesamtpreis.', '12 × (520 € − 390 €) = 1.560 € Rohertrag vor weiteren Kosten.')
          ]),
          examCase('Auftrag nachkalkulieren', 'Für eine Installation waren 24 Stunden à 60 € interne Kosten geplant. Tatsächlich wurden 30 Stunden benötigt. Der Nettopreis des Auftrags ist fest vereinbart.', [
            written('Berechne Plan-, Ist- und Mehrkosten.',
              'Plan: 24 × 60 € = 1.440 €. Ist: 30 × 60 € = 1.800 €.', 'Die Mehrkosten betragen 360 €. Bei unverändertem Erlös sinkt das Ergebnis um diesen Betrag, sofern keine anderen Abweichungen vorliegen.'),
            written('Wie bereitest du den Soll-Ist-Vergleich für zukünftige Angebote auf?',
              'Ordne die zusätzliche Zeit konkreten Tätigkeiten und Ursachen zu, etwa nicht eingeplanten Schnittstellentests.', 'Übernimm Erkenntnisse in Kalkulation oder Leistungsbeschreibung und dokumentiere sie für Folgeprojekte.')
          ])
        ]
      }
    ]
  }
});

const wisoMock = {
  id: 'ap2-wiso', stage: 'AP2', title: 'Wirtschafts- und Sozialkunde', minutes: 60,
  summary: 'Gemeinsamer schriftlicher Bereich für alle sieben IT-Ausbildungen.',
  cases: [
    examCase('Ausbildung und Betrieb', 'Ordne typische Situationen im Ausbildungsbetrieb ein.', [
      choice('Welche Stellen verbinden sich im Kern der dualen Ausbildung?', ['Betrieb und Berufsschule', 'Hochschule und Arbeitsagentur', 'Finanzamt und Betrieb', 'Kammer und Universität'], 0, 'Der Ausbildungsbetrieb vermittelt betriebliche Praxis und die Berufsschule die dazugehörigen schulischen Inhalte.'),
      choice('Welche Angabe macht einen Ausbildungsnachweis aussagekräftig?', ['Eine zufällige Liste fremder Tätigkeiten', 'Konkrete Tätigkeiten und behandelte Unterrichtsthemen', 'Nur Namen der Kunden', 'Nur die Zahl der Urlaubstage'], 1, 'Ein Ausbildungsnachweis hält fest, was im Betrieb und in der Berufsschule bearbeitet und gelernt wurde.'),
      choice('Wer vertritt in einem Betrieb mit Betriebsrat die Interessen der Beschäftigten auf betrieblicher Ebene?', ['Die Buchhaltung', 'Die Gewerbeaufsicht', 'Der Betriebsrat', 'Der Prüfungsausschuss'], 2, 'Der Betriebsrat ist die gewählte Interessenvertretung auf betrieblicher Ebene.'),
      choice('Welche Aussage unterscheidet einen Tarifvertrag von einem individuellen Arbeitsvertrag?', ['Beide werden immer von derselben Person unterschrieben', 'Ein Tarifvertrag bestimmt nur die Aufgaben eines einzelnen Kunden', 'Ein Arbeitsvertrag regelt die Zusammenarbeit mehrerer Unternehmen', 'Ein Tarifvertrag wird zwischen Tarifparteien ausgehandelt, ein Arbeitsvertrag zwischen Arbeitgeber und Arbeitnehmer'], 3, 'Tarifvertragsparteien sind Gewerkschaften und Arbeitgeber oder Arbeitgeberverbände. Ein Arbeitsvertrag bezieht sich auf ein einzelnes Arbeitsverhältnis.')
    ]),
    examCase('Wirtschaft und Entscheidungen', 'Wende einfache wirtschaftliche Konzepte auf betriebliche Fälle an.', [
      choice('Welche Kosten fallen bei einem Softwaredienst unabhängig von der Anzahl aktiver Nutzer typischerweise monatlich fest an?', ['Servergebühr laut fester Monatspauschale', 'Nutzungsgebühr je Nutzerkonto', 'Versandgebühr je ausgeliefertem Gerät', 'Verkaufsprovision je Neukunde'], 0, 'Eine feste Monatspauschale bleibt innerhalb der vereinbarten Bedingungen unabhängig von der Menge.'),
      choice('Was ist ein Beispiel für steigende Nachfrage bei unverändertem Angebot?', ['Ein Anbieter erhöht die Produktionsmenge', 'Mehr Kunden wollen dieselbe verfügbare Zahl von Notebooks kaufen', 'Ein Anbieter ersetzt seine Verpackung', 'Weniger Kunden bestellen bei gleicher Menge'], 1, 'Wenn mehr Käufer dieselbe verfügbare Menge kaufen wollen, nimmt die Nachfrage zu.'),
      choice('Ein Team kann entweder ein Produkt verbessern oder eine interne Automatisierung umsetzen. Wie heißen die entgangenen Vorteile der nicht gewählten Alternative?', ['Umsatzsteuer', 'Restwert', 'Opportunitätskosten', 'Versandkosten'], 2, 'Opportunitätskosten bezeichnen den entgangenen Nutzen der besten nicht gewählten Alternative.'),
      choice('Ab wann erreicht ein Produkt die Gewinnschwelle?', ['Wenn der erste Verkauf stattfindet', 'Wenn ausschließlich variable Kosten gedeckt sind', 'Wenn sich die Fixkosten verdoppeln', 'Wenn Gesamterlöse und Gesamtkosten gleich hoch sind'], 3, 'An der Gewinnschwelle ist das Ergebnis null. Erlöse decken die variablen und die fixen Kosten.')
    ])
  ]
};
