// IT-Systemelektroniker/in, AP2 written areas in the style of the real paper: one company situation,
// Anlagen to look things up, fill-in tables, calculations with unit, drawings to complete and short answer lines.
// Every attempt gets new values (build(r)), the answers are calculated from them, and several tasks come from pools.
const okSelect = a => ({ o: ['i. O.', 'n. i. O.'], a });
const yesNo = a => ({ o: ['ja', 'nein'], a });
const itseCustomers = [
  ['die Steuerkanzlei Weber & Partner', 'die Kanzlei', 28],
  ['die Arztpraxis Dr. Yilmaz', 'die Praxis', 14],
  ['das Ingenieurbüro Brandt', 'das Ingenieurbüro', 22],
  ['die Fahrschule Kaiser', 'die Fahrschule', 9],
  ['das Autohaus Möller', 'das Autohaus', 35]
];
const capital = text => text[0].toUpperCase() + text.slice(1);
const itseSituationFor = ([name, , staff]) => `Sie sind Mitarbeiter/in der NetzWerk Systemtechnik GmbH. Ihr Kunde, ${name} (${staff} Beschäftigte), zieht in neue Räume. Sie richten dort einen kleinen Serverraum ein, schließen die IT an die Stromversorgung an und betreuen die Arbeitsplätze.`;

// Values of Anlage 1 (Belastbarkeit), kept as numbers so the solution can be looked up the same way.
const izTable = {
  '1,5': { 'B2-2': 16.5, 'B2-3': 15, 'C-2': 19.5, 'C-3': 17.5 },
  '2,5': { 'B2-2': 23, 'B2-3': 20, 'C-2': 27, 'C-3': 24 },
  '4': { 'B2-2': 30, 'B2-3': 27, 'C-2': 36, 'C-3': 32 },
  '6': { 'B2-2': 38, 'B2-3': 34, 'C-2': 46, 'C-3': 41 }
};
const groupFactor = { 1: 1, 2: 0.8, 3: 0.7, 4: 0.65 };
const tempFactor = { 25: 1.06, 30: 1, 35: 0.94, 40: 0.87 };
const lsSizes = [6, 10, 13, 16, 20, 25, 32];

const itseStromAnlagen = {
  belastbarkeit: { title: 'Strombelastbarkeit Iz in A, Kupfer, PVC-Isolierung, 30 °C (Auszug, vereinfacht nach DIN VDE 0298-4)', body:
    sheet(['Querschnitt', 'B2, 2 belastete Adern', 'B2, 3 belastete Adern', 'C, 2 belastete Adern', 'C, 3 belastete Adern'],
      ['1,5', '2,5', '4', '6'].map(size => [size, izTable[size]]).map(([size, v]) => [size + ' mm²', de(v['B2-2']), de(v['B2-3']), de(v['C-2']), de(v['C-3'])])) +
    '<p><strong>Umrechnungsfaktoren Häufung</strong> (gebündelt): 1 Stromkreis 1,00 · 2 Stromkreise 0,80 · 3 Stromkreise 0,70 · 4 Stromkreise 0,65</p>' +
    '<p><strong>Umrechnungsfaktoren Umgebungstemperatur</strong>: 25 °C 1,06 · 30 °C 1,00 · 35 °C 0,94 · 40 °C 0,87</p>' +
    '<p><strong>Leitungsschutzschalter</strong>, Bemessungsströme In: 6 A · 10 A · 13 A · 16 A · 20 A · 25 A · 32 A</p>' +
    '<p><strong>Formeln</strong>: Iz′ = Iz · f₁ · f₂ · Bedingung Ib ≤ In ≤ Iz′ · ΔU = 2 · l · I · cos φ ÷ (κ · A), κ(Cu) = 56 m/(Ω·mm²), cos φ = 1</p>' },
  pruefung: { title: 'Grenzwerte für die Erstprüfung (Auszug, DIN VDE 0100-600)', body:
    sheet(['Prüfung', 'Grenzwert'], [['Isolationswiderstand bei 500 V DC', 'mindestens 1 MΩ'], ['Fehlerschleifenimpedanz', 'Zs ≤ U₀ ÷ Ia; Charakteristik B: Ia = 5 · In; U₀ = 230 V'], ['RCD: Auslösezeit bei IΔn', 'höchstens 300 ms'], ['RCD: Auslösestrom', '0,5 · IΔn bis 1,0 · IΔn']]) }
};

// IPv4 network for the tasks: random third octet, prefix /26 to /28 and block.
function randomSubnet(r) {
  const prefix = r.int(26, 28);
  const size = 2 ** (32 - prefix);
  const third = r.int(10, 60);
  const net = size * r.int(1, 256 / size - 2);
  const base = `192.168.${third}.`;
  return { prefix, size, base, net, cidr: `${base}${net}/${prefix}`, mask: `255.255.255.${256 - size}`, first: net + 1, last: net + size - 2, broadcast: net + size - 1, hosts: size - 2 };
}

const stromlaufplanSvg = `<svg viewBox="0 0 800 450" role="img" aria-label="Stromlaufplan des Stromkreises für den Serverschrank" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke="#17243a" stroke-width="2.5">
    <line x1="70" y1="60" x2="760" y2="60"/><line x1="70" y1="120" x2="760" y2="120"/><line x1="70" y1="180" x2="760" y2="180" stroke-dasharray="10 6"/>
    <rect x="170" y="35" width="120" height="110" rx="6" fill="#fff"/>
    <rect x="360" y="35" width="130" height="50" rx="6" fill="#fff"/>
    <line x1="560" y1="60" x2="560" y2="330"/><line x1="630" y1="120" x2="630" y2="330"/><line x1="700" y1="180" x2="700" y2="330" stroke-dasharray="10 6"/>
    <rect x="520" y="330" width="220" height="80" rx="8" fill="#fff"/>
  </g>
  <g font-family="system-ui, sans-serif" font-size="22" fill="#17243a">
    <text x="18" y="67">L1</text><text x="22" y="127">N</text><text x="14" y="187">PE</text>
    <text x="755" y="430" text-anchor="end" font-size="16">Serverschrank</text>
  </g>
</svg>`;


