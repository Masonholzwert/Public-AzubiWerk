const ap1FormatSource = 'https://www.ihk.de/oldenburg/geschaeftsfelder/ausbildungweiterbildung/ausbildung/tipps-zur-ausbildung/it-berufe-leitfaden-abschlusspruefung-6733866';

// AP1 "Einrichten eines IT-gestützten Arbeitsplatzes": four Aufgaben of 25 points in the style of the paper.
// Each Aufgabe comes from a pool of versions and draws new values on every attempt.
const ap1Companies = [
  ['die Bildungsakademie Nord GmbH', 'Weiterbildungsträger'],
  ['die Hansen Logistik KG', 'Spedition'],
  ['die Stadtwerke Lindenau', 'Energieversorger'],
  ['die Praxisgemeinschaft am Markt', 'Arztpraxis'],
  ['die Becker Maschinenbau GmbH', 'Maschinenbauer']
];
const ap1Situation = company => `Sie sind Mitarbeiter/in der IT-Service Lorenz GmbH. Ihr Kunde, ${company[0]} (${company[1]}), richtet neue IT-Arbeitsplätze ein. Sie begleiten das Projekt von der Beschaffung bis zur Übergabe.`;

function ap1Angebote(r, company) {
  const count = r.int(8, 24);
  const make = () => ({ price: r.step(690, 1190, 10), rebate: r.pick([5, 8, 10, 12, 15]), skonto: r.pick([0, 2, 3]), freight: r.pick([0, 49, 89, 120, 150]) });
  const offers = [make(), make()];
  const calc = o => {
    const list = roundTo(count * o.price, 2);
    const rebate = roundTo(list * o.rebate / 100, 2);
    const target = roundTo(list - rebate, 2);
    const skonto = roundTo(target * o.skonto / 100, 2);
    const cash = roundTo(target - skonto, 2);
    return { list, rebate, target, skonto, cash, total: roundTo(cash + o.freight, 2) };
  };
  const [a, b] = offers.map(calc);
  const cheaper = a.total <= b.total ? 0 : 1;
  const money = value => ({ a: value, unit: '€' });
  const criteria = r.sample([['Preis', [10, 7]], ['Service und Garantie', [5, 9]], ['Akkulaufzeit', [6, 8]], ['Gewicht', [8, 6]], ['Lieferzeit', [9, 5]], ['Ergonomie der Tastatur', [6, 9]]], 3);
  const weights = r.pick([[50, 30, 20], [40, 35, 25], [45, 35, 20], [40, 40, 20]]);
  const scores = criteria.map(([, base]) => base.map(points => Math.min(10, Math.max(1, points + r.int(-1, 1)))));
  const weighted = scores.map((pair, i) => pair.map(points => roundTo(points * weights[i] / 100, 2)));
  const sums = [0, 1].map(k => roundTo(weighted.reduce((sum, pair) => sum + pair[k], 0), 2));
  return hs('Angebote vergleichen und auswählen', `${ap1Situation(company)} Für die Ausstattung werden ${count} Notebooks benötigt. Zwei Lieferer haben Angebote abgegeben (Anlage 1).`, [
    tableTask(10, 'Führen Sie den quantitativen Angebotsvergleich durch (Bezugskalkulation).', ['Kalkulationsschritt', 'Lieferer A', 'Lieferer B'], [
      ['Listeneinkaufspreis gesamt', money(a.list), money(b.list)],
      ['− Liefererrabatt', money(a.rebate), money(b.rebate)],
      ['= Zieleinkaufspreis', money(a.target), money(b.target)],
      ['− Liefererskonto', money(a.skonto), money(b.skonto)],
      ['= Bareinkaufspreis', money(a.cash), money(b.cash)],
      ['+ Bezugskosten', euro(offers[0].freight), euro(offers[1].freight)],
      ['= Bezugspreis (Einstandspreis)', money(a.total), money(b.total)]
    ], `A: ${euro(a.list)} − ${euro(a.rebate)} = ${euro(a.target)} − ${euro(a.skonto)} = ${euro(a.cash)} + ${euro(offers[0].freight)} = ${euro(a.total)}. B: ${euro(b.list)} − ${euro(b.rebate)} = ${euro(b.target)} − ${euro(b.skonto)} = ${euro(b.cash)} + ${euro(offers[1].freight)} = ${euro(b.total)}.`),
    { ...choice('Welcher Lieferer ist nach dem quantitativen Vergleich günstiger?', ['Lieferer A', 'Lieferer B'], cheaper, `Bezugspreis A ${euro(a.total)}, B ${euro(b.total)}.`), points: 3, keepOrder: true },
    tableTask(8, 'Vervollständigen Sie die Nutzwertanalyse. Berechnen Sie die gewichteten Punkte und die Summe je Lieferer.', ['Kriterium', 'Gewichtung', 'Punkte A', 'gewichtet A', 'Punkte B', 'gewichtet B'], [
      ...criteria.map(([name], i) => [name, `${weights[i]} %`, String(scores[i][0]), { a: weighted[i][0], tol: 0.01 }, String(scores[i][1]), { a: weighted[i][1], tol: 0.01 }]),
      ['Summe', '100 %', '', { a: sums[0], tol: 0.01 }, '', { a: sums[1], tol: 0.01 }]
    ], `Gewichtete Punkte = Punkte × Gewichtung. Summe A ${de(sums[0], 2)}, B ${de(sums[1], 2)}. ${sums[0] === sums[1] ? 'Gleichstand.' : `Qualitativ liegt Lieferer ${sums[0] > sums[1] ? 'A' : 'B'} vorn.`}`),
    linesTask(4, 'Nennen Sie zwei Gründe, warum der Kunde nicht allein nach dem Bezugspreis entscheiden sollte.', 2,
      [2, 'Etwa: Service, Garantie und Ausfallzeiten verursachen Folgekosten.'], [2, 'Etwa: Qualitative Kriterien wie Ergonomie oder Lieferzeit beeinflussen den Nutzen.'])
  ], [
    { title: 'Angebote', body: sheet(['', 'Lieferer A', 'Lieferer B'], [['Listenpreis je Notebook', euro(offers[0].price), euro(offers[1].price)], ['Liefererrabatt', `${offers[0].rebate} %`, `${offers[1].rebate} %`], ['Skonto bei Zahlung in 10 Tagen', `${offers[0].skonto} %`, `${offers[1].skonto} %`], ['Bezugskosten (pauschal)', euro(offers[0].freight), euro(offers[1].freight)]]) }
  ]);
}

