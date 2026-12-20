// Gewerblich-technische Berufe: full written exam sets (4 Aufgaben × 25 Punkte), new values on every attempt.
// Metall (IndMet), Elektro (IndElektro/Handwerk), SHK, Kfz-Mechatronik.
const io = ok => sel(['i. O.', 'n. i. O.'], ok ? 0 : 1);
const jaNein = ok => sel(['ja', 'nein'], ok ? 0 : 1);

// Metall: Auftrags- und Funktionsanalyse -----------------------------------------------------------
const metalFirms = ['Maschinenbau Keller GmbH', 'Antriebstechnik Roth KG', 'Fördertechnik Engel GmbH', 'Präzisionsteile Wagner GmbH'];
const isoFits = {
  '18–30': { H7: [21, 0], g6: [-7, -20], h6: [0, -13], k6: [15, 2], p6: [35, 22] },
  '30–50': { H7: [25, 0], g6: [-9, -25], h6: [0, -16], k6: [18, 2], p6: [42, 26] },
  '50–80': { H7: [30, 0], g6: [-10, -29], h6: [0, -19], k6: [21, 2], p6: [51, 32] }
};

function metalPassung(r, firm) {
  const d = r.pick([20, 25, 28, 35, 40, 45, 55, 60, 70]);
  const range = d <= 30 ? '18–30' : d <= 50 ? '30–50' : '50–80';
  const shaft = r.pick(['g6', 'k6', 'p6']);
  const [bo, bu] = isoFits[range].H7, [wo, wu] = isoFits[range][shaft];
  const mm = v => roundTo(d + v / 1000, 3);
  const pmax = bo - wu, pmin = bu - wo;
  const kind = pmin >= 0 ? 0 : pmax <= 0 ? 2 : 1;
  const mats = r.sample([['S235JR', 'Baustahl, Mindeststreckgrenze 235 N/mm²'], ['C45', 'Unlegierter Vergütungsstahl mit 0,45 % Kohlenstoff'], ['42CrMo4', 'Niedrig legierter Stahl mit 0,42 % C, Chrom und Molybdän'], ['X5CrNi18-10', 'Hochlegierter nichtrostender Stahl mit 18 % Cr und 10 % Ni'], ['EN-GJL-250', 'Gusseisen mit Lamellengraphit, Zugfestigkeit 250 N/mm²']], 4);
  return hs('Zeichnung lesen: Passung und Werkstoff', `Die ${firm} fertigt eine Lagerstelle. In der Zeichnung ist die Bohrung mit Ø${d} H7 und der Wellenzapfen mit Ø${d} ${shaft} angegeben. Die Grenzabmaße stehen in Anlage 1.`, [
    tableTask(8, 'Bestimmen Sie die Höchst- und Mindestmaße in mm.', ['Maß', 'Bohrung', 'Welle'], [
      ['Höchstmaß', { a: mm(bo), tol: 0.0005, unit: 'mm' }, { a: mm(wo), tol: 0.0005, unit: 'mm' }], ['Mindestmaß', { a: mm(bu), tol: 0.0005, unit: 'mm' }, { a: mm(wu), tol: 0.0005, unit: 'mm' }]
    ], `Bohrung ${de(mm(bo), 3)} / ${de(mm(bu), 3)} mm, Welle ${de(mm(wo), 3)} / ${de(mm(wu), 3)} mm.`),
    calcTask(6, 'Berechnen Sie das Höchstspiel und das Mindestspiel in µm (Übermaß als negatives Spiel).', [{ label: 'Höchstspiel', a: pmax, unit: 'µm', tol: 0 }, { label: 'Mindestspiel', a: pmin, unit: 'µm', tol: 0 }],
      `Höchstspiel = GoB − GuW = ${bo} − (${wu}) = ${pmax} µm. Mindestspiel = GuB − GoW = ${bu} − (${wo}) = ${pmin} µm.`),
    { ...choice('Welche Passungsart liegt vor?', ['Spielpassung', 'Übergangspassung', 'Übermaßpassung'], kind, `Mindestspiel ${pmin} µm, Höchstspiel ${pmax} µm: ${['immer Spiel', 'je nach Istmaß Spiel oder Übermaß', 'immer Übermaß'][kind]}.`), points: 3, keepOrder: true },
    matchTask('Ordnen Sie den Werkstoffbezeichnungen die Bedeutung zu.', mats.map(m => m[0]), mats.map(m => m[1]), [0, 1, 2, 3], mats.map(m => `${m[0]}: ${m[1]}`).join('. ') + '.', 4),
    ch('Was bedeutet die Oberflächenangabe Ra 0,8 an der Lagerstelle?', ['Der arithmetische Mittenrauwert darf höchstens 0,8 µm betragen', 'Die Rautiefe muss genau 0,8 mm betragen', 'Die Fläche ist mit 0,8 mm Aufmaß zu fertigen', 'Die Rundheit darf 0,8 mm abweichen'], 0, 'Ra ist der arithmetische Mittenrauwert in µm (DIN EN ISO 21920).', 4)
  ], [{ title: 'ISO-Grenzabmaße in µm', body: sheet(['Nennmaßbereich in mm', 'H7', 'g6', 'h6', 'k6', 'p6'], Object.entries(isoFits).map(([k, v]) => [k, ...['H7', 'g6', 'h6', 'k6', 'p6'].map(f => `${v[f][0] > 0 ? '+' : ''}${v[f][0]} / ${v[f][1] > 0 ? '+' : ''}${v[f][1]}`)])) }]);
}

function metalGetriebe(r, firm) {
  const z1 = r.pick([17, 18, 20, 21, 24]), z2 = r.pick([51, 54, 60, 63, 72]), z3 = r.pick([19, 20, 22, 25]), z4 = r.pick([57, 60, 66, 75]);
  const n1 = r.pick([1400, 1450, 2800, 2900]), P = r.pick([1.5, 2.2, 3, 4, 5.5]), eta = r.pick([0.9, 0.92, 0.95]), m = r.pick([2, 2.5, 3]);
  const i = roundTo(z2 / z1 * z4 / z3, 3), n4 = roundTo(n1 / i, 1);
  const M1 = roundTo(9550 * P / n1, 2), M4 = roundTo(9550 * P * eta / n4, 1);
  const a = roundTo(m * (z1 + z2) / 2, 2);
  return hs('Getriebe analysieren', `Ein Förderband der ${firm} wird von einem Motor (P = ${de(P, 1)} kW, n = ${n1} 1/min) über ein zweistufiges Stirnradgetriebe angetrieben: z1 = ${z1}, z2 = ${z2}, z3 = ${z3}, z4 = ${z4}. Der Gesamtwirkungsgrad beträgt ${de(eta, 2)}, der Modul der ersten Stufe m = ${de(m, 1)} mm.`, [
    calcTask(8, 'Berechnen Sie das Gesamtübersetzungsverhältnis und die Abtriebsdrehzahl.', [{ label: 'i gesamt', a: i, tol: 0.01 }, { label: 'n Abtrieb', a: n4, unit: '1/min', tol: 0.5 }],
      `i = (${z2} / ${z1}) · (${z4} / ${z3}) ≈ ${de(i, 3)}; n = ${n1} ÷ ${de(i, 3)} ≈ ${de(n4, 1)} 1/min.`),
    calcTask(6, 'Berechnen Sie das Antriebsdrehmoment und das Abtriebsdrehmoment (M = 9550 · P / n mit P in kW).', [{ label: 'M Antrieb', a: M1, unit: 'Nm', tol: 0.05 }, { label: 'M Abtrieb', a: M4, unit: 'Nm', tol: 1 }],
      `M1 = 9550 · ${de(P, 1)} ÷ ${n1} ≈ ${de(M1, 2)} Nm; M4 = 9550 · ${de(P, 1)} · ${de(eta, 2)} ÷ ${de(n4, 1)} ≈ ${de(M4, 1)} Nm.`),
    numberTask('Berechnen Sie den Achsabstand der ersten Stufe in mm.', a, 'mm', `a = m · (z1 + z2) ÷ 2 = ${de(m, 1)} · (${z1} + ${z2}) ÷ 2 = ${de(a, 2)} mm.`, 5, 0.01),
    multiChoice('Welche zwei Aussagen zum Getriebe sind richtig?', ['Ins Langsame übersetzt steigt das Drehmoment', 'Die Leistung steigt durch die Übersetzung', 'Kämmende Zahnräder müssen denselben Modul haben', 'Das Abtriebsrad dreht immer in dieselbe Richtung wie das Antriebsrad', 'Der Wirkungsgrad kann größer als 1 sein'], [0, 2],
      'Drehmoment steigt bei Übersetzung ins Langsame (abzüglich Verluste); gepaarte Zahnräder brauchen gleichen Modul. Leistung bleibt höchstens gleich.', 6)
  ]);
}