const itseStromSet = {
  id: 'itse-strom-satz', sperrfach: true,
  title: 'Anbindung von Geräten, Systemen und Betriebsmitteln an die Stromversorgung – Prüfungssatz',
  summary: 'Sperrfach: Leistung und Leitung bemessen, Stromlaufplan ergänzen, Erstprüfung auswerten, USV auswählen. Bei jedem Durchgang neue Werte.',
  build: r => {
    const customer = r.pick(itseCustomers);
    return [itseStromLeitung(r, customer), itseStromPlan(r), itseStromPruefung(r), itseStromUsv(r, customer)];
  }
};

function itseStromLeitung(r, customer) {
  const devices = [
    ['Server', r.int(1, 3), r.pick([350, 400, 450, 500])],
    ['Switch', r.int(1, 2), r.pick([90, 120, 150])],
    ['Firewall', 1, r.pick([40, 60, 80])],
    ['NAS', 1, r.pick([120, 150, 180, 220])]
  ];
  const total = devices.reduce((sum, [, count, watt]) => sum + count * watt, 0);
  const ib = roundTo(total / 230, 2);
  let size, lay, group, temp, iz, izr, ls;
  for (let tries = 0; tries < 40; tries++) {
    size = r.pick(['1,5', '2,5', '2,5', '4']);
    lay = r.pick(['B2', 'C']);
    group = r.int(1, 4);
    temp = r.pick([25, 30, 35, 40]);
    iz = izTable[size][lay + '-2'];
    izr = roundTo(iz * groupFactor[group] * tempFactor[temp], 2);
    ls = [...lsSizes].reverse().find(n => n >= ib && n <= izr);
    if (ls >= 10 && !(group === 1 && temp === 30)) break;
  }
  const area = Number(size.replace(',', '.'));
  let length, du, pct;
  for (let tries = 0; tries < 20; tries++) {
    length = r.int(12, 45);
    du = roundTo(2 * length * ls / (56 * area), 2);
    pct = roundTo(du / 230 * 100, 2);
    if (Math.abs(pct - 3) >= 0.15) break;
  }
  const limit = 3;
  const lsIndex = lsSizes.indexOf(ls);
  const from = Math.min(Math.max(0, lsIndex - 2), lsSizes.length - 4);
  const lsOptions = lsSizes.slice(from, from + 4);
  const layText = lay === 'C' ? 'direkt auf der Wand (Verlegeart C)' : 'als mehradrige Leitung im Elektroinstallationsrohr auf der Wand (Verlegeart B2)';
  return hs('Leistungsbedarf und Leitung bemessen', `${itseSituationFor(customer)} Für den Serverraum wird ein eigener Stromkreis geplant. Die Leitung NYM-J 3 × ${size} mm² ist ${length} m lang und liegt ${layText}. Sie ist ${group === 1 ? 'nicht mit anderen Stromkreisen gebündelt' : `mit ${group - 1} weiteren Stromkreis${group > 2 ? 'en' : ''} gebündelt (insgesamt ${group})`}, die Umgebungstemperatur beträgt ${temp} °C.`, [
    tableTask(8, 'Vervollständigen Sie die Leistungsaufstellung für den Serverschrank.', ['Gerät', 'Anzahl', 'Leistung je Gerät', 'Gesamtleistung'], [
      ...devices.map(([name, count, watt]) => [name, String(count), `${watt} W`, { a: count * watt, unit: 'W', tol: 0.5 }]),
      ['', '', 'Summe', { a: total, unit: 'W', tol: 0.5 }],
      ['', '', 'Betriebsstrom Ib bei 230 V', { a: ib, unit: 'A', tol: 0.06 }]
    ], `Gesamtleistung je Zeile = Anzahl × Leistung. Summe ${de(total)} W, Ib = ${de(total)} W ÷ 230 V ≈ ${de(ib, 2)} A.`),
    calcTask(6, 'Ermitteln Sie mit Anlage 1 die zulässige Strombelastbarkeit Iz′ der Leitung unter den gegebenen Bedingungen.', [{ label: 'Iz′', a: izr, unit: 'A', tol: 0.06 }],
      `Tabellenwert Verlegeart ${lay}, 2 belastete Adern, ${size} mm²: ${de(iz)} A. Iz′ = ${de(iz)} A · ${de(groupFactor[group], 2)} (Häufung, ${group} Stromkreis${group > 1 ? 'e' : ''}) · ${de(tempFactor[temp], 2)} (${temp} °C) ≈ ${de(izr, 2)} A.`),
    { ...choice('Welcher Leitungsschutzschalter ist der größte, der die Bedingung Ib ≤ In ≤ Iz′ erfüllt?', lsOptions.map(n => 'B' + n), lsOptions.indexOf(ls),
      `Ib ≈ ${de(ib, 2)} A, Iz′ ≈ ${de(izr, 2)} A. B${ls} liegt dazwischen${lsSizes[lsIndex + 1] ? `, B${lsSizes[lsIndex + 1]} wäre größer als Iz′` : ''}.`), points: 3 },
    calcTask(5, `Berechnen Sie den Spannungsfall ΔU und den prozentualen Spannungsfall Δu bei Belastung mit In = ${ls} A.`, [{ label: 'ΔU', a: du, unit: 'V', tol: 0.05 }, { label: 'Δu', a: pct, unit: '%', tol: 0.03 }],
      `ΔU = 2 · ${length} m · ${ls} A ÷ (56 m/(Ω·mm²) · ${size} mm²) ≈ ${de(du, 2)} V. Δu = ${de(du, 2)} V ÷ 230 V · 100 % ≈ ${de(pct, 2)} %.`),
    { ...choice(`Der Kunde fordert einen Spannungsfall von höchstens ${limit} %. Wie bewerten Sie Ihr Ergebnis?`, [`Zulässig, der Grenzwert von ${limit} % wird eingehalten`, `Unzulässig, der Grenzwert von ${limit} % wird überschritten`, 'Unzulässig, der Querschnitt muss verringert werden', 'Nicht bewertbar ohne die Leitungsfarbe'], pct <= limit ? 0 : 1,
      pct <= limit ? `${de(pct, 2)} % liegt unter der Vorgabe von ${limit} %.` : `${de(pct, 2)} % liegt über der Vorgabe von ${limit} %. Abhilfe wäre ein größerer Querschnitt oder eine kürzere Leitung.`), points: 3 }
  ], [itseStromAnlagen.belastbarkeit]);
}