function ap1Leasing(r, company) {
  const count = r.int(6, 20);
  const price = r.step(790, 1490, 10);
  const rate = roundTo(price * r.step(0.028, 0.036, 0.001), 2);
  const months = r.pick([24, 36, 48]);
  const buy = roundTo(count * price, 2);
  const lease = roundTo(count * rate * months, 2);
  const diff = roundTo(lease - buy, 2);
  const oldW = r.step(45, 90, 5), newW = r.step(12, 25, 1), hours = r.step(1600, 2200, 100), kwhPrice = r.step(0.28, 0.4, 0.01);
  const kwh = roundTo((oldW - newW) * count * hours / 1000, 2);
  const save = roundTo(kwh * kwhPrice, 2);
  const years = months / 12;
  const service = r.step(40, 90, 5);
  const tcoBuy = roundTo(buy + years * count * service, 2);
  return hs('Kaufen oder leasen', `${ap1Situation(company)} Es werden ${count} neue Notebooks benötigt. Ein Notebook kostet ${euro(price)} netto. Alternativ bietet der Lieferer Leasing für ${euro(rate)} je Gerät und Monat bei einer Laufzeit von ${months} Monaten an. Wartung ist im Leasing enthalten, beim Kauf fallen ${euro(service)} je Gerät und Jahr an.`, [
    calcTask(6, 'Berechnen Sie die Kosten für Kauf und Leasing über die gesamte Laufzeit (ohne Wartung) sowie die Differenz.', [{ label: 'Kauf', a: buy, unit: '€' }, { label: 'Leasing', a: lease, unit: '€' }, { label: 'Differenz', a: Math.abs(diff), unit: '€' }],
      `Kauf: ${count} · ${euro(price)} = ${euro(buy)}. Leasing: ${count} · ${euro(rate)} · ${months} = ${euro(lease)}. Differenz ${euro(Math.abs(diff))}.`),
    tableTask(7, 'Vervollständigen Sie den Kostenvergleich über die Laufzeit einschließlich Wartung.', ['Position', 'Kauf', 'Leasing'], [
      ['Anschaffung bzw. Leasingraten', { a: buy, unit: '€' }, { a: lease, unit: '€' }],
      [`Wartung (${years} Jahre)`, { a: roundTo(years * count * service, 2), unit: '€' }, '0,00 €'],
      ['Summe', { a: tcoBuy, unit: '€' }, { a: lease, unit: '€' }]
    ], `Wartung beim Kauf: ${years} · ${count} · ${euro(service)} = ${euro(years * count * service)}. Summe Kauf ${euro(tcoBuy)}, Leasing ${euro(lease)}.`),
    { ...choice('Welche Alternative ist über die Laufzeit günstiger?', ['Kauf', 'Leasing'], tcoBuy <= lease ? 0 : 1, `Kauf ${euro(tcoBuy)}, Leasing ${euro(lease)}.`), points: 3, keepOrder: true },
    calcTask(5, `Die alten Desktop-PCs nehmen im Mittel ${oldW} W auf, die neuen Notebooks ${newW} W. Berechnen Sie für ${de(hours)} Betriebsstunden im Jahr und ${de(kwhPrice, 2)} €/kWh die jährliche Einsparung.`, [{ label: 'Energie', a: kwh, unit: 'kWh', tol: 0.5 }, { label: 'Kosten', a: save, unit: '€', tol: 0.02 }],
      `(${oldW} W − ${newW} W) · ${count} · ${de(hours)} h = ${de(kwh)} kWh. ${de(kwh)} kWh · ${de(kwhPrice, 2)} €/kWh = ${euro(save)}.`),
    linesTask(4, 'Nennen Sie je einen Vorteil des Leasings und des Kaufs.', 2,
      [2, 'Leasing: keine hohe Anfangsinvestition, Liquidität bleibt erhalten, planbare Raten, Geräte regelmäßig erneuert.'], [2, 'Kauf: Eigentum, meist günstiger über die Nutzungsdauer, freie Verwendung und Weiterverkauf.'])
  ]);
}