function metalPneumatik(r, firm) {
  const d = r.pick([32, 40, 50, 63]), p = r.pick([5, 6, 7]), eta = r.pick([0.85, 0.9]);
  const F = Math.round(Math.PI / 4 * d * d * p * 0.1 * eta);
  const logic = r.pick([['UND', (a, b) => a && b, 'Zweidruckventil'], ['ODER', (a, b) => a || b, 'Wechselventil']]);
  return hs('Pneumatische Steuerung', `Eine Spannvorrichtung der ${firm} arbeitet mit einem doppeltwirkenden Zylinder (Kolbendurchmesser ${d} mm) bei ${p} bar. Der Zylinder soll nur ausfahren, wenn ${logic[0] === 'UND' ? 'beide Taster S1 und S2 betätigt sind (Zweihandbedienung)' : 'Taster S1 oder Taster S2 betätigt ist'}.`, [
    numberTask(`Berechnen Sie die wirksame Kolbenkraft beim Ausfahren (Wirkungsgrad ${de(eta, 2)}, 1 bar = 0,1 N/mm², Ergebnis in N gerundet).`, F, 'N', `A = π/4 · ${d}² ≈ ${de(Math.PI / 4 * d * d, 1)} mm²; F = A · ${p} · 0,1 · ${de(eta, 2)} ≈ ${F} N.`, 7, 2),
    tableTask(6, `Vervollständigen Sie die Wertetabelle für die ${logic[0]}-Verknüpfung (1 = betätigt / Zylinder fährt aus).`, ['S1', 'S2', 'Zylinder'], [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => [String(a), String(b), sel(['0', '1'], logic[1](a, b) ? 1 : 0)]),
      `${logic[0]}: Ausgang 1 ${logic[0] === 'UND' ? 'nur wenn beide Eingänge 1 sind' : 'wenn mindestens ein Eingang 1 ist'}.`),
    { ...choice(`Mit welchem Ventil wird die ${logic[0]}-Verknüpfung pneumatisch umgesetzt?`, ['Zweidruckventil', 'Wechselventil', 'Drosselrückschlagventil', 'Schnellentlüftungsventil'], logic[0] === 'UND' ? 0 : 1, `UND: Zweidruckventil, ODER: Wechselventil.`), points: 3, keepOrder: true },
    matchTask('Ordnen Sie die Bezeichnungen zu.', ['5/2-Wegeventil', '3/2-Wegeventil', 'Drosselrückschlagventil', 'Wartungseinheit'], ['5 Anschlüsse, 2 Schaltstellungen, steuert doppeltwirkende Zylinder', '3 Anschlüsse, 2 Schaltstellungen, steuert einfachwirkende Zylinder oder Signale', 'Regelt die Geschwindigkeit in einer Richtung', 'Filtert, regelt den Druck und zeigt ihn an'], [0, 1, 2, 3],
      'Wegeventile werden nach Anschlüssen/Schaltstellungen benannt; Drosselrückschlagventil zur Abluftdrosselung; Wartungseinheit bereitet die Druckluft auf.', 5),
    linesTask(4, 'Nennen Sie zwei Maßnahmen, bevor Sie an der pneumatischen Anlage arbeiten.', 2, [2, 'Anlage drucklos machen (Hauptventil schließen, entlüften) und gegen Wiedereinschalten sichern.'], [2, 'Drucklosigkeit am Manometer prüfen, gespeicherte Energie (Lasten, Federn) sichern.'])
  ]);
}

function metalInstandhaltung(r, firm) {
  const cls = r.pick([['8.8', 800, 640], ['10.9', 1000, 900], ['12.9', 1200, 1080]]);
  const M = r.pick([[8, 36.6], [10, 58], [12, 84.3], [16, 157]]);
  const F = Math.round(cls[2] * M[1]);
  const bearing = r.pick([['6204', 20], ['6205', 25], ['6206', 30], ['6208', 40], ['6310', 50]]);
  return hs('Instandhaltung', `An einer Maschine der ${firm} wird ein Lager getauscht. Das Gehäuse ist mit Schrauben M${M[0]} der Festigkeitsklasse ${cls[0]} befestigt (Spannungsquerschnitt ${de(M[1], 1)} mm²).`, [
    matchTask('Ordnen Sie die Maßnahmen den Grundmaßnahmen der Instandhaltung (DIN 31051) zu.', ['Schmieren und Nachstellen', 'Messen der Lagertemperatur und Sichtprüfung', 'Austausch des defekten Lagers', 'Einbau eines verschleißfesteren Lagers'], ['Wartung', 'Inspektion', 'Instandsetzung', 'Verbesserung'], [0, 1, 2, 3],
      'Wartung: Abbau des Abnutzungsvorrats verzögern. Inspektion: Ist-Zustand feststellen. Instandsetzung: Soll-Zustand wiederherstellen. Verbesserung: Schwachstelle beseitigen.', 6),
    calcTask(6, `Bestimmen Sie aus der Festigkeitsklasse ${cls[0]} die Zugfestigkeit Rm und die Streckgrenze Re.`, [{ label: 'Rm', a: cls[1], unit: 'N/mm²', tol: 0 }, { label: 'Re', a: cls[2], unit: 'N/mm²', tol: 0 }],
      `Erste Zahl · 100 = Rm (${cls[1]} N/mm²); Rm · zweite Zahl/10 = Re (${cls[2]} N/mm²).`),
    numberTask('Welche Zugkraft kann eine Schraube bis zur Streckgrenze aufnehmen (F = Re · As)?', F, 'N', `${cls[2]} N/mm² · ${de(M[1], 1)} mm² ≈ ${de(F)} N.`, 5, 50),
    numberTask(`Welchen Bohrungsdurchmesser hat das Rillenkugellager ${bearing[0]} in mm?`, bearing[1], 'mm', `Bohrungskennzahl ${bearing[0].slice(-2)} · 5 = ${bearing[1]} mm (ab Kennzahl 04).`, 4, 0),
    linesTask(4, 'Nennen Sie zwei Regeln beim Einbau eines Wälzlagers.', 2, [2, 'Montagekraft nur über den fest sitzenden Ring einleiten, nicht über die Wälzkörper.'], [2, 'Sauber arbeiten, passendes Werkzeug (Montagehülse, induktive Erwärmung), richtig schmieren.'])
  ]);
}

const indMetSource = 'https://www.gesetze-im-internet.de/indmetausbv_2007/';
const metallAfaSet = {
  id: 'metall-afa-satz', stage: 'Teil 2', minutes: 120, occupationId: 'metall',
  title: 'Auftrags- und Funktionsanalyse – Prüfungssatz',
  summary: 'Vier Aufgaben zu je 25 Punkten: Passung und Werkstoff, Getriebe, pneumatische Steuerung, Instandhaltung. Bei jedem Durchgang neue Werte.',
  realistic: 'Wie im Prüfungsbereich „Auftrags- und Funktionsanalyse“: Unterlagen eines Auftrags lesen, Funktionen analysieren und berechnen, 120 Minuten.',
  source: indMetSource,
  build: r => { const firm = r.pick(metalFirms); return [metalPassung(r, firm), metalGetriebe(r, firm), metalPneumatik(r, firm), metalInstandhaltung(r, firm)]; }
};

// Metall: Fertigungstechnik ------------------------------------------------------------------------
function ftDrehen(r, firm) {
  const d = r.pick([30, 40, 50, 60, 80]), vc = r.pick([120, 150, 180, 200, 220]), f = r.pick([0.1, 0.15, 0.2, 0.25]), L = r.pick([60, 80, 100, 120]), cuts = r.pick([1, 2, 3]);
  const n = Math.round(vc * 1000 / (Math.PI * d)), vf = roundTo(f * n, 1), th = roundTo(L * cuts / vf, 2);
  return hs('Drehen', `Die ${firm} dreht eine Welle aus C45 mit Hartmetall. Der Durchmesser beträgt ${d} mm, die Drehlänge ${L} mm. Es sind ${cuts} Schnitte nötig. Gewählt werden vc = ${vc} m/min und f = ${de(f, 2)} mm.`, [
    tableTask(10, 'Berechnen Sie die Schnittwerte.', ['Größe', 'Ergebnis'], [['Drehzahl n (1/min, gerundet)', { a: n, tol: 2 }], ['Vorschubgeschwindigkeit vf (mm/min)', { a: vf, tol: 0.5 }], ['Hauptnutzungszeit th (min)', { a: th, tol: 0.02 }]],
      `n = ${vc} · 1000 ÷ (π · ${d}) ≈ ${n} 1/min; vf = ${de(f, 2)} · ${n} ≈ ${de(vf, 1)} mm/min; th = ${L} · ${cuts} ÷ ${de(vf, 1)} ≈ ${de(th, 2)} min.`),
    ch('Warum wählt man für Hartmetall eine höhere Schnittgeschwindigkeit als für HSS?', ['Hartmetall hat eine höhere Warmhärte', 'Hartmetall ist zäher als HSS', 'Hartmetall ist billiger', 'HSS darf nicht gekühlt werden'], 0, 'Hartmetall behält seine Härte bis etwa 900 °C, HSS nur bis etwa 600 °C.', 3),
    matchTask('Ordnen Sie die Drehverfahren zu.', ['Längs-Runddrehen', 'Plandrehen', 'Einstechdrehen', 'Gewindedrehen'], ['Werkzeug bewegt sich parallel zur Drehachse', 'Werkzeug bewegt sich senkrecht zur Drehachse, Stirnfläche', 'Nut wird radial eingestochen', 'Vorschub je Umdrehung entspricht der Steigung'], [0, 1, 2, 3], 'Verfahren nach DIN 8589-1.', 4),
    multiChoice('Welche zwei Aufgaben hat ein Kühlschmierstoff?', ['Wärme abführen', 'Werkstück härten', 'Reibung verringern und Späne abführen', 'Schnittgeschwindigkeit messen', 'Werkstoff legieren'], [0, 2], 'Kühlen, Schmieren und Späne transportieren.', 4),
    linesTask(4, 'Nennen Sie zwei Schutzmaßnahmen beim Drehen.', 2, [2, 'Eng anliegende Kleidung, keine Handschuhe an rotierenden Teilen, Haare zusammenbinden.'], [2, 'Schutzbrille, Spannschlüssel nie stecken lassen, Schutzhaube schließen.'])
  ]);
}