function itseStromPlan(r) {
  const classes = [
    [['Server-Netzteil mit Kaltgerätestecker', 0], ['Monitor mit Schutzkontaktstecker', 0], ['USV mit Metallgehäuse und Kaltgeräteeingang', 0]],
    [['Notebook-Netzteil mit Symbol „doppeltes Quadrat“', 1], ['Steckernetzteil eines Routers, schutzisoliert', 1]],
    [['Access Point, versorgt über PoE', 2], ['Handscanner, versorgt über USB vom PC', 2]]
  ];
  const rest = classes.flat();
  const chosen = classes.map(group => r.pick(group));
  chosen.push(r.pick(rest.filter(item => !chosen.includes(item))));
  const parts = ['RCD 40 A / 30 mA, Typ A', 'LS-Schalter B16', 'Schutzkontaktsteckdose', 'Schmelzsicherung 35 A'];
  const colors = ['braun', 'blau', 'grün-gelb', 'rot'];
  return hs('Stromlaufplan und Schutzmaßnahmen', 'Der Stromkreis für den Serverschrank wird in der Unterverteilung des Serverraums aufgebaut. Das Netz ist ein TN-S-System.', [
    diagramTask(8, 'Ergänzen Sie den Stromlaufplan. Wählen Sie für die Stellen 1 bis 3 das passende Betriebsmittel und für 4 und 5 die Aderfarbe.', stromlaufplanSvg, [
      { x: 28.75, y: 20, o: parts, a: 0 },
      { x: 53.1, y: 13.3, o: parts, a: 1 },
      { x: 78, y: 82, o: parts, a: 2 },
      { x: 64, y: 55, o: colors, a: 0 },
      { x: 92, y: 55, o: colors, a: 2 }
    ], 'Der RCD erfasst L1 und N, danach folgt der Leitungsschutzschalter in L1, am Ende die Schutzkontaktsteckdose. Außenleiter braun (auch schwarz oder grau), Schutzleiter grün-gelb, Neutralleiter blau.', '16 / 9'),
    matchTask('Ordnen Sie die Betriebsmittel der Schutzklasse zu.', chosen.map(([text]) => text), ['Schutzklasse I', 'Schutzklasse II', 'Schutzklasse III'], chosen.map(([, cls]) => cls),
      'SK I: Schutzleiteranschluss. SK II: doppelte oder verstärkte Isolierung. SK III: Schutzkleinspannung (SELV/PELV), etwa über PoE oder USB.', 4),
    linesTask(6, 'Nennen Sie die fünf Sicherheitsregeln in der richtigen Reihenfolge.', 5,
      [2, '1. Freischalten'], [1, '2. Gegen Wiedereinschalten sichern'], [1, '3. Spannungsfreiheit allpolig feststellen'], [1, '4. Erden und kurzschließen'], [1, '5. Benachbarte, unter Spannung stehende Teile abdecken oder abschranken']),
    pool(
      multiChoice('Welche zwei Aussagen zum Fehlerstrom-Schutzschalter (RCD) Typ A treffen zu?', ['Er erfasst Wechselfehlerströme und pulsierende Gleichfehlerströme.', 'Er schützt die Leitung vor Überlast.', 'Für Steckdosenstromkreise bis 32 A wird ein Bemessungsdifferenzstrom von 30 mA gefordert.', 'Er ersetzt den Leitungsschutzschalter.', 'Er erfasst auch glatte Gleichfehlerströme.'], [0, 2],
        'Typ A erfasst Wechsel- und pulsierende Gleichfehlerströme, glatte Gleichfehlerströme erst Typ B. Überlastschutz übernimmt der Leitungsschutzschalter.', 4),
      multiChoice('Welche zwei Aussagen zum Leitungsschutzschalter B16 treffen zu?', ['Er schützt die Leitung bei Überlast und Kurzschluss.', 'Er löst bei Kurzschluss unverzögert ab dem 3- bis 5-fachen Bemessungsstrom aus.', 'Er schützt Personen bei einem Fehlerstrom von 30 mA.', 'Er erfasst glatte Gleichfehlerströme.', 'Er macht die Erstprüfung überflüssig.'], [0, 1],
        'Der LS-Schalter schützt die Leitung: thermisch bei Überlast, magnetisch bei Kurzschluss (Charakteristik B: 3 bis 5 · In). Personenschutz bei kleinen Fehlerströmen leistet der RCD.', 4)
    ),
    pool(
      { ...choice('In welchem System werden Neutralleiter und Schutzleiter im gesamten Netz getrennt geführt?', ['TN-C-System', 'TN-S-System', 'TN-C-S-System', 'IT-System'], 1,
        'Im TN-S-System sind N und PE ab der Stromquelle getrennt. Das vermeidet Ströme auf dem Schutzleiter und Störungen auf Datenleitungen.'), points: 3 },
      { ...choice('In welchem System sind die Körper der Anlage über einen eigenen Anlagenerder geerdet, unabhängig vom Betriebserder des Netzes?', ['TN-C-System', 'TN-S-System', 'TT-System', 'IT-System'], 2,
        'Im TT-System ist die Stromquelle direkt geerdet (erstes T) und die Körper über einen eigenen Anlagenerder (zweites T).'), points: 3 },
      { ...choice('Wofür steht der erste Buchstabe „T“ in der Bezeichnung „TN-S-System“?', ['Die Stromquelle ist direkt geerdet.', 'Die Körper sind über den Neutralleiter geerdet.', 'Neutralleiter und Schutzleiter sind getrennt.', 'Das Netz ist gegen Erde isoliert.'], 0,
        'Erster Buchstabe: Erdung der Stromquelle (T = direkt geerdet, I = isoliert). Zweiter Buchstabe: Erdung der Körper. S: getrennte N- und PE-Leiter.'), points: 3 }
    )
  ]);
}