function ap1Netz(r, company) {
  const third = r.int(10, 99);
  const parts = r.pick([2, 4, 8]);
  const bits = Math.log2(parts);
  const prefix = 24 + bits, size = 256 / parts, n = r.int(2, parts);
  const net = (n - 1) * size;
  const dhcpStart = r.int(10, 40), dhcpEnd = dhcpStart + r.int(20, 60);
  const devices = r.int(15, 70);
  const range = dhcpEnd - dhcpStart + 1;
  const v6 = r.pick([
    ['2001:0db8:0000:0000:0a10:0000:0000:0001', ['2001:db8::a10:0:0:1', '2001:db8:0:0:a10::1']],
    ['fe80:0000:0000:0000:0204:61ff:fe9d:f156', ['fe80::204:61ff:fe9d:f156']],
    ['2001:0db8:0aa0:0000:0000:0000:0000:00ff', ['2001:db8:aa0::ff']],
    ['2a02:0810:0000:0000:0000:0000:0bad:0001', ['2a02:810::bad:1']]
  ]);
  const v6b = r.pick([
    ['2001:0db8:0000:0042:0000:0000:0000:0010', ['2001:db8:0:42::10']],
    ['fd00:0000:0000:0001:0000:0000:0000:0001', ['fd00:0:0:1::1']],
    ['2001:0db8:1234:0000:0000:0000:0000:0000', ['2001:db8:1234::']]
  ]);
  const addressPool = r.pick([
    ['169.254.12.7', 'Das Gerät hat keinen DHCP-Server erreicht und sich selbst eine APIPA-Adresse gegeben.', 0],
    ['127.0.0.1', 'Es ist die Loopback-Adresse des eigenen Geräts.', 1],
    ['10.20.30.40', 'Es ist eine private Adresse nach RFC 1918.', 2]
  ]);
  return hs('Netzwerk einrichten', `${ap1Situation(company)} Für die neuen Arbeitsplätze steht das Netz 192.168.${third}.0/24 zur Verfügung. Es soll in ${parts} gleich große Teilnetze aufgeteilt werden. Die neuen Arbeitsplätze kommen in Teilnetz ${n}.`, [
    tableTask(9, `Vervollständigen Sie die Angaben zu Teilnetz ${n}.`, ['Angabe', 'Wert'], [
      ['Präfixlänge (CIDR)', { a: [`/${prefix}`, String(prefix)] }],
      ['Subnetzmaske', { a: [`255.255.255.${256 - size}`] }],
      ['Netzadresse', { a: [`192.168.${third}.${net}`] }],
      ['Erste nutzbare Adresse', { a: [`192.168.${third}.${net + 1}`] }],
      ['Letzte nutzbare Adresse', { a: [`192.168.${third}.${net + size - 2}`] }],
      ['Broadcastadresse', { a: [`192.168.${third}.${net + size - 1}`] }],
      ['Nutzbare Adressen je Teilnetz', { a: size - 2, tol: 0 }]
    ], `${parts} Teilnetze brauchen ${bits} zusätzliche Bit: /${prefix}, Maske 255.255.255.${256 - size}, ${size} Adressen je Teilnetz. Teilnetz ${n}: .${net} bis .${net + size - 1}, nutzbar .${net + 1} bis .${net + size - 2}.`),
    calcTask(4, `Ein DHCP-Bereich reicht von .${dhcpStart} bis .${dhcpEnd}. Es sollen ${devices} Geräte dynamisch versorgt werden. Berechnen Sie die Anzahl der Adressen im Bereich und die Reserve bzw. den Fehlbedarf (negativ).`, [{ label: 'Adressen', a: range, unit: '' }, { label: 'Reserve', a: range - devices, unit: '' }],
      `${dhcpEnd} − ${dhcpStart} + 1 = ${range} Adressen. ${range} − ${devices} = ${range - devices}.`),
    tableTask(6, 'Kürzen Sie die IPv6-Adressen so weit wie möglich.', ['IPv6-Adresse', 'Gekürzt'], [
      [v6[0], { a: v6[1] }], [v6b[0], { a: v6b[1] }]
    ], `Führende Nullen je Block entfallen, eine Folge von Null-Blöcken wird einmal durch :: ersetzt: ${v6[1][0]} und ${v6b[1][0]}.`),
    { ...choice(`Ein Notebook zeigt die IPv4-Adresse ${addressPool[0]}. Welche Aussage trifft zu?`, ['Das Gerät hat keinen DHCP-Server erreicht und sich selbst eine APIPA-Adresse gegeben.', 'Es ist die Loopback-Adresse des eigenen Geräts.', 'Es ist eine private Adresse nach RFC 1918.', 'Es ist eine öffentliche Adresse aus dem Internet.'], addressPool[2], addressPool[1]), points: 3 },
    linesTask(3, 'Ein Notebook erreicht einen Server über die IP-Adresse, aber nicht über den Namen. Nennen Sie die wahrscheinliche Ursache und einen Prüfschritt.', 2,
      [1, 'Ursache: Namensauflösung (DNS) gestört oder falscher DNS-Server eingetragen.'], [2, 'Prüfschritt: DNS-Eintrag mit ipconfig /all prüfen und mit nslookup den Namen abfragen.'])
  ]);
}