function ftBohren(r, firm) {
  const threads = r.sample([['M6', 1, 5], ['M8', 1.25, 6.8], ['M10', 1.5, 8.5], ['M12', 1.75, 10.2], ['M16', 2, 14]], 3);
  const drill = threads[0][2], vc = r.pick([20, 25, 30]);
  const n = Math.round(vc * 1000 / (Math.PI * drill));
  return hs('Bohren und Gewindeschneiden', `In eine Platte aus S235JR der ${firm} werden Gewindebohrungen eingebracht.`, [
    tableTask(6, 'Bestimmen Sie den Kernlochdurchmesser (Kernloch = Nenndurchmesser − Steigung).', ['Gewinde', 'Steigung', 'Kernloch in mm'], threads.map(([g, p, k]) => [g, de(p, 2) + ' mm', { a: k, tol: 0.01, unit: 'mm' }]),
      threads.map(([g, p, k]) => `${g}: ${g.slice(1)} − ${de(p, 2)} = ${de(k, 1)} mm`).join('; ') + '.'),
    numberTask(`Berechnen Sie die Drehzahl für den Kernlochbohrer Ø${de(drill, 1)} mm bei vc = ${vc} m/min (gerundet).`, n, '1/min', `n = ${vc} · 1000 ÷ (π · ${de(drill, 1)}) ≈ ${n} 1/min.`, 5, 5),
    orderTask('Bringen Sie die Arbeitsschritte in die richtige Reihenfolge.', ['Kernloch bohren', 'Anreißen und körnen', 'Gewinde schneiden', 'Bohrung ansenken (90°)'], [2, 1, 4, 3], 'Anreißen/Körnen, Kernloch bohren, ansenken, Gewinde schneiden.', 4),
    ch('Welchen Spitzenwinkel hat ein Spiralbohrer (Typ N) für Stahl in der Regel?', ['118°', '90°', '60°', '140° für alle Werkstoffe'], 0, 'Standard-Spiralbohrer für Stahl: 118° (für harte Werkstoffe auch 130–140°).', 4),
    linesTask(6, 'Nennen Sie drei Regeln für sicheres Arbeiten an der Säulenbohrmaschine.', 3, [2, 'Werkstück fest spannen (Maschinenschraubstock), nie mit der Hand halten.'], [2, 'Keine Handschuhe, eng anliegende Kleidung, Schutzbrille.'], [2, 'Späne nur mit Spänehaken/Pinsel und bei Stillstand entfernen.'])
  ]);
}

function ftPruefen(r, firm) {
  const nominal = r.pick([20, 25, 30]), [es, ei] = r.pick([[0, -0.05], [0.02, -0.02], [-0.02, -0.06]]);
  const values = [0, 1, 2, 3, 4].map(() => roundTo(nominal + r.step(ei - 0.02, es + 0.02, 0.01), 2));
  const mean = roundTo(values.reduce((a, b) => a + b, 0) / 5, 3), R = roundTo(Math.max(...values) - Math.min(...values), 2);
  const go = v => v <= roundTo(nominal + es, 3) + 1e-9 && v >= roundTo(nominal + ei, 3) - 1e-9;
  const sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '±') + de(Math.abs(v), 2);
  return hs('Prüfen und Qualitätssicherung', `Für einen Absatz der ${firm} ist das Maß ${nominal} ${sgn(es)}/${sgn(ei)} mm vorgegeben. Fünf Teile wurden gemessen: ${values.map(v => de(v, 2)).join(' mm, ')} mm.`, [
    tableTask(10, 'Beurteilen Sie die Teile und berechnen Sie Mittelwert und Spannweite.', ['Teil', 'Istmaß', 'Beurteilung'], [
      ...values.map((v, i) => [`Teil ${i + 1}`, de(v, 2) + ' mm', io(go(v))]), ['Mittelwert', { a: mean, tol: 0.002, unit: 'mm' }, ''], ['Spannweite', { a: R, tol: 0.001, unit: 'mm' }, '']
    ], `Grenzmaße ${de(nominal + es, 2)} und ${de(nominal + ei, 2)} mm. Mittelwert ${de(mean, 3)} mm, Spannweite ${de(R, 2)} mm.`),
    ch('Womit prüfen Sie in der Serie am schnellsten, ob eine Bohrung Ø25 H7 maßhaltig ist?', ['Grenzlehrdorn (Gut- und Ausschussseite)', 'Stahlmaßstab', 'Haarlineal', 'Winkelmesser'], 0, 'Die Gutseite muss sich einführen lassen, die Ausschussseite nicht.', 4),
    matchTask('Ordnen Sie die Prüfmittel zu.', ['Messschieber', 'Bügelmessschraube', 'Messuhr', 'Rachenlehre'], ['Messen von Außen-, Innen- und Tiefenmaßen, Ablesung 0,05 oder 0,01 mm', 'Messen von Außenmaßen auf 0,01 mm', 'Messen von Rund- und Planlaufabweichungen', 'Lehren von Wellenmaßen'], [0, 1, 2, 3], 'Messen liefert einen Zahlenwert, Lehren nur gut/Ausschuss.', 5),
    linesTask(6, 'Nennen Sie drei Gründe für Messfehler und wie Sie sie vermeiden.', 3, [2, 'Temperatur: bei 20 °C messen, Werkstück abkühlen lassen.'], [2, 'Parallaxe: senkrecht ablesen.'], [2, 'Messkraft, Schmutz, Grat: Messflächen reinigen, Prüfmittel kalibriert.'])
  ]);
}

function ftWaerme(r, firm) {
  const L = r.pick([800, 1200, 1500, 2000]), dt = r.pick([40, 60, 80, 100]);
  const dl = roundTo(0.000012 * L * dt, 3);
  const steel = r.pick([['C45', 0.45], ['C60', 0.6], ['C35', 0.35]]);
  return hs('Wärmebehandlung und Werkstoffverhalten', `Die ${firm} härtet Bolzen aus ${steel[0]}. In einer Vorrichtung wird außerdem eine Stahlschiene mit ${L} mm Länge um ${dt} K erwärmt (α = 0,000012 1/K).`, [
    numberTask('Um wie viel mm dehnt sich die Schiene aus?', dl, 'mm', `Δl = α · l · Δt = 0,000012 · ${L} · ${dt} = ${de(dl, 3)} mm.`, 6, 0.002),
    orderTask('Bringen Sie die Schritte des Vergütens in die richtige Reihenfolge.', ['Abschrecken in Wasser oder Öl', 'Erwärmen auf Härtetemperatur', 'Anlassen auf hohe Temperatur (etwa 500–650 °C)', 'Halten auf Temperatur'], [3, 1, 4, 2], 'Erwärmen, Halten, Abschrecken, Anlassen. Vergüten = Härten + Anlassen bei hoher Temperatur.', 5),
    numberTask(`Wie viel Prozent Kohlenstoff enthält ${steel[0]}?`, steel[1], '%', `Kennzahl ÷ 100: ${steel[0].slice(1)} ÷ 100 = ${de(steel[1], 2)} %.`, 4, 0.001),
    matchTask('Ordnen Sie die Verfahren zu.', ['Spannungsarmglühen', 'Härten', 'Einsatzhärten', 'Normalglühen'], ['Abbau innerer Spannungen ohne Gefügeumwandlung', 'Martensitbildung durch schnelles Abkühlen', 'Randschicht wird aufgekohlt und gehärtet, Kern bleibt zäh', 'Feinkörniges, gleichmäßiges Gefüge'], [0, 1, 2, 3], 'Wärmebehandlungsverfahren nach Zweck.', 6),
    ch('Warum muss gehärteter Stahl angelassen werden?', ['Um Sprödigkeit und Spannungen zu verringern', 'Um ihn noch härter zu machen', 'Um ihn zu verzinken', 'Um den Kohlenstoff zu entfernen'], 0, 'Martensit ist hart und spröde; Anlassen erhöht die Zähigkeit.', 4)
  ]);
}

const metallFtSet = {
  id: 'metall-ft-satz', stage: 'Teil 2', minutes: 120, occupationId: 'metall',
  title: 'Fertigungstechnik – Prüfungssatz',
  summary: 'Vier Aufgaben zu je 25 Punkten: Drehen, Bohren und Gewinde, Prüfen und Qualität, Wärmebehandlung.',
  realistic: 'Wie im Prüfungsbereich „Fertigungstechnik“: Fertigung planen, Schnittwerte berechnen, prüfen und Werkstoffe beurteilen, 120 Minuten.',
  source: indMetSource,
  build: r => { const firm = r.pick(metalFirms); return [ftDrehen(r, firm), ftBohren(r, firm), ftPruefen(r, firm), ftWaerme(r, firm)]; }
};

// Elektro: Systementwurf ----------------------------------------------------------------------------
const elektroFirms = ['Elektro Brandt GmbH', 'Automation Schreiber KG', 'Gebäudetechnik Nowak GmbH', 'Anlagenbau Pohl GmbH'];

function elLeitung(r, firm) {
  const P = r.pick([4, 5.5, 7.5, 11, 15]), cos = r.pick([0.8, 0.82, 0.85, 0.86]), eta = r.pick([0.86, 0.88, 0.9]), l = r.step(25, 90, 5), A = r.pick([1.5, 2.5, 4, 6]);
  const I = roundTo(P * 1000 / (Math.sqrt(3) * 400 * cos * eta), 2);
  const dU = roundTo(Math.sqrt(3) * l * I * cos / (56 * A), 2), dUp = roundTo(dU / 400 * 100, 2);
  return hs('Motorzuleitung auslegen', `Die ${firm} schließt einen Drehstrommotor an (Pab = ${de(P, 1)} kW, U = 400 V, cos φ = ${de(cos, 2)}, η = ${de(eta, 2)}). Die Leitung NYM-J 5 × ${de(A, 1)} mm² ist ${l} m lang (Kupfer, κ = 56 m/(Ω·mm²)). Der Spannungsfall darf höchstens 3 % betragen.`, [
    tableTask(10, 'Berechnen Sie Strom und Spannungsfall und beurteilen Sie das Ergebnis.', ['Größe', 'Ergebnis'], [
      ['Bemessungsstrom I', { a: I, unit: 'A', tol: 0.05 }], ['Spannungsfall ΔU', { a: dU, unit: 'V', tol: 0.05 }], ['Spannungsfall in %', { a: dUp, unit: '%', tol: 0.02 }], ['Grenzwert 3 % eingehalten?', jaNein(dUp <= 3)]
    ], `I = ${de(P * 1000)} W ÷ (√3 · 400 V · ${de(cos, 2)} · ${de(eta, 2)}) ≈ ${de(I, 2)} A. ΔU = √3 · ${l} · ${de(I, 2)} · ${de(cos, 2)} ÷ (56 · ${de(A, 1)}) ≈ ${de(dU, 2)} V = ${de(dUp, 2)} %.`),
    ch('Auf welchen Wert stellen Sie den Motorschutzschalter ein?', ['Auf den Bemessungsstrom des Motors laut Typenschild', 'Auf den doppelten Bemessungsstrom', 'Auf den Anlaufstrom', 'Auf den Bemessungsstrom der Sicherung'], 0, 'Der Überlastschutz wird auf den Motorbemessungsstrom eingestellt.', 4),
    matchTask('Ordnen Sie die Kennziffern der IP-Schutzart zu (Beispiel IP54).', ['Erste Ziffer 5', 'Zweite Ziffer 4', 'Erste Ziffer 6', 'Zweite Ziffer 7'], ['Staubgeschützt', 'Schutz gegen Spritzwasser', 'Staubdicht', 'Schutz bei zeitweiligem Untertauchen'], [0, 1, 2, 3], 'DIN EN 60529: erste Ziffer Fremdkörper, zweite Wasser.', 5),
    linesTask(6, 'Begründen Sie, warum größere Motoren oft im Stern-Dreieck-Verfahren angelassen werden, und nennen Sie den Faktor, um den der Anlaufstrom sinkt.', 2,
      [3, 'Im Stern liegt an jeder Wicklung nur 230 V statt 400 V; Anlaufstrom und Netzbelastung sinken.'], [3, 'Anlaufstrom und Anlaufmoment sinken auf ein Drittel.'])
  ]);
}