function itseStromPruefung(r) {
  const inA = r.pick([16, 13, 10]);
  const ia = 5 * inA;
  const zs = roundTo(230 / ia, 2);
  const failing = r.sample([0, 1, 2, 3, 4], r.int(1, 2));
  const bad = index => failing.includes(index);
  const iso = bad(0) ? de(r.step(0.2, 0.9, 0.1), 1) : de(r.int(20, 500));
  const zsValue = index => roundTo(zs * (bad(index) ? r.step(1.05, 1.4, 0.01) : r.step(0.15, 0.8, 0.01)), 2);
  const z1 = zsValue(1), z2 = zsValue(2);
  const time = bad(3) ? r.int(320, 450) : r.int(15, 45);
  const current = bad(4) ? r.pick([r.int(8, 14), r.int(31, 36)]) : r.int(16, 29);
  const failText = [`der Isolationswiderstand von F1 liegt unter 1 MΩ`, `Zs von F1 liegt über ${de(zs, 2)} Ω`, `Zs von F2 liegt über ${de(zs, 2)} Ω`, `die Auslösezeit des RCD liegt über 300 ms`, `der RCD löst außerhalb von 15 bis 30 mA aus`];
  return hs('Erstprüfung der Anlage', `Nach der Installation führen Sie die Erstprüfung nach DIN VDE 0100-600 durch. Beide Stromkreise F1 (Serverschrank) und F2 (Steckdosen Büro) sind mit B${inA} abgesichert und hinter einem gemeinsamen RCD 30 mA angeschlossen.`, [
    orderTask('Bringen Sie die Prüfschritte der Erstprüfung in die richtige Reihenfolge.', ['Isolationswiderstand messen', 'Besichtigen', 'Prüfprotokoll erstellen und übergeben', 'Durchgängigkeit der Schutzleiter messen', 'Fehlerschleifenimpedanz und RCD prüfen'], [3, 1, 5, 2, 4],
      'Erst besichtigen, dann im spannungsfreien Zustand messen (Schutzleiter, Isolation), danach unter Spannung prüfen (Schleifenimpedanz, RCD) und zum Schluss dokumentieren.', 4),
    calcTask(5, `Berechnen Sie mit Anlage 1 den Abschaltstrom Ia und die höchstzulässige Fehlerschleifenimpedanz Zs für B${inA}.`, [{ label: 'Ia', a: ia, unit: 'A' }, { label: 'Zs,max', a: zs, unit: 'Ω', tol: 0.01 }],
      `Ia = 5 · ${inA} A = ${ia} A. Zs,max = 230 V ÷ ${ia} A ≈ ${de(zs, 2)} Ω.`),
    tableTask(10, 'Vervollständigen Sie das Prüfprotokoll: Tragen Sie die Grenzwerte ein und bewerten Sie jede Messung.', ['Stromkreis', 'Messung', 'Messwert', 'Grenzwert', 'Bewertung'], [
      ['F1', 'Isolationswiderstand', `${iso} MΩ`, { a: 1, unit: 'MΩ' }, okSelect(bad(0) ? 1 : 0)],
      ['F1', 'Fehlerschleifenimpedanz', `${de(z1, 2)} Ω`, { a: zs, unit: 'Ω', tol: 0.01 }, okSelect(bad(1) ? 1 : 0)],
      ['F2', 'Fehlerschleifenimpedanz', `${de(z2, 2)} Ω`, { a: zs, unit: 'Ω', tol: 0.01 }, okSelect(bad(2) ? 1 : 0)],
      ['RCD', 'Auslösezeit bei IΔn', `${time} ms`, { a: 300, unit: 'ms' }, okSelect(bad(3) ? 1 : 0)],
      ['RCD', 'Auslösestrom', `${current} mA`, '15 bis 30 mA', okSelect(bad(4) ? 1 : 0)]
    ], `Grenzwerte: 1 MΩ, ${de(zs, 2)} Ω, 300 ms, 15 bis 30 mA. Nicht in Ordnung: ${failing.sort().map(index => failText[index]).join('; ')}.`),
    linesTask(6, 'Nennen Sie zwei Maßnahmen, die Sie wegen der Mängel im Prüfprotokoll ergreifen.', 2,
      [3, 'Ursache suchen und beheben, etwa lose Klemmstelle, beschädigte Isolierung, zu lange Leitung oder defekten RCD tauschen.'],
      [3, 'Bis zur Behebung nicht in Betrieb nehmen oder freigeben, danach die Messung wiederholen und im Protokoll festhalten.'])
  ], [itseStromAnlagen.pruefung]);
}