function ap1Daten(r, company) {
  const res = r.pick([[1920, 1080], [2560, 1440], [3840, 2160]]);
  const depth = r.pick([24, 32]);
  const bytes = res[0] * res[1] * depth / 8;
  const mib = roundTo(bytes / 1024 / 1024, 2);
  const gb = r.step(2, 40, 0.5), mbit = r.pick([50, 100, 250, 500, 1000]);
  const seconds = gb * 8000 / mbit;
  const minutes = roundTo(seconds / 60, 2);
  const conversions = r.sample([
    ['1 GiB in MiB', 1024, 'MiB'], ['1 GB in MB', 1000, 'MB'], ['2 TB in GB', 2000, 'GB'], ['4 KiB in Byte', 4096, 'Byte'],
    ['500 GB in GiB (gerundet)', roundTo(500e9 / 2 ** 30, 2), 'GiB'], ['1 TB in GiB (gerundet)', roundTo(1e12 / 2 ** 30, 2), 'GiB'], ['16 Mbit in MB', 2, 'MB']
  ], 4);
  return hs('Daten und Schnittstellen', `${ap1Situation(company)} An den Arbeitsplätzen werden Monitore mit ${res[0]} × ${res[1]} Pixeln eingesetzt. Große Projektdateien werden über die Internetleitung mit ${mbit} Mbit/s an einen Cloudspeicher übertragen.`, [
    calcTask(5, `Berechnen Sie den Speicherbedarf eines unkomprimierten Bildes mit ${depth} Bit Farbtiefe in MiB.`, [{ label: 'Speicherbedarf', a: mib, unit: 'MiB', tol: 0.02 }],
      `${res[0]} · ${res[1]} · ${depth} Bit ÷ 8 = ${de(bytes)} Byte. ÷ 1024 ÷ 1024 ≈ ${de(mib, 2)} MiB.`),
    calcTask(5, `Berechnen Sie die Übertragungsdauer für ${de(gb)} GB bei ${mbit} Mbit/s (ohne Protokoll-Overhead).`, [{ label: 'Dauer', a: minutes, unit: 'min', tol: 0.05 }],
      `${de(gb)} GB · 8.000 = ${de(gb * 8000)} Mbit. ÷ ${mbit} Mbit/s = ${de(seconds, 1)} s ≈ ${de(minutes, 2)} min.`),
    tableTask(6, 'Rechnen Sie die Größen um.', ['Angabe', 'Ergebnis', 'Einheit'], conversions.map(([text, value, unit]) => [text, { a: value, tol: Math.max(0.01, value * 0.001) }, unit]),
      conversions.map(([text, value, unit]) => `${text}: ${de(value)} ${unit}`).join('. ') + '. Dezimalpräfixe (k, M, G, T) rechnen mit 1.000, Binärpräfixe (Ki, Mi, Gi) mit 1.024.'),
    pool(
      { ...choice('Ein Monitor soll mit 3840 × 2160 Pixeln bei 120 Hz betrieben werden. Welche Schnittstelle ist dafür geeignet?', ['HDMI 1.4', 'DisplayPort 1.4 oder HDMI 2.1', 'VGA', 'DVI-D Single Link'], 1, 'HDMI 1.4 schafft 4K nur mit 30 Hz, VGA und DVI Single Link noch weniger. DisplayPort 1.4 und HDMI 2.1 unterstützen 4K mit 120 Hz.'), points: 3 },
      { ...choice('Über welche Schnittstelle kann ein Notebook mit einem Kabel Bild, Daten und Strom an eine Dockingstation übertragen?', ['USB-C mit DisplayPort Alt Mode und Power Delivery', 'RJ45', 'HDMI 2.0', 'SATA'], 0, 'USB-C mit DP Alt Mode und USB Power Delivery überträgt Bild, Daten und Ladestrom über ein Kabel.'), points: 3 }
    ),
    matchTask('Ordnen Sie die Speicher ihrer Eigenschaft zu.', ['SSD (NVMe)', 'HDD', 'RAM', 'Cloudspeicher'], ['flüchtig, sehr schnell', 'nicht flüchtig, schnell, ohne bewegliche Teile', 'nicht flüchtig, mechanisch, günstig je TB', 'Speicher beim Dienstleister, abhängig von der Internetverbindung'], [1, 2, 0, 3],
      'RAM verliert die Daten ohne Strom. SSDs speichern ohne Mechanik, HDDs mit drehenden Scheiben. Cloudspeicher liegt beim Anbieter.', 3),
    linesTask(3, 'Nennen Sie drei Vorteile einer SSD gegenüber einer HDD im Notebook.', 3,
      [1, 'Kürzere Zugriffszeiten, schnelleres Starten'], [1, 'Unempfindlich gegen Erschütterungen'], [1, 'Geringerer Energiebedarf, leise, leichter'])
  ]);
}