function elSteuerung(r, firm) {
  const fn = r.pick([['(S1 UND S2) ODER S3', (a, b, c) => (a && b) || c], ['S1 UND (S2 ODER S3)', (a, b, c) => a && (b || c)], ['(S1 ODER S2) UND NICHT S3', (a, b, c) => (a || b) && !c]]);
  const range = r.pick([[0, 10, 'bar'], [0, 100, '°C'], [0, 6, 'm']]), mA = r.pick([8, 10, 12, 14, 16]);
  const value = roundTo(range[0] + (mA - 4) / 16 * (range[1] - range[0]), 2);
  const rows = [[0, 0, 0], [0, 0, 1], [0, 1, 0], [0, 1, 1], [1, 0, 0], [1, 0, 1], [1, 1, 0], [1, 1, 1]];
  return hs('Steuerung entwerfen', `Die ${firm} programmiert eine SPS. Die Pumpe Q1 soll nach der Funktion Q1 = ${fn[0]} schalten. Ein Füllstand- bzw. Drucksensor liefert 4–20 mA für ${range[0]}–${range[1]} ${range[2]}.`, [
    tableTask(8, 'Vervollständigen Sie die Funktionstabelle.', ['S1', 'S2', 'S3', 'Q1'], rows.map(([a, b, c]) => [String(a), String(b), String(c), sel(['0', '1'], fn[1](a, b, c) ? 1 : 0)]),
      `Q1 = ${fn[0]}: ` + rows.filter(([a, b, c]) => fn[1](a, b, c)).map(x => x.join('')).join(', ') + ' ergeben 1.'),
    numberTask(`Der Sensor liefert ${mA} mA. Welchem Messwert in ${range[2]} entspricht das?`, value, range[2], `(${mA} − 4) ÷ 16 · ${range[1] - range[0]} + ${range[0]} = ${de(value, 2)} ${range[2]}.`, 5, 0.01),
    matchTask('Ordnen Sie die Operanden zu (IEC 61131).', ['%I0.0', '%Q0.1', '%M10.0', 'TON'], ['Eingang', 'Ausgang', 'Merker', 'Einschaltverzögerung'], [0, 1, 2, 3], 'I = Input, Q = Output, M = Merker, TON = Timer On Delay.', 4),
    ch('Warum wird der Aus-Taster als Öffner angeschlossen?', ['Drahtbruchsicherheit: Bei Leitungsbruch schaltet die Anlage aus', 'Damit er weniger Strom braucht', 'Weil Schließer verboten sind', 'Damit die Anlage nach Drahtbruch weiterläuft'], 0, 'Ruhestromprinzip: Ein unterbrochener Öffnerkreis führt zum sicheren Zustand.', 4),
    linesTask(4, 'Erklären Sie den Zweck einer gegenseitigen Verriegelung bei einer Wendeschützschaltung.', 2, [2, 'Verhindert, dass beide Schütze gleichzeitig einschalten.'], [2, 'Sonst Kurzschluss zwischen zwei Außenleitern; Umsetzung über Öffner des jeweils anderen Schützes (und in der SPS).'])
  ]);
}

function elSchutz(r, firm) {
  const circuits = [0, 1, 2].map(() => {
    const type = r.pick(['B', 'C']), In = r.pick([10, 16, 20]);
    const Ia = In * (type === 'B' ? 5 : 10), zmax = roundTo(230 / Ia, 2);
    const measured = roundTo(zmax * r.pick([0.4, 0.6, 0.8, 1.15, 1.3]), 2);
    return { type, In, Ia, zmax, measured };
  });
  return hs('Schutzmaßnahmen prüfen', `Die ${firm} prüft die Stromkreise einer Verteilung im TN-S-System (U0 = 230 V) vor der Übergabe.`, [
    tableTask(9, 'Berechnen Sie die maximale Schleifenimpedanz (Zs ≤ U0 ÷ Ia, Ia = 5 · In bei B, 10 · In bei C) und beurteilen Sie die Messwerte.', ['Stromkreis', 'LS-Schalter', 'Zs gemessen', 'Zs max in Ω', 'Ergebnis'],
      circuits.map((c, i) => [`F${i + 1}`, `${c.type}${c.In}`, de(c.measured, 2) + ' Ω', { a: c.zmax, tol: 0.02, unit: 'Ω' }, io(c.measured <= c.zmax)]),
      circuits.map((c, i) => `F${i + 1}: 230 V ÷ ${c.Ia} A = ${de(c.zmax, 2)} Ω, gemessen ${de(c.measured, 2)} Ω → ${c.measured <= c.zmax ? 'i. O.' : 'n. i. O.'}`).join('. ') + '.'),
    ch('Welchen Bemessungsdifferenzstrom darf eine RCD für Steckdosen bis 32 A für Laien höchstens haben?', ['höchstens 30 mA', '300 mA', '100 mA', '500 mA'], 0, 'DIN VDE 0100-410: zusätzlicher Schutz mit RCD IΔn ≤ 30 mA.', 3),
    matchTask('Ordnen Sie die Netzsysteme zu.', ['TN-S', 'TN-C', 'TT', 'IT'], ['Getrennter N- und PE-Leiter im gesamten System', 'PEN-Leiter als kombinierter Leiter', 'Körper über eigenen Anlagenerder geerdet', 'Kein Punkt des Netzes direkt geerdet'], [0, 1, 2, 3], 'Netzformen nach DIN VDE 0100-100.', 5),
    orderTask('Bringen Sie die Prüfungen der Erstprüfung in eine sinnvolle Reihenfolge.', ['Isolationswiderstand messen', 'Besichtigen', 'Durchgängigkeit des Schutzleiters messen', 'RCD und Funktionen erproben'], [3, 1, 2, 4], 'Besichtigen, Schutzleiter, Isolation (spannungsfrei), danach unter Spannung Schleifenimpedanz, RCD und Funktionen.', 4),
    orderTask('Bringen Sie die fünf Sicherheitsregeln in die richtige Reihenfolge.', ['Spannungsfreiheit feststellen', 'Freischalten', 'Erden und kurzschließen', 'Gegen Wiedereinschalten sichern', 'Benachbarte, unter Spannung stehende Teile abdecken'], [3, 1, 4, 2, 5], 'Freischalten, sichern, Spannungsfreiheit feststellen, erden und kurzschließen, abdecken.', 4)
  ]);
}

function elMotor(r, firm) {
  const p = r.pick([1, 2, 3]), f = 50, ns = f * 60 / p, n = Math.round(ns * r.pick([0.94, 0.95, 0.96, 0.97]));
  const s = roundTo((ns - n) / ns * 100, 2), I = r.step(8, 30, 0.1), cos = r.pick([0.8, 0.84, 0.86]), P2 = roundTo(Math.sqrt(3) * 400 * I * cos * r.pick([0.86, 0.88, 0.9]) / 1000, 1);
  const P1 = roundTo(Math.sqrt(3) * 400 * I * cos / 1000, 2), eta = roundTo(P2 / P1 * 100, 1), hours = r.step(1500, 4000, 100), price = r.pick([0.22, 0.25, 0.28, 0.3]);
  const cost = roundTo(P1 * hours * price);
  return hs('Antrieb beurteilen', `Ein Asynchronmotor der ${firm} hat laut Typenschild ${p * 2} Pole, ${n} 1/min, ${de(I, 1)} A, cos φ = ${de(cos, 2)} bei 400 V / 50 Hz und eine Abgabeleistung von ${de(P2, 1)} kW. Er läuft ${de(hours)} Stunden im Jahr bei ${de(price, 2)} € je kWh.`, [
    tableTask(10, 'Berechnen Sie die Kennwerte.', ['Größe', 'Ergebnis'], [['Synchrondrehzahl (1/min)', { a: ns, tol: 0 }], ['Schlupf in %', pct(s, 0.02)], ['Aufgenommene Leistung P1 (kW)', { a: P1, tol: 0.02, unit: 'kW' }], ['Wirkungsgrad in %', { a: eta, tol: 0.2, unit: '%' }]],
      `ns = 50 · 60 ÷ ${p} = ${ns}; s = (${ns} − ${n}) ÷ ${ns} ≈ ${de(s, 2)} %; P1 = √3 · 400 · ${de(I, 1)} · ${de(cos, 2)} ≈ ${de(P1, 2)} kW; η = ${de(P2, 1)} ÷ ${de(P1, 2)} ≈ ${de(eta, 1)} %.`),
    numberTask('Berechnen Sie die jährlichen Energiekosten aus der aufgenommenen Leistung.', cost, '€', `${de(P1, 2)} kW · ${de(hours)} h · ${de(price, 2)} € ≈ ${euro(cost)}.`, 5, 1),
    ch('Wozu dient ein Frequenzumrichter am Asynchronmotor?', ['Drehzahl stufenlos verstellen und sanft anlaufen', 'Den Motor gegen Blitz schützen', 'Die Polpaarzahl ändern', 'Den Schlupf auf null setzen'], 0, 'Der FU verändert Frequenz und Spannung (U/f) und damit die Drehzahl.', 4),
    matchTask('Ordnen Sie die Motoren zu.', ['Asynchronmotor mit Kurzschlussläufer', 'Synchronmotor', 'Gleichstrommotor', 'Schrittmotor'], ['Läufer dreht mit Schlupf langsamer als das Drehfeld', 'Läufer dreht genau mit der Drehfelddrehzahl', 'Kommutator wendet den Strom im Anker', 'Dreht in festen Winkelschritten nach Impulsen'], [0, 1, 2, 3], 'Grundprinzipien elektrischer Maschinen.', 6)
  ]);
}