function itseStromUsv(r, customer) {
  const load = r.step(900, 1800, 50);
  const reserve = r.pick([20, 25, 30]);
  const need = roundTo(load * (1 + reserve / 100), 2);
  const okPower = Math.ceil(need * r.pick([1.1, 1.25, 1.4]) / 100) * 100;
  const weakPower = Math.floor(need * r.pick([0.75, 0.9]) / 100) * 100;
  const cells = r.pick([4, 6, 8]), ah = r.pick([7, 9, 12]);
  const energy = cells * 12 * ah;
  const usable = roundTo(energy * 0.9, 2);
  const minutes = roundTo(usable / load * 60, 1);
  const models = r.shuffle([
    { ok: true, w: okPower, topo: 'Online (VFI)', bat: `${cells} × 12 V, ${ah} Ah`, eta: '90 %' },
    { w: weakPower, topo: 'Online (VFI)', bat: `${r.pick([4, 6])} × 12 V, 9 Ah`, eta: '90 %' },
    { w: okPower + 300, topo: 'Line-Interactive (VI)', bat: `${r.pick([4, 6])} × 12 V, 7 Ah`, eta: '92 %' }
  ]);
  const letters = ['A', 'B', 'C'];
  const right = models.findIndex(model => model.ok);
  const datasheet = { title: 'Datenblätter USV (Auszug)', body: sheet(['Merkmal', ...letters.map(l => 'USV ' + l)], [
    ['Scheinleistung', ...models.map(m => `${de(Math.round(m.w / 0.9 / 100) * 100)} VA`)],
    ['Wirkleistung', ...models.map(m => `${de(m.w)} W`)],
    ['Topologie', ...models.map(m => m.topo)],
    ['Batterien', ...models.map(m => m.bat)],
    ['Wirkungsgrad Wechselrichter', ...models.map(m => m.eta)]
  ]) };
  return hs('USV auswählen und übergeben', `Server, Switches und Firewall im Serverraum (zusammen ${de(load)} W) sollen über eine USV versorgt werden. Gefordert sind ${reserve} % Leistungsreserve und eine Online-USV (VFI).`, [
    calcTask(4, 'Berechnen Sie die erforderliche Wirkleistung der USV.', [{ label: 'P', a: need, unit: 'W', tol: 0.5 }], `${de(load)} W · ${de(1 + reserve / 100, 2)} = ${de(need)} W.`),
    { ...choice('Welche USV aus Anlage 1 wählen Sie?', ['USV A', 'USV B', 'USV C', 'Keine der drei'], right,
      `Gefordert: mindestens ${de(need)} W und VFI. ` + models.map((m, i) => `USV ${letters[i]}: ${m.ok ? 'erfüllt Leistung und Topologie' : m.w < need ? `nur ${de(m.w)} W` : 'keine Online-USV'}`).join('. ') + '.'), points: 4 },
    calcTask(6, `Berechnen Sie für die gewählte USV die nutzbare Batterieenergie (Wirkungsgrad laut Datenblatt) und die theoretische Überbrückungszeit bei ${de(load)} W.`, [{ label: 'E nutzbar', a: usable, unit: 'Wh', tol: 0.5 }, { label: 't', a: minutes, unit: 'min', tol: 0.2 }],
      `E = ${cells} · 12 V · ${ah} Ah = ${de(energy)} Wh, nutzbar ${de(energy)} Wh · 0,9 = ${de(usable, 1)} Wh. t = ${de(usable, 1)} Wh ÷ ${de(load)} W · 60 ≈ ${de(minutes, 1)} min.`),
    matchTask('Ordnen Sie die Beschreibungen den USV-Klassen zu.', ['Die Last wird ständig über Gleichrichter und Wechselrichter versorgt.', 'Spannungsschwankungen werden über einen Regeltransformator ausgeglichen.', 'Erst bei Netzausfall wird auf Batteriebetrieb umgeschaltet.'], ['VFI (Online, Doppelwandler)', 'VI (Line-Interactive)', 'VFD (Offline)'], [0, 1, 2],
      'VFI versorgt dauerhaft über den Wechselrichter, VI regelt Spannung nach, VFD schaltet nur bei Ausfall um.', 4),
    linesTask(7, 'Nennen Sie drei Angaben, die im Übergabeprotokoll stehen müssen, und einen Hinweis für den Kunden zum Betrieb der USV.', 4,
      [2, 'Angabe: Anlage, Standort, Gerätetyp und Seriennummer'], [2, 'Angabe: durchgeführte Prüfungen mit Messwerten und Ergebnis'], [1, 'Angabe: Datum, Prüfer/in und Unterschriften'], [2, 'Hinweis: Batterien regelmäßig testen und nach Herstellerangabe tauschen, Lüftung freihalten'])
  ], [datasheet]);
}

const netzSvg = `<svg viewBox="0 0 800 400" role="img" aria-label="Netzwerkplan der Kanzlei" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke="#17243a" stroke-width="2.5">
    <ellipse cx="90" cy="200" rx="70" ry="45" fill="#fff"/>
    <line x1="160" y1="200" x2="230" y2="200"/>
    <rect x="230" y="170" width="120" height="60" rx="6" fill="#fff"/>
    <line x1="350" y1="200" x2="420" y2="200"/>
    <rect x="420" y="170" width="120" height="60" rx="6" fill="#fff"/>
    <line x1="480" y1="170" x2="480" y2="95"/><rect x="420" y="35" width="120" height="60" rx="6" fill="#fff"/>
    <path d="M560 50 q15 15 0 30 M575 40 q25 25 0 50" />
    <line x1="540" y1="200" x2="610" y2="200"/><rect x="610" y="170" width="120" height="60" rx="6" fill="#fff"/>
    <line x1="670" y1="230" x2="670" y2="290"/><rect x="610" y="290" width="120" height="60" rx="6"/>
    <line x1="480" y1="230" x2="480" y2="290"/><rect x="420" y="290" width="120" height="60" rx="6"/>
  </g>
  <g font-family="system-ui, sans-serif" font-size="17" fill="#17243a" text-anchor="middle">
    <text x="90" y="206">Internet</text><text x="670" y="325">Datendosen</text><text x="480" y="325">Server</text>
  </g>
</svg>`;


const itseServiceSet = {
  id: 'itse-service-satz',
  title: 'Installation von und Service an IT-Geräten, -Systemen und -Infrastrukturen – Prüfungssatz',
  summary: 'Angebot kalkulieren, Netzwerk planen, Störung eingrenzen, Speicher auswählen und Daten schützen. Bei jedem Durchgang neue Werte.',
  build: r => {
    const customer = r.pick(itseCustomers);
    const net = randomSubnet(r);
    return [itseServiceAngebot(r, customer), itseServiceNetz(r, net), itseServiceStoerung(r, net, customer), itseServiceSpeicher(r, customer)];
  }
};

