const occupationsById = Object.freeze({
  anwendungsentwicklung: 'Fachinformatiker/in – Anwendungsentwicklung',
  systemintegration: 'Fachinformatiker/in – Systemintegration',
  datenprozess: 'Fachinformatiker/in – Daten- und Prozessanalyse',
  digitalevernetzung: 'Fachinformatiker/in – Digitale Vernetzung',
  systemelektronik: 'IT-Systemelektroniker/in',
  digitalisierungsmanagement: 'Kaufmann/-frau für Digitalisierungsmanagement',
  itsystemmanagement: 'Kaufmann/-frau für IT-System-Management'
});
const occupations = Object.values(occupationsById);

const examSource = 'https://www.ihk.de/ulm/hauptnavigation/ausbildungsbetriebe-azubis/beratung-und-infos/infos-fuer-ausbildungsbetriebe/pruefungsinhalte-und-ansprechpartner-berufe-a-z-/fachinformatiker-6955832';
const reportSource = 'https://www.frankfurt-main.ihk.de/aus-und-weiterbildung/ausbildung/ausbildungsberatung/ausbilderinfos/der-ausbildungsnachweis/richtlinien-zur-fuehrung-des-ausbildungsnachweises-5362398';
const privacySource = 'https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu';

const ap1Topics = [
  {
    id: 'hardware', title: 'Hardware', icon: 'monitor', tone: 'lilac',
    description: 'Komponenten auswählen, anschließen und prüfen.',
    questions: [
      ['Welche Komponente verliert ihren Inhalt normalerweise beim Ausschalten?', ['SSD', 'Festplatte', 'Arbeitsspeicher (RAM)', 'USB-Speicherstick'], 2, 'RAM ist flüchtiger Arbeitsspeicher. SSD, Festplatte und USB-Speicher behalten ihre Daten ohne Strom.'],
      ['Welcher Anschluss eignet sich für die digitale Bild- und Tonübertragung zum Monitor?', ['HDMI', 'RJ45-Ethernet', '3,5-mm-Mikrofoneingang', 'SATA'], 0, 'HDMI überträgt digitale Bild- und Tonsignale. SATA verbindet Massenspeicher mit dem Rechner.'],
      ['Was solltest du beim Ersatz eines Notebook-Netzteils prüfen?', ['Nur die Farbe des Gehäuses', 'Nur die Länge des Kabels', 'Nur die Größe des Notebooks', 'Kompatibilität von Anschluss, Spannung und Leistungsdaten'], 3, 'Die elektrischen und mechanischen Anforderungen des Geräts müssen erfüllt sein. Bei USB-C spielen auch passende Power-Delivery-Profile eine Rolle.'],
      ['Warum eignet sich eine SSD häufig für das Systemlaufwerk?', ['Sie braucht keinen freien Speicherplatz', 'Kurze Zugriffszeiten beschleunigen typischerweise Systemstart und Programmaufrufe', 'Sie ersetzt den Arbeitsspeicher', 'Sie verhindert Datenverlust bei Bedienfehlern'], 1, 'Eine SSD hat keine beweglichen Lese- und Schreibköpfe und erreicht typischerweise deutlich kürzere Zugriffszeiten als eine HDD.'],
      ['Welches Merkmal muss bei der RAM-Aufrüstung zuerst passen?', ['Die vom Mainboard unterstützte Speicherbauart', 'Die Auflösung des Monitors', 'Der Typ der Netzwerkkarte', 'Die Farbe des PCs'], 0, 'Mainboard und CPU müssen den Speichertyp und die Kapazität unterstützen. DDR4 und DDR5 sind beispielsweise mechanisch und elektrisch verschieden.'],
      ['Zwei gleich große Laufwerke mit je 1 TB werden als RAID 1 gespiegelt. Wie viel Kapazität ist vor Formatierung nutzbar?', ['500 GB', '2 TB', '1 TB', '4 TB'], 2, 'RAID 1 speichert dieselben Daten auf beiden Laufwerken. Bei zwei gleich großen Laufwerken steht die Kapazität eines Laufwerks bereit. Ein separates Backup bleibt erforderlich.']
    ]
  },
  {
    id: 'netzwerke', title: 'Netzwerke', icon: 'network', tone: 'mint',
    description: 'IP-Adressen, VLANs und wichtige Netzwerkdienste verstehen.',
    questions: [
      ['Wie viele klassische Host-Adressen hat ein IPv4-Netz mit /24?', ['128', '254', '255', '256'], 1, 'Ein /24-Netz hat 2⁸ = 256 Adressen. Abzüglich Netzadresse und Broadcast bleiben 254 Host-Adressen.'],
      ['Auf welcher OSI-Schicht leitet ein klassischer Ethernet-Switch Frames weiter?', ['Bitübertragung (Schicht 1)', 'Vermittlung (Schicht 3)', 'Transport (Schicht 4)', 'Sicherung (Schicht 2)'], 3, 'Der Switch wertet MAC-Adressen aus. Die Weiterleitung von Ethernet-Frames anhand dieser Adressen gehört zur Sicherungsschicht.'],
      ['Welcher Dienst verteilt automatisch IP-Adresse, Netzmaske und weitere Einstellungen?', ['DHCP', 'DNS', 'HTTPS', 'NTP'], 0, 'DHCP weist einem Gerät typischerweise eine IP-Adresse zu und kann weitere Parameter wie Gateway und DNS-Server mitliefern.'],
      ['Was ist die typische Aufgabe von DNS?', ['Netzwerkgeräte mit Strom versorgen', 'Dateien verschlüsseln', 'Namen wie example.com in IP-Adressen auflösen', 'Uhrzeiten im Netzwerk abgleichen'], 2, 'DNS liefert Datensätze zu Namen, darunter IPv4- und IPv6-Adressen.'],
      ['Was bewirkt ein VLAN auf einem entsprechend konfigurierten Switch?', ['Es erhöht automatisch die Bitrate', 'Es trennt Geräte logisch in eigene Broadcast-Domänen', 'Es erstellt ein Backup der Konfiguration', 'Es vergibt öffentliche IP-Adressen'], 1, 'VLANs ermöglichen logische Layer-2-Netze auf gemeinsamer Hardware. Verkehr zwischen unterschiedlichen VLANs braucht in der Regel Routing.'],
      ['Welche Adresse nutzt ein Client als nächsten Hop zu einem entfernten Netz, wenn keine speziellere Route existiert?', ['Die Broadcast-Adresse', 'Die Adresse des DNS-Servers', 'Die eigene IP-Adresse', 'Die Adresse seines Standardgateways'], 3, 'Für Ziele außerhalb des lokalen Netzes leitet der Client Pakete über einen passenden Router weiter. Bei der Standardroute ist das sein Standardgateway.']
    ]
  },
  {
    id: 'sicherheit', title: 'IT-Sicherheit', icon: 'shield', tone: 'peach',
    description: 'Schutzziele, Berechtigungen und Backups im Betrieb anwenden.',
    questions: [
      ['Welches Schutzziel unterstützt die Verschlüsselung gespeicherter Dateien vor allem?', ['Verfügbarkeit', 'Belastbarkeit', 'Vertraulichkeit', 'Ergonomie'], 2, 'Verschlüsselung schützt Informationen vor unbefugtem Lesen, solange Schlüssel und Zugang angemessen geschützt sind.'],
      ['Eine unerwartete E-Mail fordert dich auf, ein Kennwort über einen Link zu bestätigen. Was ist sinnvoll?', ['Den Absender über einen bekannten Kanal prüfen und die Nachricht nach Betriebsprozess melden', 'Den Link auf einem anderen Gerät öffnen', 'Dein Passwort zurückschicken', 'Die Mail an das gesamte Team weiterleiten'], 0, 'Über einen bereits bekannten Kontaktweg lässt sich der Absender unabhängig von der Nachricht überprüfen.'],
      ['Welche Anmeldung verwendet zwei unterschiedliche Faktoren?', ['Passwort und PIN', 'Zwei Passwörter', 'PIN und Sicherheitsfrage', 'Passwort und Bestätigung auf einem registrierten Sicherheitsschlüssel'], 3, 'Passwort ist Wissen. Der Sicherheitsschlüssel ist Besitz. Zwei Geheimnisse gehören dagegen zum selben Faktor.'],
      ['Wie prüfst du, ob eine Sicherung im Ernstfall hilft?', ['Den Dateinamen der Sicherung erfragen', 'Eine kontrollierte Wiederherstellung testen', 'Auf die Größe der Sicherung schauen', 'Die Sicherung einmal umbenennen'], 1, 'Ein Wiederherstellungstest zeigt, ob die Daten lesbar sind und ob der Betrieb sie tatsächlich zurückspielen kann.'],
      ['Welcher Zugriff folgt dem Prinzip der geringsten Berechtigung?', ['Alle im Betrieb erhalten Administrationsrechte', 'Ein Konto erhält vorsorglich Zugriff auf sämtliche Projektordner', 'Ein Konto erhält nur die für seine Aufgaben benötigten Rechte', 'Mehrere Teams nutzen dieselbe Admin-Anmeldung'], 2, 'Weniger Berechtigungen verringern den möglichen Schaden durch Fehler oder kompromittierte Konten.'],
      ['Welches Ziel hat die Prüfung einer digitalen Signatur vor der Softwareinstallation?', ['Herkunft und Unverändertheit der signierten Daten prüfen', 'Die Installationsdauer verdoppeln', 'Den Arbeitsspeicher überprüfen', 'Einen Wiederherstellungspunkt erzeugen'], 0, 'Eine gültige Signatur kann mit einem vertrauenswürdigen Schlüssel die Herkunft bestätigen und Änderungen erkennen.']
    ]
  },
  {
    id: 'datenschutz', title: 'Datenschutz', icon: 'lock', tone: 'lilac',
    description: 'Personenbezogene Daten erkennen und sparsam verwenden.',
    questions: [
      ['Welche Information ist in einem Kundensystem typischerweise personenbezogen?', ['Eine allgemeine Gerätenorm', 'Die geschäftliche E-Mail-Adresse einer eindeutig identifizierbaren Person', 'Die Nennleistung eines Netzteils', 'Die unverknüpfte Artikelnummer eines Produkts'], 1, 'Eine E-Mail-Adresse, die eine Person identifiziert, kann ein personenbezogenes Datum sein.'],
      ['Was bedeutet Datenminimierung bei einem Ticket für einen Monitortausch?', ['Vorsorglich alle Stammdaten kopieren', 'Eine private Telefonnummer verlangen', 'Ein Foto eines Ausweises hinzufügen', 'Nur Angaben erfassen, die für die Bearbeitung erforderlich sind'], 3, 'Art. 5 DSGVO verlangt, personenbezogene Daten auf das für den Zweck notwendige Maß zu begrenzen.'],
      ['Welche Handlung entspricht der Zweckbindung?', ['Kontaktinformationen aus einem Supportfall für die Bearbeitung dieses Falls verwenden', 'Die Kundenliste aus dem Support ohne Prüfung in eine andere Kampagne übernehmen', 'Kontaktdaten vorsorglich sammeln', 'Daten unabhängig von ihrem ursprünglichen Zweck öffentlich machen'], 0, 'Personenbezogene Daten werden für festgelegte Zwecke erhoben. Eine spätere Nutzung für andere Zwecke muss gesondert beurteilt werden.'],
      ['Was solltest du bei einer Anweisung tun, echte Kundendaten in eine externe Testumgebung zu kopieren?', ['Die Daten sofort vollständig kopieren', 'Die Daten per Privatmail schicken', 'Den Bedarf und die Freigabe prüfen und möglichst synthetische Testdaten nutzen', 'Nur den Dateinamen ändern'], 2, 'Mit synthetischen Testdaten lässt sich der Test oft ohne Offenlegung personenbezogener Daten durchführen.'],
      ['Welche Maßnahme schützt Kundendaten auf einem unbeaufsichtigten Arbeitsplatz?', ['Die Bildschirmhelligkeit verringern', 'Den Bildschirm sperren', 'Die Tastatur weglegen', 'Das Browserfenster minimieren'], 1, 'Die Sitzungssperre schützt geöffnete Anwendungen vor unmittelbarem Zugriff durch Dritte.'],
      ['Was ist ein erster sinnvoller Schritt, wenn du personenbezogene Daten an den falschen Empfänger geschickt hast?', ['Den Vorfall ignorieren', 'Die Nachricht aus deinem Postausgang löschen und abwarten', 'Die Daten an alle Beteiligten weiterleiten', 'Den Vorfall unverzüglich intern über den vorgesehenen Meldeweg melden'], 3, 'Die zuständige Stelle kann den Vorfall bewerten, Maßnahmen ergreifen und gegebenenfalls erforderliche Meldungen veranlassen.']
    ]
  },
  {
    id: 'kundenbedarf', title: 'Kundenbedarf', icon: 'people', tone: 'mint',
    description: 'Anforderungen klären, Angebote vergleichen und Ergebnisse abnehmen.',
    questions: [
      ['Ein Kunde möchte einen „schnelleren PC“. Welche erste Frage hilft beim Erfassen des Bedarfs?', ['„Bei welchen Anwendungen und Arbeitsschritten bemerkst du Wartezeiten?“', '„Welche Gehäusefarbe gefällt dir?“', '„Möchtest du bestellen, bevor wir die Nutzung klären?“', '„Können wir den bisherigen PC sofort entsorgen?“'], 0, 'Ein konkretes Nutzungsproblem hilft, Anforderungen abzuleiten und eine passende Lösung zu wählen.'],
      ['Welche Anforderung ist am besten überprüfbar?', ['„Die Geräte sollen modern sein.“', '„Der Arbeitsplatz muss Spaß machen.“', '„Zwei vorhandene 4K-Monitore müssen gleichzeitig mit 60 Hz laufen.“', '„Die Lösung soll rundum optimal sein.“'], 2, 'Auflösung, Anzahl und Bildwiederholrate lassen sich bei der Abnahme messen oder nachweisen.'],
      ['Welches Merkmal ist eine Muss-Anforderung, wenn der Kundenauftrag tägliche Videokonferenzen verlangt?', ['Ein Gehäuse aus Aluminium', 'Eine geeignete Audio- und Kameralösung', 'Eine beleuchtete Tastatur', 'Eine optionale Mausfarbe'], 1, 'Für die geforderte Nutzung müssen Bild und Ton technisch möglich sein. Die Gehäusefarbe beeinflusst diese Funktion nicht.'],
      ['Was ist beim Vergleich zweier Arbeitsplatzangebote besonders hilfreich?', ['Nur die Schriftgröße prüfen', 'Den Anbieter alphabetisch wählen', 'Nur auf den Stückpreis schauen', 'Leistungsumfang, Folgekosten und vereinbarte Anforderungen vergleichen'], 3, 'Ein günstiger Kaufpreis kann durch benötigtes Zubehör, Support oder Lizenzen relativiert werden.'],
      ['Welche Tätigkeit gehört typischerweise zur Abnahme eines eingerichteten Arbeitsplatzes?', ['Vereinbarte Funktionen prüfen und das Ergebnis festhalten', 'Das Inventar ohne Prüfung löschen', 'Alle Konten der Nutzer deaktivieren', 'Die Anforderungen erst nach der Übergabe ermitteln'], 0, 'Die Abnahme gleicht das Ergebnis mit den vereinbarten Anforderungen ab und hält offene Punkte fest.'],
      ['Was sollte eine kurze Übergabe an die künftige Nutzerin enthalten?', ['Ausschließlich die Einkaufsrechnung', 'Die Admin-Passwörter des Unternehmens', 'Eine Einführung in relevante Funktionen und den Supportweg', 'Beliebige technische Details anderer Arbeitsplätze'], 2, 'Wer die benötigten Funktionen und Kontaktwege kennt, kann den Arbeitsplatz sicher und selbstständig nutzen.']
    ]
  },
  {
    id: 'rechnen', title: 'Berechnungen', icon: 'calculator', tone: 'peach',
    description: 'Preise, Einheiten, Übertragungszeiten und Energiebedarf berechnen.',
    questions: [
      ['Eine SSD kostet netto 250 €. Wie viel kostet sie brutto mit einem vorgegebenen Steuersatz von 19 %?', ['269,00 €', '297,50 €', '302,50 €', '202,50 €'], 1, '250 € × 1,19 = 297,50 €. Der Steueranteil beträgt 47,50 €.'],
      ['Wie viele Bytes sind 2 MiB?', ['2.000 Byte', '2.000.000 Byte', '2.048 Byte', '2.097.152 Byte'], 3, '1 MiB entspricht 1.024 × 1.024 Byte. Verdoppelt sind das 2.097.152 Byte.'],
      ['Wie lange dauert die Übertragung von 100 MB bei 20 Mbit/s idealisiert ohne Overhead?', ['40 s', '5 s', '20 s', '80 s'], 0, '100 MB sind 800 Mbit. 800 Mbit ÷ 20 Mbit/s = 40 Sekunden.'],
      ['Ein Gerät zieht im Schnitt 60 W und läuft 8 Stunden. Wie viel Energie verbraucht es?', ['7,5 kWh', '4,8 kWh', '0,48 kWh', '48 kWh'], 2, '60 W sind 0,06 kW. 0,06 kW × 8 h = 0,48 kWh.'],
      ['Zehn Geräte kosten je 480 €. Es gibt 12 % Rabatt auf den Gesamtpreis. Wie hoch ist der Endpreis?', ['4.224 €', '4.320 €', '4.680 €', '4.788 €'], 0, '10 × 480 € = 4.800 €. 4.800 € × 0,88 = 4.224 €.'],
      ['Ein Angebot enthält 8 PCs zu je 650 € und eine einmalige Einrichtung zu 320 €. Was kostet es insgesamt?', ['5.200 €', '7.760 €', '6.080 €', '5.520 €'], 3, 'Die PCs kosten zusammen 8 × 650 € = 5.200 €. Mit der einmaligen Einrichtung sind es 5.520 €.']
    ]
  }
];