const elSource = 'https://www.gesetze-im-internet.de/elekausbv_2021/';
const elektroSeSet = {
  id: 'elektro-se-satz', stage: 'Teil 2', minutes: 120, occupationId: 'elektro',
  title: 'Systementwurf – Prüfungssatz',
  summary: 'Vier Aufgaben zu je 25 Punkten: Leitungsauslegung, Steuerungsentwurf, Schutzmaßnahmen, Antrieb. Bei jedem Durchgang neue Werte.',
  realistic: 'Wie im Prüfungsbereich „Systementwurf“: eine Anlage planen, Betriebsmittel auswählen und Schutzmaßnahmen festlegen, 120 Minuten.',
  source: elSource,
  build: r => { const firm = r.pick(elektroFirms); return [elLeitung(r, firm), elSteuerung(r, firm), elSchutz(r, firm), elMotor(r, firm)]; }
};

// Elektro: Funktions- und Systemanalyse ----------------------------------------------------------------
function fsaMessung(r, firm) {
  const rows = ['Raum 1', 'Raum 2', 'Raum 3', 'Küche'].map(name => ({ name, riso: r.pick([0.4, 0.8, 2.5, 15, 120, 500]), rpe: r.pick([0.12, 0.25, 0.4, 1.8]) }));
  return hs('Messprotokoll auswerten', `Die ${firm} wird gerufen, weil in einer Wohnung die RCD zeitweise auslöst. Ein Kollege hat gemessen (Anlage 1). Grenzwerte: Isolationswiderstand mindestens 1 MΩ (Prüfspannung 500 V DC), Schutzleiterwiderstand höchstens 1 Ω.`, [
    tableTask(8, 'Beurteilen Sie die Messwerte.', ['Stromkreis', 'Isolation', 'Schutzleiter'], rows.map(x => [x.name, io(x.riso >= 1), io(x.rpe <= 1)]),
      rows.map(x => `${x.name}: ${de(x.riso, 1)} MΩ ${x.riso >= 1 ? 'i. O.' : 'zu niedrig'}, ${de(x.rpe, 2)} Ω ${x.rpe <= 1 ? 'i. O.' : 'zu hoch'}`).join('. ') + '.'),
    ch('Welche Ursache passt am besten zu einem zu niedrigen Isolationswiderstand in einem Stromkreis mit zeitweisen RCD-Auslösungen?', ['Feuchtigkeit oder beschädigte Isolierung (Fehlerstrom gegen PE)', 'Zu kleiner Leiterquerschnitt', 'Zu großer Schleifenwiderstand', 'Falscher LS-Typ'], 0, 'Ein Isolationsfehler verursacht Ableitströme gegen PE und löst die RCD aus.', 4),
    orderTask('Bringen Sie die Schritte der systematischen Fehlersuche in die richtige Reihenfolge.', ['Fehler eingrenzen (Stromkreise einzeln prüfen)', 'Fehlerbeschreibung aufnehmen', 'Fehler beheben und Prüfung wiederholen', 'Ursache durch Messung bestätigen', 'Dokumentieren und Kunden informieren'], [2, 1, 4, 3, 5], 'Informieren, eingrenzen, messen, beheben, prüfen, dokumentieren.', 5),
    numberTask('Zwei Isolationsfehler von 2 MΩ und 3 MΩ liegen parallel im selben Stromkreis. Welcher Gesamtwiderstand wird gemessen (MΩ)?', 1.2, 'MΩ', '2 · 3 ÷ (2 + 3) = 1,2 MΩ.', 4, 0.01),
    linesTask(4, 'Nennen Sie zwei Angaben, die ins Prüfprotokoll gehören.', 2, [2, 'Messgerät, Datum, Prüfer, Anlage und Stromkreis.'], [2, 'Messwerte mit Grenzwerten und Ergebnis (i. O./n. i. O.).'])
  ], [{ title: 'Messwerte', body: sheet(['Stromkreis', 'Isolationswiderstand', 'Schutzleiterwiderstand'], rows.map(x => [x.name, de(x.riso, 1) + ' MΩ', de(x.rpe, 2) + ' Ω'])) }]);
}

function fsaSchaltung(r, firm) {
  const R1 = r.pick([10, 22, 47, 68, 100]), R2 = r.pick([100, 150, 220, 330]), R3 = r.pick([100, 220, 470, 680]), U = r.pick([12, 24, 48]);
  const R23 = roundTo(R2 * R3 / (R2 + R3), 2), Rg = roundTo(R1 + R23, 2), I = roundTo(U / Rg * 1000, 2);
  const U1 = roundTo(I / 1000 * R1, 2), U23 = roundTo(U - U1, 2), I2 = roundTo(U23 / R2 * 1000, 2), P = roundTo(U * I / 1000, 3);
  return hs('Gemischte Schaltung analysieren', `In einer Baugruppe der ${firm} liegt R1 = ${R1} Ω in Reihe zu einer Parallelschaltung aus R2 = ${R2} Ω und R3 = ${R3} Ω. Die Gesamtspannung beträgt ${U} V DC.`, [
    tableTask(10, 'Berechnen Sie die Größen.', ['Größe', 'Ergebnis'], [['R2 ∥ R3', { a: R23, unit: 'Ω', tol: 0.1 }], ['Rges', { a: Rg, unit: 'Ω', tol: 0.1 }], ['Iges (mA)', { a: I, unit: 'mA', tol: 0.1 }], ['U1', { a: U1, unit: 'V', tol: 0.02 }], ['I2 (mA)', { a: I2, unit: 'mA', tol: 0.1 }]],
      `R23 = ${R2} · ${R3} ÷ (${R2} + ${R3}) ≈ ${de(R23, 2)} Ω; Rges ≈ ${de(Rg, 2)} Ω; I ≈ ${de(I, 2)} mA; U1 ≈ ${de(U1, 2)} V; U23 ≈ ${de(U23, 2)} V; I2 ≈ ${de(I2, 2)} mA.`),
    numberTask('Welche Gesamtleistung nimmt die Schaltung auf (W)?', P, 'W', `P = U · I = ${U} V · ${de(I / 1000, 4)} A ≈ ${de(P, 3)} W.`, 4, 0.005),
    ch('Was sagt die Knotenregel (1. Kirchhoff’sches Gesetz) aus?', ['Die Summe der zufließenden Ströme ist gleich der Summe der abfließenden Ströme', 'Die Summe aller Spannungen in einer Masche ist null', 'Der Widerstand steigt mit der Temperatur', 'Strom und Spannung sind immer gleich groß'], 0, 'Knotenregel: Σ Izu = Σ Iab. Maschenregel: Σ U = 0.', 4),
    { ...choice('R3 fällt durch Unterbrechung aus. Wie ändert sich der Gesamtstrom?', ['Er sinkt', 'Er steigt', 'Er bleibt gleich'], 0, 'Ohne R3 steigt der Widerstand des Parallelzweigs auf R2, also steigt Rges und Iges sinkt.'), points: 3, keepOrder: true },
    linesTask(4, 'Beschreiben Sie, wie Sie einen Strom mit dem Multimeter messen.', 2, [2, 'Messgerät in Reihe schalten, Stromkreis dafür öffnen (oder Zangenamperemeter).'], [2, 'Richtigen Messbereich/Buchse wählen, mit größtem Bereich beginnen.'])
  ]);
}