function itseServiceAngebot(r, customer) {
  const tc = Math.min(20, r.int(Math.max(4, customer[2] - 10), customer[2]));
  const mon = tc * r.pick([1, 2]);
  const items = [
    ['Thin Client', tc, r.pick([249, 269, 289, 319, 339])],
    ['Monitor 24 Zoll', mon, r.pick([129, 139, 149, 169])],
    ['Switch 24 Port PoE+', 1, r.pick([380, 420, 460, 510])],
    ['Installation (Stunden)', r.int(8, 24), r.pick([68, 72, 78, 85])]
  ].map(([name, qty, price]) => [name, qty, price, roundTo(qty * price, 2)]);
  const disc = r.pick([3, 5, 8]);
  const sum = roundTo(items.reduce((total, item) => total + item[3], 0), 2);
  const base = roundTo(items[0][3] + items[1][3] + items[2][3], 2);
  const rebate = roundTo(base * disc / 100, 2);
  const net = roundTo(sum - rebate, 2);
  const vat = roundTo(net * 0.19, 2);
  const gross = roundTo(net + vat, 2);
  const money = a => ({ a, unit: '€', tol: 0.011 });
  const pcW = r.step(55, 90, 5), tcW = r.pick([8, 10, 12, 15]), hours = r.step(1600, 2200, 100), price = r.step(0.28, 0.4, 0.01);
  const kwh = roundTo((pcW - tcW) * tc * hours / 1000, 2);
  const cost = roundTo(kwh * price, 2);
  const months = r.int(7, 22);
  return hs('Angebot erstellen', `${itseSituationFor(customer)} ${capital(customer[1])} möchte ${tc} PC-Arbeitsplätze durch Thin Clients ersetzen. Sie erstellen das Angebot.`, [
    tableTask(10, `Vervollständigen Sie die Angebotskalkulation. Der Rabatt von ${disc} % gilt nur für die Positionen 1 bis 3.`, ['Pos.', 'Artikel', 'Menge', 'Einzelpreis netto', 'Gesamtpreis netto'], [
      ...items.map(([name, qty, unit, total], i) => [String(i + 1), name, String(qty), euro(unit), money(total)]),
      ['', 'Summe', '', '', money(sum)],
      ['', `abzüglich ${disc} % Rabatt auf Pos. 1–3`, '', '', money(rebate)],
      ['', 'Nettobetrag', '', '', money(net)],
      ['', 'Umsatzsteuer 19 %', '', '', money(vat)],
      ['', 'Bruttobetrag', '', '', money(gross)]
    ], `Pos. 1–3 = ${euro(base)}, Rabatt ${euro(rebate)}. Netto ${euro(sum)} − ${euro(rebate)} = ${euro(net)}, USt ${euro(vat)}, brutto ${euro(gross)}.`),
    pool(
      { ...choice(`Ein Thin Client fällt beim Kunden nach ${months} Monaten aus. Welche Aussage zur gesetzlichen Gewährleistung trifft zu?`, ['Sie gilt nur, wenn der Hersteller eine Garantie gibt.', 'Der Verkäufer haftet für Mängel, die bei Übergabe vorlagen. Die Frist beträgt grundsätzlich zwei Jahre.', 'Sie endet immer nach sechs Monaten.', 'Sie verpflichtet den Kunden, das Gerät selbst zu reparieren.'], 1,
        'Die Gewährleistung ist gesetzlich (§§ 434 ff. BGB), richtet sich gegen den Verkäufer und beträgt bei neuen Sachen grundsätzlich zwei Jahre. Die Garantie ist ein freiwilliges Zusatzversprechen.'), points: 3 },
      { ...choice('Worin unterscheidet sich die Garantie von der gesetzlichen Gewährleistung?', ['Die Garantie ist ein freiwilliges Versprechen, meist des Herstellers. Die Gewährleistung gilt per Gesetz gegenüber dem Verkäufer.', 'Die Garantie gilt immer genau zwei Jahre.', 'Die Gewährleistung muss gesondert bezahlt werden.', 'Die Gewährleistung gilt nur für gebrauchte Geräte.'], 0,
        'Gewährleistung: gesetzlich, gegen den Verkäufer, grundsätzlich zwei Jahre. Garantie: freiwillig, Inhalt und Dauer legt der Garantiegeber fest.'), points: 3 },
      { ...choice('Der Kunde (ein Unternehmen) entdeckt bei der Lieferung einen offensichtlichen Transportschaden, meldet ihn aber erst nach sechs Wochen. Was gilt nach HGB?', ['Er muss offene Mängel unverzüglich rügen, sonst verliert er seine Mängelrechte.', 'Er hat zwei Jahre Zeit für die Rüge.', 'Eine Rüge ist zwischen Unternehmen nicht nötig.', 'Er kann nur noch vom Hersteller Ersatz verlangen.'], 0,
        'Beim beiderseitigen Handelskauf gilt die Untersuchungs- und Rügepflicht (§ 377 HGB): offene Mängel unverzüglich rügen.'), points: 3 }
    ),
    calcTask(6, `Ein PC nimmt im Betrieb ${pcW} W auf, ein Thin Client ${tcW} W. Berechnen Sie für ${tc} Geräte, ${de(hours)} Betriebsstunden im Jahr und ${de(price, 2)} €/kWh die jährliche Einsparung.`, [{ label: 'Energie', a: kwh, unit: 'kWh', tol: 0.5 }, { label: 'Kosten', a: cost, unit: '€', tol: 0.02 }],
      `(${pcW} W − ${tcW} W) · ${tc} · ${de(hours)} h = ${de(kwh * 1000)} Wh = ${de(kwh)} kWh. ${de(kwh)} kWh · ${de(price, 2)} €/kWh = ${euro(cost)}.`),
    linesTask(6, `Nennen Sie drei Fragen, die Sie dem Kunden stellen, bevor Sie das Angebot verbindlich abgeben.`, 3,
      [2, 'Etwa: Welche Anwendungen laufen auf den Arbeitsplätzen (Leistung, Terminalserver)?'], [2, 'Etwa: Welche Peripherie wird angeschlossen (Drucker, Kartenleser, Scanner)?'], [2, 'Etwa: Liefertermin, Montagezeiten oder Entsorgung der Altgeräte.'])
  ]);
}