function ap1Sicherheit(r, company) {
  const goals = r.sample([
    ['Ein Angreifer liest Kundendaten auf einem gestohlenen Notebook.', 0], ['Ein Mitarbeiter liest fremde Gehaltsdaten im Netzlaufwerk.', 0],
    ['Ein Virus verändert Rechnungsbeträge in der Datenbank.', 1], ['Eine E-Mail wird auf dem Weg unbemerkt verändert.', 1],
    ['Der Server fällt nach einem Stromausfall für einen Tag aus.', 2], ['Ransomware verschlüsselt alle Dateien, sie sind nicht mehr nutzbar.', 2]
  ], 4);
  const availability = r.pick([99, 99.5, 99.9, 99.99]);
  const hoursYear = roundTo(8760 * (100 - availability) / 100, 2);
  const minutesMonth = roundTo(30 * 24 * 60 * (100 - availability) / 100, 1);
  const controls = r.sample([
    ['Serverraum mit Chipkarte und Protokoll', 0], ['Videoüberwachung am Eingang', 0],
    ['Anmeldung mit Passwort und zweitem Faktor', 1], ['Automatische Bildschirmsperre nach 5 Minuten', 1],
    ['Rollenbasierte Rechte im Dateisystem', 2], ['Lesezugriff auf Personalakten nur für die Personalabteilung', 2]
  ], 4);
  const kinds = ['Zutrittskontrolle', 'Zugangskontrolle', 'Zugriffskontrolle'];
  return hs('IT-Sicherheit und Datenschutz', `${ap1Situation(company)} Auf den Notebooks werden personenbezogene Daten verarbeitet. Der Kunde möchte wissen, wie er die Daten schützt und wie zuverlässig der neue Server sein muss.`, [
    matchTask('Ordnen Sie die Vorfälle dem verletzten Schutzziel zu.', goals.map(([text]) => text), ['Vertraulichkeit', 'Integrität', 'Verfügbarkeit'], goals.map(([, goal]) => goal),
      'Vertraulichkeit: nur Befugte sehen Daten. Integrität: Daten sind unverändert und korrekt. Verfügbarkeit: Daten und Systeme sind nutzbar, wenn sie gebraucht werden.', 4),
    calcTask(6, `Der Dienstleister garantiert eine Verfügbarkeit von ${de(availability)} %. Berechnen Sie die höchstens zulässige Ausfallzeit pro Jahr (365 Tage) in Stunden und pro Monat (30 Tage) in Minuten.`, [{ label: 'pro Jahr', a: hoursYear, unit: 'h', tol: 0.02 }, { label: 'pro Monat', a: minutesMonth, unit: 'min', tol: 0.2 }],
      `Ausfall ${de(roundTo(100 - availability, 2))} %. 8.760 h · ${de(roundTo(100 - availability, 2))} % = ${de(hoursYear, 2)} h. 43.200 min · ${de(roundTo(100 - availability, 2))} % = ${de(minutesMonth, 1)} min.`),
    tableTask(6, 'Ordnen Sie die Maßnahmen der richtigen Kontrollart zu.', ['Maßnahme', 'Kontrollart'], controls.map(([text, kind]) => [text, { o: kinds, a: kind }]),
      'Zutritt: physischer Zugang zu Räumen. Zugang: Anmeldung am System. Zugriff: Rechte auf bestimmte Daten.'),
    multiChoice('Welche zwei Daten sind personenbezogen im Sinne der DSGVO?', ['Die private E-Mail-Adresse einer Mitarbeiterin', 'Die durchschnittliche CPU-Last des Servers', 'Die IP-Adresse eines Kunden in Verbindung mit einem Zeitstempel', 'Die Seriennummer eines Switches im Lager', 'Die Anzahl der Drucker im Gebäude'], [0, 2],
      'Personenbezogen sind alle Angaben, die sich auf eine bestimmte oder bestimmbare Person beziehen, etwa E-Mail-Adresse oder IP-Adresse mit Zeitpunkt.', 4),
    { ...choice('Ein Notebook mit unverschlüsselten Kundendaten wurde gestohlen. Innerhalb welcher Frist muss der Verantwortliche die Datenpanne in der Regel der Aufsichtsbehörde melden?', ['Innerhalb von 72 Stunden', 'Innerhalb von 14 Tagen', 'Innerhalb eines Monats', 'Eine Meldung ist nie nötig'], 0, 'Art. 33 DSGVO: Meldung möglichst binnen 72 Stunden nach Bekanntwerden, sofern ein Risiko für die Betroffenen besteht.'), points: 3, keepOrder: true },
    linesTask(2, 'Nennen Sie zwei technische Maßnahmen, die das Risiko beim Verlust eines Notebooks senken.', 2,
      [1, 'Festplattenverschlüsselung (z. B. BitLocker)'], [1, 'Sperrung oder Fernlöschung über das Gerätemanagement, starke Anmeldung'])
  ]);
}