function fsaSensorik(r, firm) {
  const T = r.pick([20, 40, 60, 80, 120]), Rt = roundTo(100 * (1 + 0.00385 * T), 2);
  const Rm = r.pick([107.7, 115.4, 119.25, 130.8]), Tm = roundTo((Rm / 100 - 1) / 0.00385, 1);
  return hs('Sensoren prüfen', `An einer Anlage der ${firm} misst ein Pt100 die Temperatur (R = 100 Ω · (1 + 0,00385 · T)). Mehrere Näherungsschalter melden Teile an ein Förderband.`, [
    calcTask(8, `Berechnen Sie den Widerstand des Pt100 bei ${T} °C und die Temperatur, wenn ${de(Rm, 2)} Ω gemessen werden.`, [{ label: `R bei ${T} °C`, a: Rt, unit: 'Ω', tol: 0.05 }, { label: 'Temperatur', a: Tm, unit: '°C', tol: 0.3 }],
      `R = 100 · (1 + 0,00385 · ${T}) = ${de(Rt, 2)} Ω. T = (${de(Rm, 2)} ÷ 100 − 1) ÷ 0,00385 ≈ ${de(Tm, 1)} °C.`),
    matchTask('Ordnen Sie die Sensoren zu.', ['Induktiver Näherungsschalter', 'Kapazitiver Näherungsschalter', 'Optischer Einweg-Lichtschranke', 'Reedkontakt'], ['Erkennt nur Metalle', 'Erkennt auch Kunststoff, Holz und Flüssigkeiten', 'Sender und Empfänger getrennt, Strahl wird unterbrochen', 'Schaltet durch ein Magnetfeld'], [0, 1, 2, 3], 'Wirkprinzipien der Sensoren.', 6),
    { ...choice('Ein PNP-Sensor schaltet …', ['… die positive Versorgungsspannung auf den Ausgang', '… den Ausgang gegen 0 V', '… immer analog 4–20 mA'], 0, 'PNP: plusschaltend (Last zwischen Ausgang und 0 V). NPN: minusschaltend.'), points: 4, keepOrder: true },
    ch('Ein induktiver Sensor erkennt ein Aluminiumteil nicht zuverlässig, ein Stahlteil schon. Woran liegt das?', ['Der Schaltabstand ist für Nichteisenmetalle kleiner (Reduktionsfaktor)', 'Aluminium ist nicht leitend', 'Der Sensor ist defekt', 'Induktive Sensoren erkennen nur Kunststoff'], 0, 'Für Aluminium und Kupfer sinkt der Schaltabstand deutlich (Reduktionsfaktor etwa 0,3–0,5).', 3),
    linesTask(4, 'Nennen Sie zwei Prüfungen, mit denen Sie einen Näherungsschalter vor Ort prüfen.', 2, [2, 'Versorgungsspannung am Sensor messen, LED-Anzeige beobachten.'], [2, 'Schaltsignal am Ausgang bzw. SPS-Eingang mit Testteil prüfen, Schaltabstand kontrollieren.'])
  ]);
}

function fsaAntrieb(r, firm) {
  const p = 2, nWant = r.pick([600, 900, 1050, 1200]), ns = 1500, f = roundTo(nWant / ns * 50, 1);
  const red = r.pick([0.8, 0.7, 0.6]), save = roundTo((1 - red ** 3) * 100, 1);
  return hs('Frequenzumrichter und Bussysteme', `Eine Pumpe der ${firm} wird von einem vierpoligen Motor (2p = 4) über einen Frequenzumrichter betrieben. Die Pumpe soll mit etwa ${nWant} 1/min laufen (Schlupf vernachlässigt).`, [
    numberTask('Welche Ausgangsfrequenz stellen Sie am Umrichter ein (Hz)?', f, 'Hz', `ns = 50 · 60 ÷ ${p} = ${ns} 1/min bei 50 Hz; f = ${nWant} ÷ ${ns} · 50 = ${de(f, 1)} Hz.`, 6, 0.2),
    numberTask(`Bei Pumpen gilt näherungsweise P ~ n³. Um wie viel Prozent sinkt die Leistung, wenn die Drehzahl auf ${de(red * 100)} % reduziert wird?`, save, '%', `(1 − ${de(red, 1)}³) · 100 = ${de(save, 1)} %.`, 5, 0.3),
    ch('Was bedeutet die U/f-Kennlinie?', ['Spannung und Frequenz werden im gleichen Verhältnis verändert, damit der Magnetfluss konstant bleibt', 'Die Spannung bleibt immer gleich', 'Die Frequenz ist fest, nur die Spannung ändert sich', 'Der Strom ist proportional zur Frequenz'], 0, 'Konstantes U/f hält den Fluss und damit das Drehmoment konstant.', 4),
    matchTask('Ordnen Sie die Bussysteme zu.', ['KNX', 'PROFINET', 'AS-Interface', 'Modbus RTU'], ['Gebäudeautomation (Licht, Jalousie, Heizung)', 'Industrial Ethernet für Automatisierung', 'Einfache Sensor-Aktor-Ebene, Daten und Energie auf einer Leitung', 'Serielles Master-Slave-Protokoll über RS-485'], [0, 1, 2, 3], 'Typische Anwendungsbereiche der Feldbusse.', 6),
    linesTask(4, 'Nennen Sie zwei Maßnahmen zur EMV beim Anschluss eines Frequenzumrichters.', 2, [2, 'Geschirmte Motorleitung, Schirm beidseitig großflächig auflegen.'], [2, 'Netzfilter, getrennte Verlegung von Leistungs- und Signalleitungen, kurze Leitungen.'])
  ]);
}

const elektroFsaSet = {
  id: 'elektro-fsa-satz', stage: 'Teil 2', minutes: 120, occupationId: 'elektro',
  title: 'Funktions- und Systemanalyse – Prüfungssatz',
  summary: 'Vier Aufgaben zu je 25 Punkten: Messprotokoll, Schaltungsanalyse, Sensorik, Frequenzumrichter und Bussysteme.',
  realistic: 'Wie im Prüfungsbereich „Funktions- und Systemanalyse“: Fehler eingrenzen, Messwerte bewerten und Funktionen analysieren, 120 Minuten.',
  source: elSource,
  build: r => { const firm = r.pick(elektroFirms); return [fsaMessung(r, firm), fsaSchaltung(r, firm), fsaSensorik(r, firm), fsaAntrieb(r, firm)]; }
};

// SHK: Arbeitsplanung -------------------------------------------------------------------------------
const shkFirms = ['Haustechnik Fuchs GmbH', 'Sanitärtechnik Krüger GmbH', 'Heizung & Bad Hoffmann GmbH', 'Wärmetechnik Lorenz GmbH'];

function shkHeizlast(r, firm) {
  const parts = [['Außenwand', r.step(8, 16, 0.5), r.pick([0.24, 0.28, 0.35])], ['Fenster', r.step(1.5, 4, 0.1), r.pick([0.9, 1.1, 1.3])], ['Dach', r.step(10, 20, 0.5), r.pick([0.2, 0.24])]];
  const ti = 20, ta = r.pick([-10, -12, -14]), dT = ti - ta;
  const q = parts.map(([, A, U]) => roundTo(A * U * dT, 1)), total = roundTo(q.reduce((a, b) => a + b, 0), 1);
  const spread = r.pick([[55, 45], [50, 40], [45, 35]]), mdot = roundTo(total / (1.163 * (spread[0] - spread[1])), 1);
  return hs('Heizkörper auslegen', `Die ${firm} plant für einen Raum (Innentemperatur ${ti} °C, Normaußentemperatur ${ta} °C) einen neuen Heizkörper. Die Bauteile stehen in Anlage 1. Lüftungswärmeverluste werden hier nicht berechnet.`, [
    tableTask(10, 'Berechnen Sie die Transmissionswärmeverluste (Q = A · U · ΔT).', ['Bauteil', 'Wärmeverlust in W'], [...parts.map(([name], i) => [name, { a: q[i], unit: 'W', tol: 0.5 }]), ['Summe', { a: total, unit: 'W', tol: 1 }]],
      parts.map(([n, A, U], i) => `${n}: ${de(A, 1)} · ${de(U, 2)} · ${dT} = ${de(q[i], 1)} W`).join('; ') + `; Summe ${de(total, 1)} W.`),
    numberTask(`Berechnen Sie den Massenstrom bei ${spread[0]}/${spread[1]} °C (c = 1,163 Wh/(kg·K)).`, mdot, 'kg/h', `ṁ = ${de(total, 1)} W ÷ (1,163 · ${spread[0] - spread[1]}) ≈ ${de(mdot, 1)} kg/h.`, 6, 0.5),
    ch('Warum wird die Normleistung eines Heizkörpers bei niedrigeren Systemtemperaturen korrigiert?', ['Weil der Heizkörper bei kleinerer Übertemperatur weniger Wärme abgibt', 'Weil der Heizkörper bei niedrigen Temperaturen mehr Wärme abgibt', 'Weil sich das Wasser ausdehnt', 'Weil die Pumpe langsamer läuft'], 0, 'Die Wärmeabgabe hängt von der Übertemperatur ab; die Normleistung gilt für 75/65/20 °C.', 4),
    linesTask(5, 'Erklären Sie den hydraulischen Abgleich und nennen Sie einen Vorteil.', 2, [3, 'Jeder Heizkörper erhält durch Voreinstellung der Ventile genau den benötigten Volumenstrom.'], [2, 'Vorteil: gleichmäßige Wärme, geringere Pumpenleistung, keine Strömungsgeräusche, Energieeinsparung.'])
  ], [{ title: 'Bauteile', body: sheet(['Bauteil', 'Fläche', 'U-Wert'], parts.map(([n, A, U]) => [n, de(A, 1) + ' m²', de(U, 2) + ' W/(m²·K)'])) }]);
}

function shkTrinkwasser(r, firm) {
  const d = r.pick([[16, 12], [20, 16], [22, 20], [28, 25]]), L = r.step(8, 30, 1);
  const V = roundTo(Math.PI / 4 * (d[1] / 100) ** 2 * L * 10, 2);
  const liters = r.pick([150, 200, 300]), t1 = r.pick([10, 12]), t2 = 60, kwh = roundTo(liters * 1.163 * (t2 - t1) / 1000, 2);
  return hs('Trinkwasseranlage planen', `Die ${firm} plant eine Warmwasserleitung (Innendurchmesser ${d[1]} mm, Länge ${L} m) und einen Speicher mit ${liters} Litern.`, [
    numberTask('Berechnen Sie den Wasserinhalt der Leitung in Litern.', V, 'l', `V = π/4 · (${de(d[1] / 100, 2)} dm)² · ${L * 10} dm ≈ ${de(V, 2)} l.`, 6, 0.05),
    numberTask(`Wie viel Energie (kWh) braucht es, um den Speicher von ${t1} °C auf ${t2} °C zu erwärmen (c = 1,163 Wh/(kg·K))?`, kwh, 'kWh', `${liters} · 1,163 · ${t2 - t1} ÷ 1000 ≈ ${de(kwh, 2)} kWh.`, 6, 0.02),
    ch('Welche Temperatur muss am Austritt eines Trinkwassererwärmers in Großanlagen ständig eingehalten werden?', ['mindestens 60 °C', '40 °C', '50 °C', '90 °C'], 0, 'DVGW W 551: mindestens 60 °C am Austritt, Zirkulation höchstens 5 K weniger.', 3),
    matchTask('Ordnen Sie die Rohrwerkstoffe zu.', ['Kupfer', 'Edelstahl', 'PE-X', 'Verzinkter Stahl'], ['Press- oder Lötverbindungen, hygienisch geeignet', 'Pressverbindungen, korrosionsbeständig', 'Kunststoff, flexibel, Pressfittings', 'Für Warmwasser nicht mehr geeignet (Korrosion)'], [0, 1, 2, 3], 'Werkstoffauswahl nach DIN 1988 und DIN EN 806.', 5),
    orderTask('Bringen Sie die Schritte bis zur Übergabe in die richtige Reihenfolge.', ['Spülen der Anlage', 'Dichtheitsprüfung', 'Einweisung des Betreibers', 'Inbetriebnahme mit Protokoll'], [2, 1, 4, 3], 'Dichtheitsprüfung, Spülen, Inbetriebnahme, Einweisung.', 5)
  ]);
}