function itseServiceNetz(r, net) {
  const phones = r.int(6, 16), aps = r.int(2, 6), cams = r.int(2, 8);
  const need = roundTo(phones * 6.5 + aps * 25.5 + cams * 12.95, 2);
  const budget = [190, 240, 370, 410, 740].find(b => b >= need + 20);
  const reserve = roundTo(budget - need, 2);
  const device = r.pick([['Access Point', 25.5, 1], ['Überwachungskamera', 12.95, 0], ['PTZ-Kamera mit Heizung', 51, 2]]);
  const nodes = ['Firewall / Router', 'PoE-Switch', 'Access Point', 'Patchfeld'];
  return hs('Netzwerk planen', `Für das Büronetz steht das Netz ${net.cidr} zur Verfügung. Ein PoE-Switch mit ${budget} W PoE-Budget versorgt ${phones} IP-Telefone (je 6,5 W), ${aps} Access Points (je 25,5 W) und ${cams} Kameras (je 12,95 W).`, [
    tableTask(9, `Vervollständigen Sie die Angaben zum Netz ${net.cidr}.`, ['Angabe', 'Wert'], [
      ['Subnetzmaske', { a: [net.mask] }],
      ['Netzadresse', net.base + net.net],
      ['Erste nutzbare Adresse', { a: [net.base + net.first] }],
      ['Letzte nutzbare Adresse', { a: [net.base + net.last] }],
      ['Broadcastadresse', { a: [net.base + net.broadcast] }],
      ['Anzahl nutzbarer Adressen', { a: net.hosts, tol: 0 }]
    ], `/${net.prefix} = ${net.mask}, ${net.size} Adressen je Netz. Nutzbar .${net.first} bis .${net.last}, Broadcast .${net.broadcast}, ${net.hosts} Hosts.`),
    calcTask(6, 'Berechnen Sie die benötigte PoE-Leistung und die verbleibende Reserve.', [{ label: 'Bedarf', a: need, unit: 'W', tol: 0.05 }, { label: 'Reserve', a: reserve, unit: 'W', tol: 0.05 }],
      `${phones} · 6,5 W + ${aps} · 25,5 W + ${cams} · 12,95 W = ${de(phones * 6.5, 2)} W + ${de(aps * 25.5, 2)} W + ${de(cams * 12.95, 2)} W = ${de(need, 2)} W. Reserve ${budget} W − ${de(need, 2)} W = ${de(reserve, 2)} W.`),
    { ...choice(`Ein Gerät vom Typ „${device[0]}“ benötigt ${de(device[1])} W am Gerät. Welcher PoE-Standard ist mindestens erforderlich?`, ['IEEE 802.3af (PoE)', 'IEEE 802.3at (PoE+)', 'IEEE 802.3bt (PoE++)', 'IEEE 802.11ax'], device[2],
      '802.3af liefert am Gerät höchstens 12,95 W, 802.3at (PoE+) bis 25,5 W, 802.3bt Typ 3 bis 51 W und Typ 4 bis 71,3 W. 802.11ax ist ein WLAN-Standard.'), points: 3, keepOrder: true },
    diagramTask(7, 'Ergänzen Sie im Netzwerkplan die Komponenten an den Stellen 1 bis 4.', netzSvg, [
      { x: 36.25, y: 50, o: nodes, a: 0 },
      { x: 60, y: 50, o: nodes, a: 1 },
      { x: 60, y: 16, o: nodes, a: 2 },
      { x: 83.75, y: 50, o: nodes, a: 3 }
    ], 'Internet → Firewall/Router → PoE-Switch. Vom Switch gehen Access Point und Server ab, über das Patchfeld werden die Datendosen angeschlossen.', '2 / 1')
  ]);
}

function itseServiceStoerung(r, net, customer) {
  let hostNumber = net.first + r.int(4, net.hosts - 3);
  if (hostNumber % 4 === 0) hostNumber++;
  if (hostNumber % 4 === 3) hostNumber--;
  const host = net.base + hostNumber;
  const server = net.base + (net.first + 1);
  const gateway = net.base + net.first;
  const causes = ['Die Subnetzmaske ist falsch.', 'Das Standardgateway liegt nicht im eigenen Netz.', 'Der eingetragene DNS-Server antwortet nicht.', 'Das Netzwerkkabel ist defekt.'];
  const variant = r.pick(['gateway', 'mask', 'dns']);
  const ipconfig = {
    gateway: { mask: net.mask, gw: net.base + 1, dns: gateway, pings: [`ping ${server} (Server)  -> Antwort, 1 ms`, 'ping 8.8.8.8                 -> Zielhost nicht erreichbar'], answer: 1,
      why: `Der PC liegt im Netz ${net.cidr}. Das Gateway ${net.base}1 liegt außerhalb, richtig wäre die Adresse des Routers im eigenen Netz, hier ${gateway}. Der Server im eigenen Netz ist erreichbar.`, fix: `Standardgateway auf ${gateway} geändert` },
    mask: { mask: '255.255.255.252', gw: gateway, dns: gateway, pings: [`ping ${server} (Server)  -> Zielhost nicht erreichbar`, 'ping 8.8.8.8                 -> Zielhost nicht erreichbar'], answer: 0,
      why: `Mit 255.255.255.252 umfasst das Netz des PCs nur vier Adressen. Server und Gateway liegen aus Sicht des PCs in einem fremden Netz. Richtig ist ${net.mask} (/${net.prefix}).`, fix: `Subnetzmaske auf ${net.mask} korrigiert` },
    dns: { mask: net.mask, gw: gateway, dns: `192.168.${r.int(100, 200)}.53`, pings: [`ping ${server} (Server)  -> Antwort, 1 ms`, 'ping 8.8.8.8                 -> Antwort, 14 ms', 'ping www.ihk.de             -> Host nicht gefunden'], answer: 2,
      why: 'IP-Verbindungen ins Internet funktionieren (ping 8.8.8.8), nur die Namensauflösung schlägt fehl. Der eingetragene DNS-Server antwortet nicht.', fix: `DNS-Server auf ${gateway} (Router) bzw. den internen DNS-Server korrigiert` }
  }[variant];
  const osiRows = [
    ['Die Link-LED am Switchport leuchtet nicht.', 0], ['Ein Patchkabel ist am Stecker abgerissen.', 0],
    ['Ein Port ist dem falschen VLAN zugeordnet.', 1], ['Port-Security sperrt den Port wegen einer unbekannten MAC-Adresse.', 1],
    ['Zwei Geräte haben dieselbe IP-Adresse.', 2], ['Dem Router fehlt die Route ins Zielnetz.', 2],
    ['Die Firewall blockiert TCP-Port 443.', 3],
    ['Der Webserver meldet „Fehler 500“.', 4], ['Der Mailclient meldet ein falsches Passwort.', 4]
  ];
  const osiPick = r.sample(osiRows, 4);
  const layers = ['1', '2', '3', '4', '7'];
  return hs('Störung beheben', `Ein neu eingerichteter PC beim Kunden erreicht keine Internetseiten. Die Mitarbeiterin hat die Adresse von Hand eingetragen. Die Ausgabe sehen Sie in Anlage 1.`, [
    { ...choice('Welche Ursache erklärt die Störung?', causes, ipconfig.answer, ipconfig.why), points: 4 },
    orderTask('Bringen Sie die Schritte einer systematischen Fehlersuche in die richtige Reihenfolge.', ['Ursache beheben', 'Fehlerbild erfragen und nachvollziehen', 'Im Ticket dokumentieren', 'Vermutete Ursache eingrenzen und prüfen', 'Lösung mit der Anwenderin testen'], [3, 1, 5, 2, 4],
      'Fehlerbild aufnehmen, Ursache eingrenzen, beheben, gemeinsam testen, dokumentieren.', 5),
    tableTask(8, 'Ordnen Sie die Fehlerbilder der OSI-Schicht zu, auf der die Ursache liegt.', ['Fehlerbild', 'OSI-Schicht'],
      osiPick.map(([text, layer]) => [text, { o: layers, a: layer }]),
      osiPick.map(([text, layer]) => `${text.replace(/\.$/, '')}: Schicht ${layers[layer]}`).join('. ') + '.'),
    linesTask(8, 'Formulieren Sie für die Geschäftsleitung eine kurze Rückmeldung in drei Sätzen: Ursache, Lösung und wie Sie solche Fehler künftig vermeiden.', 3,
      [3, 'Ursache verständlich und ohne Fachjargon erklärt.'], [3, `Lösung beschrieben: ${ipconfig.fix} und getestet.`], [2, 'Vorbeugung, etwa Adressvergabe per DHCP statt von Hand.'])
  ], [{ title: 'Ausgabe von ipconfig und ping am PC', body: listing(`IPv4-Adresse  . . . . . . . . : ${host}\nSubnetzmaske  . . . . . . . . : ${ipconfig.mask}\nStandardgateway . . . . . . . : ${ipconfig.gw}\nDNS-Server  . . . . . . . . . : ${ipconfig.dns}\n\n${ipconfig.pings.join('\n')}`) }]);
}