function ap1Backup(r, company) {
  const type = r.pick(['inkrementell', 'differenziell']);
  const days = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'];
  const crash = r.int(2, 4);
  const needed = days.map((day, index) => {
    if (index === 0) return 0;
    if (index >= crash) return 1;
    return type === 'inkrementell' ? 0 : index === crash - 1 ? 0 : 1;
  });
  const disks = r.int(4, 8), size = r.pick([2, 4, 6, 8, 12]);
  const raid = [['RAID 0', disks * size], ['RAID 1 (zwei Platten)', size], ['RAID 5', (disks - 1) * size], ['RAID 6', (disks - 2) * size]];
  const data = r.step(200, 1200, 50), speed = r.pick([80, 120, 150, 250]);
  const duration = roundTo(data * 1000 / speed / 60, 1);
  return hs('Datensicherung planen', `${ap1Situation(company)} Der Kunde sichert seinen Dateiserver jeden Montag vollständig, an den übrigen Werktagen ${type}. Die Sicherung läuft jeweils abends.`, [
    tableTask(6, `Am ${days[crash]} vor der abendlichen Sicherung fällt der Server aus. Kennzeichnen Sie, welche Sicherungen der Woche für die Wiederherstellung benötigt werden.`, ['Sicherung vom', 'Art', 'benötigt?'],
      days.slice(0, crash).map((day, index) => [day, index === 0 ? 'Vollsicherung' : type, yesNo(needed[index])]),
      type === 'inkrementell' ? 'Bei inkrementeller Sicherung braucht man die Vollsicherung und alle folgenden Inkremente bis zum Ausfall.' : 'Bei differenzieller Sicherung braucht man die Vollsicherung und nur die letzte differenzielle Sicherung.'),
    tableTask(8, `Ein NAS hat ${disks} Festplatten zu je ${size} TB. Berechnen Sie die Nutzkapazität je RAID-Level.`, ['RAID-Level', 'Nutzkapazität'], raid.map(([name, value]) => [name, { a: value, unit: 'TB', tol: 0 }]),
      `RAID 0: n · C = ${disks * size} TB. RAID 1: C = ${size} TB. RAID 5: (n − 1) · C = ${(disks - 1) * size} TB. RAID 6: (n − 2) · C = ${(disks - 2) * size} TB.`),
    calcTask(5, `Es müssen ${de(data)} GB gesichert werden. Das Sicherungsziel schreibt ${speed} MB/s. Berechnen Sie die Dauer der Vollsicherung in Minuten.`, [{ label: 'Dauer', a: duration, unit: 'min', tol: 0.2 }],
      `${de(data)} GB = ${de(data * 1000)} MB. ÷ ${speed} MB/s = ${de(data * 1000 / speed, 1)} s ≈ ${de(duration, 1)} min.`),
    pool(
      { ...choice('Was beschreibt der Recovery Point Objective (RPO)?', ['Den maximal tolerierbaren Datenverlust, gemessen als Zeitraum seit der letzten Sicherung', 'Die Zeit bis zur Wiederherstellung des Betriebs', 'Die Anzahl der Sicherungsmedien', 'Den Speicherort der Sicherung'], 0, 'RPO: wie viel Datenverlust (Zeitraum) ist hinnehmbar. RTO: wie lange darf die Wiederherstellung dauern.'), points: 3 },
      { ...choice('Was beschreibt der Recovery Time Objective (RTO)?', ['Den maximal tolerierbaren Datenverlust', 'Die maximal tolerierbare Zeit bis zur Wiederherstellung des Betriebs', 'Die Aufbewahrungsdauer der Sicherung', 'Die Zeit zwischen zwei Vollsicherungen'], 1, 'RTO: wie lange darf die Wiederherstellung höchstens dauern. RPO: wie viel Datenverlust ist hinnehmbar.'), points: 3 }
    ),
    linesTask(3, 'Erläutern Sie die 3-2-1-Regel.', 3, [1, 'Drei Kopien der Daten'], [1, 'Auf zwei unterschiedlichen Medien'], [1, 'Eine Kopie außer Haus oder offline'])
  ]);
}