function shkAbwasser(r, firm) {
  const L = r.step(6, 24, 0.5), g = r.pick([0.5, 1, 1.5, 2]), h = roundTo(L * g, 1);
  const pipes = r.int(3, 6), pricePipe = r.step(6, 18, 0.5), fittings = r.int(4, 10), priceFit = r.step(2, 9, 0.5);
  const cost = roundTo(pipes * pricePipe + fittings * priceFit);
  return hs('Abwasserleitung planen', `Die ${firm} verlegt eine Grundleitung DN 110 mit ${de(L, 1)} m Länge und ${de(g, 1)} % Gefälle.`, [
    numberTask('Berechnen Sie den Höhenunterschied in cm.', h, 'cm', `${de(L, 1)} m · ${de(g, 1)} cm/m = ${de(h, 1)} cm.`, 5, 0.1),
    numberTask(`Material: ${pipes} KG-Rohre zu je ${euro(pricePipe)} und ${fittings} Formteile zu je ${euro(priceFit)}. Wie hoch ist der Materialpreis netto?`, cost, '€', `${pipes} · ${euro(pricePipe)} + ${fittings} · ${euro(priceFit)} = ${euro(cost)}.`, 7, 0.01),
    ch('Welche Mindest-Sperrwasserhöhe hat ein Geruchsverschluss in der Regel?', ['50 mm', '10 mm', '200 mm', '5 mm'], 0, 'Geruchsverschlüsse haben meist 50 mm Sperrwasserhöhe (Bodenabläufe teils 50, Regenwasser 100).', 4),
    matchTask('Ordnen Sie die Rohre zu.', ['KG-Rohr (orange-braun)', 'HT-Rohr (grau)', 'Schallschutzrohr'], ['Erdverlegt, Grundleitung', 'Im Gebäude, heißwasserbeständig', 'Fallleitungen in Wohnbereichen mit Schallanforderung'], [0, 1, 2], 'Kanalgrundrohr, Hochtemperaturrohr, mineralverstärkte Schallschutzrohre.', 4),
    linesTask(5, 'Warum muss eine Fallleitung über Dach entlüftet werden?', 2, [3, 'Druckausgleich: verhindert Leersaugen der Geruchsverschlüsse.'], [2, 'Abführen von Kanalgasen über Dach, gleichmäßiger Abfluss.'])
  ]);
}

function shkAuftrag(r, firm) {
  const material = r.step(800, 4500, 10), hours = r.step(6, 24, 0.5), rate = r.pick([62, 68, 72, 78]), mz = r.pick([10, 15, 20]);
  const labor = roundTo(hours * rate), mat = roundTo(material * (1 + mz / 100)), net = roundTo(labor + mat), vat = roundTo(net * 0.19);
  return hs('Kundenauftrag kalkulieren und abschließen', `Die ${firm} tauscht bei einem Privatkunden eine Badausstattung. Materialeinsatz ${euro(material)} netto, Materialzuschlag ${mz} %, Arbeitszeit ${de(hours, 1)} h, Stundenverrechnungssatz ${euro(rate)}.`, [
    tableTask(12, 'Erstellen Sie die Kalkulation.', ['Position', 'Betrag'], [['Lohnkosten', money(labor)], ['Material mit Zuschlag', money(mat)], ['Nettobetrag', money(net)], ['+ 19 % USt', money(vat)], ['Rechnungsbetrag', money(net + vat)]],
      `${de(hours, 1)} · ${euro(rate)} = ${euro(labor)}; ${euro(material)} + ${mz} % = ${euro(mat)}; netto ${euro(net)}; USt ${euro(vat)}; brutto ${euro(net + vat)}.`),
    ch('Was bewirkt die Abnahme beim Werkvertrag?', ['Die Gewährleistungsfrist beginnt und die Vergütung wird fällig', 'Der Kunde verliert alle Rechte', 'Der Betrieb muss neu anbieten', 'Nichts'], 0, '§§ 640, 641 BGB: Abnahme, Fälligkeit und Beginn der Verjährung.', 4),
    ch('Wie lange verjähren Mängelansprüche bei Arbeiten an einem Bauwerk (BGB-Werkvertrag)?', ['5 Jahre', '2 Jahre', '6 Monate', '30 Jahre'], 0, '§ 634a BGB: 5 Jahre bei Bauwerken.', 4),
    linesTask(5, 'Nennen Sie zwei Inhalte der Einweisung des Kunden bei der Übergabe.', 2, [3, 'Bedienung und Pflege (Armaturen, Reinigung, Absperrungen).'], [2, 'Übergabe von Unterlagen (Bedienungsanleitungen, Wartungshinweise, Protokolle).'])
  ]);
}

const shkSource = 'https://www.gesetze-im-internet.de/shkamausbv/';
const shkSet = {
  id: 'shk-ap-satz', stage: 'Teil 2', minutes: 150, occupationId: '210715',
  title: 'Arbeitsplanung – Prüfungssatz',
  summary: 'Vier Aufgaben zu je 25 Punkten: Heizkörperauslegung, Trinkwasser, Abwasser, Auftragskalkulation.',
  realistic: 'Wie im Prüfungsbereich „Arbeitsplanung“: Kundenauftrag planen, Anlagenteile auslegen und kalkulieren, 150 Minuten.',
  source: shkSource,
  build: r => { const firm = r.pick(shkFirms); return [shkHeizlast(r, firm), shkTrinkwasser(r, firm), shkAbwasser(r, firm), shkAuftrag(r, firm)]; }
};

// Kfz: Diagnosetechnik --------------------------------------------------------------------------------
const kfzFirms = [['im Autohaus Becker', 'Im Autohaus Becker'], ['in der Kfz-Werkstatt Sommer', 'In der Kfz-Werkstatt Sommer'], ['bei Autoservice Jung', 'Bei Autoservice Jung']];

function kfzElektrik(r, firm) {
  const C = r.pick([60, 70, 80, 95]), mA = r.pick([30, 50, 80, 120]), days = roundTo(C * 0.5 / (mA / 1000) / 24, 1);
  const P = r.pick([21, 55, 60]), I = roundTo(P / 12, 2);
  const can = r.pick([60, 120, 40]);
  const drop = r.step(0.05, 0.6, 0.05);
  return hs('Bordnetz prüfen', `Ein Kunde meldet ${firm[0]}, dass sein Fahrzeug nach einigen Tagen Standzeit nicht mehr anspringt. Die Batterie hat ${C} Ah. Gemessen wird ein Ruhestrom von ${mA} mA.`, [
    numberTask('Nach wie vielen Tagen ist die Batterie bei diesem Ruhestrom zur Hälfte entladen?', days, 'Tage', `0,5 · ${C} Ah ÷ ${de(mA / 1000, 3)} A ÷ 24 h ≈ ${de(days, 1)} Tage.`, 6, 0.2),
    numberTask(`Welchen Strom nimmt eine ${P}-W-Lampe bei 12 V auf?`, I, 'A', `I = P ÷ U = ${P} ÷ 12 ≈ ${de(I, 2)} A.`, 4, 0.02),
    { ...choice(`Zwischen CAN-High und CAN-Low werden bei ausgeschalteter Zündung ${can} Ω gemessen. Was bedeutet das?`, ['Beide Abschlusswiderstände (2 × 120 Ω) sind in Ordnung', 'Ein Abschlusswiderstand fehlt oder die Leitung ist unterbrochen', 'Es liegt ein zusätzlicher Widerstand oder Kurzschluss vor'], can === 60 ? 0 : can === 120 ? 1 : 2,
      '2 × 120 Ω parallel = 60 Ω. 120 Ω: ein Abschluss fehlt bzw. Unterbrechung. Deutlich weniger: Nebenschluss.'), points: 5, keepOrder: true },
    { ...choice(`Am Massekabel des Anlassers wird beim Starten ein Spannungsfall von ${de(drop, 2)} V gemessen (zulässig höchstens 0,2 V). Beurteilung?`, ['In Ordnung', 'Übergangswiderstand zu hoch, Masseverbindung prüfen'], drop <= 0.2 ? 0 : 1, 'Spannungsfallmessung unter Last zeigt Übergangswiderstände.'), points: 4, keepOrder: true },
    orderTask('Bringen Sie die Schritte der Ruhestrommessung in die richtige Reihenfolge.', ['Messgerät in Reihe zwischen Minuspol und Massekabel schalten', 'Fahrzeug verriegeln und Steuergeräte einschlafen lassen', 'Sicherungen nacheinander ziehen und Stromabfall beobachten', 'Zündung aus, Verbraucher aus'], [2, 3, 4, 1], 'Zündung aus, Messgerät einschleifen, Ruhephase abwarten, dann Sicherungen ziehen.', 6)
  ]);
}