function itseServiceSpeicher(r, customer) {
  const need = r.pick([6, 8, 12]);
  const sizes = [2, 4, 6, 8, 10, 12, 16];
  const okSize = sizes.find(s => s >= need);
  const smallSize = [...sizes].reverse().find(s => s < need);
  const raid10Size = sizes.find(s => 2 * s >= need);
  const offers = r.shuffle([
    { ok: true, disks: `2 × ${okSize} TB`, raid: 'RAID 1', cap: okSize, ports: 2, lan: '2 × 1 GbE', price: r.int(65, 85) * 10 - 1 },
    { disks: `2 × ${smallSize} TB`, raid: 'RAID 1', cap: smallSize, ports: 2, lan: '2 × 1 GbE', price: r.int(35, 50) * 10 - 1 },
    { disks: `4 × ${raid10Size} TB`, raid: 'RAID 10', cap: 2 * raid10Size, ports: 1, lan: '1 × 2,5 GbE', price: r.int(60, 80) * 10 - 1 }
  ]);
  const names = ['NAS A', 'NAS B', 'NAS C'];
  const best = offers.findIndex(o => o.ok);
  const disks = r.int(3, 6), diskSize = r.pick([4, 6, 8, 10, 12]);
  return hs('Speicher und Datensicherheit', `${capital(customer[1])} braucht ein NAS für die Datensicherung: mindestens ${need} TB nutzbar bei gespiegelter Speicherung und zwei Netzwerkanschlüsse für Link Aggregation. Die Angebote stehen in Anlage 1.`, [
    tableTask(8, 'Prüfen Sie die NAS-Angebote gegen die Anforderungen und geben Sie Ihre Empfehlung an.', ['Anforderung', ...names], [
      [`Mindestens ${need} TB nutzbar, gespiegelt`, ...offers.map(o => yesNo(o.cap >= need ? 0 : 1))],
      ['Zwei Netzwerkanschlüsse', ...offers.map(o => yesNo(o.ports >= 2 ? 0 : 1))],
      ['Empfehlung', { o: names, a: best }, '', '']
    ], offers.map((o, i) => `${names[i].slice(4)}: ${o.disks} als ${o.raid} = ${o.cap} TB, ${o.ports === 1 ? 'nur ein Port' : 'zwei Ports'}`).join('. ') + `. Nur ${names[best]} erfüllt alles.`),
    calcTask(5, `Ein anderes NAS arbeitet mit RAID 5 aus ${disks} Festplatten zu je ${diskSize} TB. Berechnen Sie die Nutzkapazität.`, [{ label: 'Nutzkapazität', a: (disks - 1) * diskSize, unit: 'TB' }],
      `RAID 5: (n − 1) · Kapazität = ${disks - 1} · ${diskSize} TB = ${(disks - 1) * diskSize} TB.`),
    pool(
      multiChoice('Alte Festplatten mit Kundendaten werden entsorgt. Welche zwei Verfahren sind geeignet?', ['Formatieren', 'Physische Vernichtung nach DIN 66399 mit Nachweis', 'Dateien in den Papierkorb verschieben', 'Mehrfaches Überschreiben oder Secure Erase mit Protokoll', 'Partitionen löschen'], [1, 3],
        'Formatieren, Papierkorb und gelöschte Partitionen lassen Daten wiederherstellbar. Geeignet sind sicheres Löschen mit Protokoll oder physische Vernichtung.', 4),
      multiChoice('Welche zwei Maßnahmen schützen die Datensicherung auf dem NAS vor Ransomware?', ['Eine Kopie offline oder unveränderbar (Snapshots, WORM) aufbewahren', 'Das NAS als Netzlaufwerk mit Schreibrechten für alle einbinden', 'Sicherungen mit eigenem Benutzerkonto ausführen, das an den PCs nicht verwendet wird', 'Die Sicherung auf derselben Festplatte wie die Daten speichern', 'Die Firmware des NAS nie aktualisieren'], [0, 2],
        'Ransomware verschlüsselt alles, worauf sie schreiben kann. Schutz bieten Offline- oder unveränderbare Kopien und ein getrenntes Sicherungskonto.', 4)
    ),
    linesTask(8, `Erläutern Sie die 3-2-1-Regel und wenden Sie sie auf ${customer[1]} an.`, 4,
      [2, 'Drei Kopien der Daten'], [2, 'Auf zwei unterschiedlichen Medien'], [2, 'Eine Kopie außer Haus oder offline'], [2, 'Anwendung, etwa Server, NAS und verschlüsselte Offline- oder Cloud-Kopie'])
  ], [{ title: 'NAS-Angebote', body: sheet(['', ...names], [['Festplatten', ...offers.map(o => o.disks)], ['RAID', ...offers.map(o => o.raid)], ['Netzwerk', ...offers.map(o => o.lan)], ['Preis netto', ...offers.map(o => euro(o.price))]]) }]);
}