function ap1Logik(r, company) {
  const limit = r.pick([200, 250, 300, 500]);
  const percent = r.pick([5, 10, 15]);
  const amounts = Array.from({ length: 4 }, () => r.step(80, limit * 2, 10));
  if (!amounts.some(a => a > limit)) amounts[r.int(0, 3)] = limit + 50;
  if (!amounts.some(a => a <= limit)) amounts[r.int(0, 3)] = limit - 30;
  let total = 0;
  const rows = amounts.map((amount, i) => {
    const rebate = amount > limit ? roundTo(amount * percent / 100, 2) : 0;
    total = roundTo(total + amount - rebate, 2);
    return [String(i + 1), de(amount, 2), { a: rebate, tol: 0.01 }, { a: total, tol: 0.01 }];
  });
  const code = `summe ← 0\nFÜR i ← 1 BIS 4\n  betrag ← bestellung[i]\n  WENN betrag > ${limit} DANN\n    rabatt ← betrag * ${percent} / 100\n  SONST\n    rabatt ← 0\n  ENDE WENN\n  summe ← summe + betrag - rabatt\nENDE FÜR\nAUSGABE summe`;
  return hs('Programmlogik prüfen', `${ap1Situation(company)} Ein Skript berechnet die Summe der Bestellungen eines Tages. Bestellungen über ${limit} € erhalten ${percent} % Rabatt. Das Struktogramm liegt als Pseudocode in Anlage 1 vor. Die Beträge des Tages: ${amounts.map(a => euro(a)).join(', ')}.`, [
    tableTask(10, 'Führen Sie einen Schreibtischtest durch. Tragen Sie nach jedem Schleifendurchlauf rabatt und summe ein.', ['i', 'betrag', 'rabatt', 'summe'], rows,
      `Rabatt nur bei betrag > ${limit}. Ausgabe am Ende: ${euro(total)}.`),
    { ...choice(`Wie ändert sich das Ergebnis, wenn eine Bestellung genau ${limit} € beträgt?`, ['Sie erhält keinen Rabatt, weil die Bedingung „größer als“ lautet.', `Sie erhält ${percent} % Rabatt.`, 'Das Programm bricht ab.', 'Die Schleife wird übersprungen.'], 0, `Die Bedingung betrag > ${limit} ist bei genau ${limit} nicht erfüllt.`), points: 3 },
    orderTask('Bringen Sie die Schritte zum Testen des Skripts in eine sinnvolle Reihenfolge.', ['Testfälle mit erwarteten Ergebnissen festlegen', 'Skript mit den Testdaten ausführen', 'Ist- und Sollergebnis vergleichen', 'Abweichungen dokumentieren und beheben', 'Test wiederholen'], [1, 2, 3, 4, 5],
      'Erst Testfälle mit Sollwerten festlegen, dann ausführen, vergleichen, Fehler beheben und erneut testen.', 4),
    tableTask(4, 'Ordnen Sie die Kontrollstrukturen zu.', ['Pseudocode', 'Kontrollstruktur'], [
      ['WENN … DANN … SONST', { o: ['Verzweigung', 'Zählschleife', 'Sequenz'], a: 0 }],
      ['FÜR i ← 1 BIS 4', { o: ['Verzweigung', 'Zählschleife', 'Sequenz'], a: 1 }]
    ], 'WENN-DANN-SONST ist eine (zweiseitige) Verzweigung, FÜR ist eine Zählschleife.'),
    linesTask(4, 'Nennen Sie zwei Testfälle mit Grenzwerten für die Rabattregel und das erwartete Ergebnis.', 2,
      [2, `Betrag genau ${limit} € → kein Rabatt.`], [2, `Betrag ${limit + 0.01} € oder knapp darüber → ${percent} % Rabatt.`])
  ], [{ title: 'Pseudocode', body: listing(code) }]);
}