function kfzSensor(r, firm) {
  const table = [[-20, 15000], [0, 5800], [20, 2500], [40, 1150], [60, 600], [80, 330], [100, 190]];
  const pickRow = r.pick(table.slice(2));
  const values = [0, 1, 2].map(() => { const row = r.pick(table); const ok = r.chance(0.6); return { t: row[0], R: ok ? row[1] : Math.round(row[1] * r.pick([0.3, 2.5])), ok }; });
  return hs('Sensoren diagnostizieren', `${firm[1]} meldet ein Fahrzeug den Fehler „Kühlmitteltemperatursensor unplausibel“. Der Sensor ist ein NTC. Die Kennlinie steht in Anlage 1.`, [
    numberTask(`Der Sensor hat ${de(pickRow[1])} Ω. Welche Temperatur liegt laut Kennlinie an (°C)?`, pickRow[0], '°C', `Laut Tabelle entsprechen ${de(pickRow[1])} Ω etwa ${pickRow[0]} °C.`, 5, 0),
    tableTask(8, 'Beurteilen Sie die Messwerte (Toleranz ±20 % zur Kennlinie).', ['Temperatur (Thermometer)', 'Widerstand gemessen', 'Ergebnis'], values.map(v => [`${v.t} °C`, de(v.R) + ' Ω', io(v.ok)]),
      values.map(v => `${v.t} °C: Soll ${de(table.find(x => x[0] === v.t)[1])} Ω, gemessen ${de(v.R)} Ω → ${v.ok ? 'i. O.' : 'n. i. O.'}`).join('. ') + '.'),
    matchTask('Ordnen Sie die Sensoren zu.', ['NTC', 'Hall-Sensor', 'Lambdasonde (Sprungsonde)', 'Luftmassenmesser (Heißfilm)'], ['Widerstand sinkt bei steigender Temperatur', 'Erfasst Drehzahl/Position auch bei Stillstand, digitales Signal', 'Sauerstoffgehalt im Abgas, Spannungssprung um λ = 1', 'Angesaugte Luftmasse über Kühlung eines beheizten Elements'], [0, 1, 2, 3], 'Wirkprinzipien typischer Kfz-Sensoren.', 6),
    orderTask('Bringen Sie die Schritte der Diagnose in die richtige Reihenfolge.', ['Fehlerspeicher auslesen und Istwerte prüfen', 'Kundenbeanstandung aufnehmen', 'Sensor, Stecker und Leitungen messen', 'Fehler beheben, Fehlerspeicher löschen, Probefahrt'], [2, 1, 3, 4], 'Beanstandung, Fehlerspeicher/Istwerte, gezielte Messung, Reparatur mit Kontrolle.', 6)
  ], [{ title: 'NTC-Kennlinie', body: sheet(['Temperatur', 'Widerstand'], table.map(([t, R]) => [`${t} °C`, de(R) + ' Ω'])) }]);
}

function kfzMotor(r, firm) {
  const d = r.pick([75, 79.5, 81, 82.5, 86]), s = r.pick([80.5, 84, 86.4, 90]), z = r.pick([3, 4]), eps = r.pick([10, 10.5, 11, 12]);
  const vh = roundTo(Math.PI / 4 * (d / 10) ** 2 * (s / 10), 1), VH = roundTo(vh * z, 0), vc = roundTo(vh / (eps - 1), 1);
  const comp = Array.from({ length: z }, () => roundTo(r.step(10, 13, 0.5), 1));
  if (r.chance(0.6)) comp[r.int(0, z - 1)] = roundTo(Math.max(...comp) - r.pick([2.5, 3, 4]), 1);
  const max = Math.max(...comp);
  return hs('Motor prüfen', `${firm[1]} wird ein ${z}-Zylinder-Ottomotor (Bohrung ${de(d, 1)} mm, Hub ${de(s, 1)} mm, ε = ${de(eps, 1)} : 1) wegen unrunden Laufs geprüft.`, [
    tableTask(10, 'Berechnen Sie die Motordaten.', ['Größe', 'Ergebnis'], [['Hubraum je Zylinder Vh (cm³)', { a: vh, tol: 0.5 }], ['Gesamthubraum VH (cm³)', { a: VH, tol: 2 }], ['Verdichtungsraum Vc (cm³)', { a: vc, tol: 0.2 }]],
      `Vh = π/4 · ${de(d / 10, 2)}² · ${de(s / 10, 2)} ≈ ${de(vh, 1)} cm³; VH ≈ ${de(VH)} cm³; Vc = Vh ÷ (ε − 1) ≈ ${de(vc, 1)} cm³.`),
    tableTask(8, 'Beurteilen Sie den Kompressionsdruck (zulässige Abweichung höchstens 2 bar zum höchsten Wert).', ['Zylinder', 'Druck', 'Ergebnis'], comp.map((c, i) => [`Zylinder ${i + 1}`, de(c, 1) + ' bar', io(max - c <= 2)]),
      `Höchster Wert ${de(max, 1)} bar; ` + comp.map((c, i) => `Z${i + 1}: Abweichung ${de(max - c, 1)} bar`).join(', ') + '.'),
    ch('Ein Zylinder hat zu wenig Kompression. Nach Einspritzen von etwas Öl steigt der Wert deutlich. Was ist die wahrscheinliche Ursache?', ['Verschlissene Kolbenringe oder Zylinderlaufbahn', 'Undichtes Auslassventil', 'Defekte Zylinderkopfdichtung zum Kühlkanal', 'Falscher Zündzeitpunkt'], 0, 'Öl dichtet Ringe kurzzeitig ab. Bleibt der Wert niedrig, sind eher Ventile oder Dichtung undicht (Druckverlusttest).', 4),
    linesTask(3, 'Nennen Sie eine weitere Prüfmethode, um die Ursache genauer einzugrenzen.', 1, [3, 'Druckverlusttest: Luft entweicht hörbar am Ansaug/Auspuff (Ventile), Öleinfüllstutzen (Ringe) oder im Kühlsystem (Kopfdichtung).'])
  ]);
}

function kfzFahrwerk(r, firm) {
  const left = r.step(2.0, 4.5, 0.1), right = roundTo(left * r.pick([0.95, 0.85, 0.78, 0.7]), 1);
  const diff = roundTo((Math.max(left, right) - Math.min(left, right)) / Math.max(left, right) * 100, 1);
  const tyre = r.pick([['205/55 R16 91V', 205, 55, 16, 91, 'V'], ['225/45 R17 94W', 225, 45, 17, 94, 'W'], ['195/65 R15 91H', 195, 65, 15, 91, 'H']]);
  const flank = roundTo(tyre[1] * tyre[2] / 100, 1);
  return hs('Bremse und Fahrwerk prüfen', `Auf dem Rollenprüfstand ${firm[0]} werden an der Vorderachse Bremskräfte von ${de(left, 1)} kN (links) und ${de(right, 1)} kN (rechts) gemessen. Am Fahrzeug sind Reifen ${tyre[0]} montiert.`, [
    calcTask(8, 'Berechnen Sie die Bremskraftdifferenz in Prozent (bezogen auf den höheren Wert) und beurteilen Sie sie (zulässig höchstens 25 %).', [{ label: 'Differenz', a: diff, unit: '%', tol: 0.2 }],
      `(${de(Math.max(left, right), 1)} − ${de(Math.min(left, right), 1)}) ÷ ${de(Math.max(left, right), 1)} · 100 ≈ ${de(diff, 1)} % → ${diff <= 25 ? 'zulässig' : 'nicht zulässig, Ursache suchen'}.`),
    numberTask('Berechnen Sie die Flankenhöhe des Reifens in mm.', flank, 'mm', `${tyre[1]} mm · ${tyre[2]} % = ${de(flank, 1)} mm.`, 4, 0.1),
    matchTask(`Ordnen Sie die Angaben von ${tyre[0]} zu.`, [String(tyre[1]), 'R', String(tyre[4]), tyre[5]], ['Reifenbreite in mm', 'Radialbauweise', 'Lastindex', 'Geschwindigkeitsindex'], [0, 1, 2, 3], `${tyre[1]} Breite, ${tyre[2]} Querschnittsverhältnis, R Radial, ${tyre[3]} Zoll Felge, ${tyre[4]} Lastindex, ${tyre[5]} Geschwindigkeitssymbol.`, 6),
    ch('Warum muss Bremsflüssigkeit regelmäßig gewechselt werden?', ['Sie ist hygroskopisch, der Siedepunkt sinkt durch Wasseraufnahme', 'Sie verdunstet vollständig', 'Sie wird mit der Zeit dicker und bremst stärker', 'Sie färbt sich und sieht schlecht aus'], 0, 'Wasser senkt den Nasssiedepunkt; Dampfblasen führen zu Bremsversagen.', 4),
    linesTask(3, 'Nennen Sie eine Arbeit, die nach einer Achsvermessung bei Fahrzeugen mit Fahrerassistenzsystemen nötig sein kann.', 1, [3, 'Kalibrierung der Frontkamera bzw. des Radarsensors (ADAS) nach Herstellervorgabe.'])
  ]);
}

const kfzSource = 'https://www.gesetze-im-internet.de/kfzmechaausbv_2013/';
const kfzSet = {
  id: 'kfz-diag-satz', stage: 'Teil 2', minutes: 120, occupationId: 'nh324578',
  title: 'Diagnosetechnik – Prüfungssatz',
  summary: 'Vier Aufgaben zu je 25 Punkten: Bordnetz und CAN, Sensoren, Motor, Bremse und Fahrwerk. Bei jedem Durchgang neue Werte.',
  realistic: 'Wie im Prüfungsbereich „Diagnosetechnik“: Fehler am Fahrzeug systematisch eingrenzen, Messwerte beurteilen und berechnen, 120 Minuten.',
  source: kfzSource,
  build: r => { const firm = r.pick(kfzFirms); return [kfzElektrik(r, firm), kfzSensor(r, firm), kfzMotor(r, firm), kfzFahrwerk(r, firm)]; }
};