function ap1Uebergabe(r, company) {
  const devices = r.int(8, 24), setup = r.pick([20, 25, 30, 35]), check = r.pick([10, 15, 20]), parallel = r.pick([2, 3, 4]);
  const runs = Math.ceil(devices / parallel);
  const setupTotal = runs * setup, checkTotal = devices * check, total = setupTotal + checkTotal;
  const watts = r.step(15, 45, 1), idle = r.step(1, 4, 0.5), hoursOn = r.pick([8, 9, 10]), days = r.pick([220, 230, 240]), price = r.step(0.28, 0.4, 0.01);
  const kwhOn = roundTo(devices * watts * hoursOn * days / 1000, 2);
  const kwhIdle = roundTo(devices * idle * (24 - hoursOn) * days / 1000, 2);
  const cost = roundTo((kwhOn + kwhIdle) * price, 2);
  return hs('Einrichtung, Übergabe und Betrieb', `${ap1Situation(company)} ${devices} Arbeitsplätze werden eingerichtet. Die automatische Installation dauert ${setup} Minuten und läuft für ${parallel} Geräte gleichzeitig. Danach prüfen Sie jedes Gerät ${check} Minuten von Hand.`, [
    calcTask(6, 'Berechnen Sie die Dauer der Installation, der Prüfung und die Gesamtdauer in Minuten.', [{ label: 'Installation', a: setupTotal, unit: 'min' }, { label: 'Prüfung', a: checkTotal, unit: 'min' }, { label: 'Gesamt', a: total, unit: 'min' }],
      `${devices} Geräte ÷ ${parallel} = ${runs} Durchläufe (aufgerundet) · ${setup} min = ${setupTotal} min. ${devices} · ${check} min = ${checkTotal} min. Gesamt ${total} min = ${Math.floor(total / 60)} h ${total % 60} min.`),
    calcTask(6, `Ein Arbeitsplatz nimmt im Betrieb ${watts} W und im Standby ${de(idle)} W auf. Er ist an ${days} Tagen ${hoursOn} Stunden in Betrieb und die übrigen Stunden dieser Tage im Standby (an den anderen Tagen ganz ausgeschaltet). Berechnen Sie den Jahresenergiebedarf aller Arbeitsplätze und die Kosten bei ${de(price, 2)} €/kWh.`, [{ label: 'Betrieb', a: kwhOn, unit: 'kWh', tol: 0.5 }, { label: 'Standby', a: kwhIdle, unit: 'kWh', tol: 0.5 }, { label: 'Kosten', a: cost, unit: '€', tol: 0.5 }],
      `Betrieb: ${devices} · ${watts} W · ${hoursOn} h · ${days} = ${de(kwhOn)} kWh. Standby: ${devices} · ${de(idle)} W · ${24 - hoursOn} h · ${days} = ${de(kwhIdle)} kWh. Kosten ${de(roundTo(kwhOn + kwhIdle, 2))} kWh · ${de(price, 2)} €/kWh = ${euro(cost)}.`),
    orderTask('Bringen Sie die Schritte der Inbetriebnahme in die richtige Reihenfolge.', ['Abnahme mit dem Kunden und Übergabeprotokoll', 'Geräte auspacken und auf Transportschäden prüfen', 'Betriebssystem und Software automatisch installieren', 'Funktionsprüfung je Gerät durchführen', 'Rechnung an den Kunden stellen'], [4, 1, 2, 3, 5],
      'Wareneingang prüfen, installieren, testen, vom Kunden abnehmen lassen und erst danach abrechnen.', 4),
    linesTask(5, 'Nennen Sie vier Angaben, die in das Übergabeprotokoll gehören.', 4,
      [2, 'Gerätebezeichnung und Seriennummern'], [1, 'Datum, Ort, beteiligte Personen'], [1, 'Ergebnisse der Funktionsprüfung'], [1, 'Offene Punkte und Unterschriften']),
    pool(
      { ...choice('Welche Aussage zur Bildschirmarbeit nach der Arbeitsstättenverordnung trifft zu?', ['Der Bildschirm muss frei von störenden Reflexionen und Blendungen aufgestellt werden.', 'Der Bildschirm muss mit Blick zum Fenster stehen.', 'Bildschirmarbeitsplätze brauchen kein Tageslicht.', 'Die Tastatur muss fest mit dem Bildschirm verbunden sein.'], 0, 'ArbStättV Anhang 6: Bildschirme blend- und reflexionsfrei aufstellen, möglichst mit Blickrichtung parallel zum Fenster.'), points: 4 },
      { ...choice('Was gehört zur Einweisung eines Anwenders in einen neuen Arbeitsplatz?', ['Anmeldung, Datenablage und der Weg zum Support', 'Die Quelltexte des Betriebssystems', 'Die Konfiguration des Core-Switches', 'Die Kalkulation des Angebots'], 0, 'Die Einweisung richtet sich nach dem, was der Anwender täglich braucht: Anmeldung, Ablage, Drucken, Support.'), points: 4 }
    )
  ]);
}

const ap1FullMock = {
  id: 'ap1-pruefungssatz', stage: 'AP1', minutes: 90,
  title: 'AP1 – Prüfungssatz mit 100 Punkten',
  summary: 'Einrichten eines IT-gestützten Arbeitsplatzes: vier Aufgaben zu je 25 Punkten. Bei jedem Durchgang andere Aufgaben und neue Werte.',
  instructions: 'Bearbeite alle vier Aufgaben. Gib Rechenweg und Einheiten an. Verwende einen nicht programmierbaren Taschenrechner.',
  source: ap1FormatSource,
  build: r => {
    const company = r.pick(ap1Companies);
    const intro = ap1Situation(company) + ' ';
    return [
      r.pick([ap1Angebote, ap1Leasing])(r, company),
      r.pick([ap1Netz, ap1Daten])(r, company),
      r.pick([ap1Sicherheit, ap1Backup])(r, company),
      r.pick([ap1Logik, ap1Uebergabe])(r, company)
    ].map((item, index) => index ? { ...item, scenario: item.scenario.replace(intro, '') } : item);
  }
};
