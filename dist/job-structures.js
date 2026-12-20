// Real exam structures for frequent non-IT Ausbildungen: areas, weights, times, pass rules, oral supplement.
// Each job also gets an exam profile with its randomised Prüfungssätze and the WiSo set.
// Used by the result calculator (calcStructure) and by the Prüfungstraining section on the job page.
const law = slug => `https://www.gesetze-im-internet.de/${slug}/`;
const jobArea = (id, label, weight, part, form, extra = {}) => ({ id, label, weight, part, form, exams: [], ...extra });
const wisoArea = (weight, part = 2, oral = true) => jobArea('wiso', 'Wirtschafts- und Sozialkunde', weight, part, 'schriftlich, 60 Minuten', { written: true, oral, exams: ['wiso-beruf'] });

const indMetLike = (title, source, written) => ({
  title, source,
  areas: [
    jobArea('t1', 'Teil 1: Komplexe Arbeitsaufgabe mit schriftlichen Aufgabenstellungen', 40, 1, 'praktisch bis 8 Stunden, schriftlich bis 90 Minuten'),
    jobArea('auftrag', 'Arbeitsauftrag', 30, 2, 'betrieblicher Auftrag (18 h) oder praktische Aufgabe (6 h), Fachgespräch bis 30 bzw. 20 Minuten'),
    ...written.map(([id, label, exams]) => jobArea(id, label, 12, 2, 'schriftlich, 120 Minuten', { written: true, oral: true, exams })),
    wisoArea(6)
  ],
  rules: { skipPart2: true, mustPass: ['auftrag'], groupAvg: { ids: [written[0][0], written[1][0], 'wiso'], label: 'Schriftliche Bereiche von Teil 2 zusammen (gewichtet) mindestens ausreichend' }, groupPassing: { ids: [written[0][0], written[1][0], 'wiso'], n: 2, label: 'Mindestens 2 der 3 schriftlichen Bereiche von Teil 2 mindestens ausreichend' } },
  oralNote: 'Mündliche Ergänzungsprüfung: etwa 15 Minuten in einem schriftlichen Bereich von Teil 2, Gewichtung 2:1.',
  note: 'Teil 1 zählt 40 %, Teil 2 60 % (darin Arbeitsauftrag 50 %, die beiden schriftlichen Bereiche je 20 %, WiSo 10 %).'
});
const handwerkLike = (title, source, t1, auftrag, written) => ({
  title, source,
  areas: [
    jobArea('t1', 'Teil 1: ' + t1[0], t1[1], 1, t1[2]),
    jobArea('auftrag', 'Kundenauftrag', auftrag[0], 2, auftrag[1]),
    ...written.map(([id, label, weight, form, exams]) => jobArea(id, label, weight, 2, form, { written: true, oral: true, exams })),
    wisoArea(10)
  ],
  rules: { mustPass: ['auftrag'], groupPassing: { ids: [...written.map(w => w[0]), 'wiso'], n: 2, label: 'Mindestens 2 der übrigen Bereiche von Teil 2 mindestens ausreichend' } },
  oralNote: 'Mündliche Ergänzungsprüfung: etwa 15 Minuten in einem schriftlichen Bereich von Teil 2, Gewichtung 2:1.'
});

const metallWritten = [['afa', 'Auftrags- und Funktionsanalyse', ['metall-afa-satz']], ['ft', 'Fertigungstechnik', ['metall-ft-satz']]];
const elektroWritten = [['se', 'Systementwurf', ['elektro-se-satz']], ['fsa', 'Funktions- und Systemanalyse', ['elektro-fsa-satz']]];

const jobStructures = new Map([
  ['indust24', {
    title: 'Industriekaufmann/Industriekauffrau (ab 2024)', source: law('indkflausbv'),
    areas: [
      jobArea('t1', 'Teil 1: Leistungserstellung, Logistik, Beschaffung und Buchhaltung', 25, 1, 'schriftlich, 90 Minuten', { written: true, exams: ['indkfm-t1-satz'] }),
      jobArea('mvp', 'Marketing, Vertrieb, Personalwesen und kaufmännische Steuerung', 35, 2, 'schriftlich, 150 Minuten', { written: true, oral: true }),
      jobArea('fach', 'Fachaufgabe im Einsatzgebiet', 30, 2, 'Report, Präsentation bis 10 Minuten und Fachgespräch, zusammen etwa 30 Minuten'),
      wisoArea(10)
    ],
    rules: { part2Passing: 2 },
    oralNote: 'Mündliche Ergänzungsprüfung: etwa 15 Minuten in „Marketing, Vertrieb, Personalwesen …“ oder WiSo, Gewichtung 2:1.'
  }],
  ['100815', {
    title: 'Kaufmann/Kauffrau im Einzelhandel', source: law('verkehkflausbv'),
    areas: [
      jobArea('vw', 'Teil 1: Verkauf und Werbemaßnahmen', 15, 1, 'schriftlich, 90 Minuten', { written: true, exams: ['handel-verkauf-satz'] }),
      jobArea('wwk', 'Teil 1: Warenwirtschaft und Kalkulation', 10, 1, 'schriftlich, 60 Minuten', { written: true, exams: ['handel-wwk-satz'] }),
      jobArea('wiso', 'Teil 1: Wirtschafts- und Sozialkunde', 10, 1, 'schriftlich, 60 Minuten', { written: true, exams: ['wiso-beruf'] }),
      jobArea('gp', 'Geschäftsprozesse im Einzelhandel', 25, 2, 'schriftlich, 120 Minuten', { written: true, oral: true, exams: ['handel-gp-satz'] }),
      jobArea('fg', 'Fachgespräch in der Wahlqualifikation', 40, 2, 'fallbezogenes Fachgespräch bis 20 Minuten, 15 Minuten Vorbereitung')
    ],
    rules: { skipPart2: true, skipUngenuegend: true, mustPass: ['gp', 'fg'] },
    oralNote: 'Mündliche Ergänzungsprüfung: etwa 15 Minuten nur in Geschäftsprozesse im Einzelhandel, Gewichtung 2:1.',
    note: 'Die drei Bereiche aus Teil 1 entsprechen der Prüfung zum Verkäufer bzw. zur Verkäuferin.'
  }],
  ['110815', {
    title: 'Verkäufer/Verkäuferin', source: law('verkehkflausbv'),
    areas: [
      jobArea('vw', 'Verkauf und Werbemaßnahmen', 25, 2, 'schriftlich, 90 Minuten', { written: true, oral: true, exams: ['handel-verkauf-satz'] }),
      jobArea('wwk', 'Warenwirtschaft und Kalkulation', 15, 2, 'schriftlich, 60 Minuten', { written: true, oral: true, exams: ['handel-wwk-satz'] }),
      wisoArea(10),
      jobArea('fg', 'Fachgespräch in der Wahlqualifikation', 50, 2, 'fallbezogenes Fachgespräch bis 20 Minuten, 15 Minuten Vorbereitung')
    ],
    rules: { single: true, mustPass: ['fg'], groupPassing: { ids: ['vw', 'wwk', 'wiso'], n: 2, label: 'Mindestens 2 weitere Bereiche mindestens ausreichend' } },
    oralNote: 'Mündliche Ergänzungsprüfung: etwa 15 Minuten in einem der drei schriftlichen Bereiche, Gewichtung 2:1.'
  }],
  ['87930', {
    title: 'Kaufmann/Kauffrau für Groß- und Außenhandelsmanagement', source: law('guamkflausbv'),
    areas: [
      jobArea('t1', 'Teil 1: Organisieren des Warensortiments und von Dienstleistungen', 25, 1, 'schriftlich, 90 Minuten', { written: true, exams: ['gah-t1-satz'] }),
      jobArea('ks', 'Kaufmännische Steuerung von Geschäftsprozessen', 15, 2, 'schriftlich, 60 Minuten', { written: true, oral: true }),
      jobArea('po', 'Prozessorientierte Organisation von Großhandelsgeschäften (bzw. Außenhandel)', 30, 2, 'schriftlich, 120 Minuten', { written: true, oral: true }),
      jobArea('fg', 'Fallbezogenes Fachgespräch', 20, 2, 'Fachgespräch etwa 30 Minuten'),
      wisoArea(10)
    ],
    rules: { part2Passing: 3 },
    oralNote: 'Mündliche Ergänzungsprüfung: etwa 15 Minuten in einem schriftlichen Bereich von Teil 2 (nicht im Fachgespräch), Gewichtung 2:1.'
  }],
  ['006989', {
    title: 'Bankkaufmann/Bankkauffrau (ab 2020)', source: law('bankkflausbv'),
    areas: [
      jobArea('t1', 'Teil 1: Konten führen und Anschaffungen finanzieren', 20, 1, 'schriftlich, 90 Minuten', { written: true, exams: ['bank-t1-satz'] }),
      jobArea('va', 'Vermögen aufbauen und Risiken absichern', 20, 2, 'schriftlich, 90 Minuten', { written: true, oral: true }),
      jobArea('fv', 'Finanzierungsvorhaben begleiten', 20, 2, 'schriftlich, 90 Minuten', { written: true, oral: true }),
      jobArea('kb', 'Kunden beraten', 30, 2, 'Kundenberatungsgespräch etwa 30 Minuten mit Vorbereitung'),
      wisoArea(10)
    ],
    rules: { part2Passing: 3 },
    oralNote: 'Mündliche Ergänzungsprüfung: etwa 15 Minuten in einem der beiden schriftlichen Bereiche von Teil 2 oder WiSo, Gewichtung 2:1.'
  }],
  ['261016', {
    title: 'Kaufmann/Kauffrau im E-Commerce', source: law('ecomkflausbv'),
    areas: [
      jobArea('t1', 'Teil 1: Sortimentsbewirtschaftung und Vertragsanbahnung', 25, 1, 'schriftlich, 90 Minuten', { written: true }),
      jobArea('gp', 'Geschäftsprozesse im E-Commerce', 30, 2, 'schriftlich, 120 Minuten', { written: true, oral: true }),
      jobArea('kk', 'Kundenkommunikation im E-Commerce', 15, 2, 'schriftlich, 60 Minuten', { written: true, oral: true }),
      jobArea('fg', 'Fachgespräch zu einem projektbezogenen Prozess', 20, 2, 'Fachgespräch bis 20 Minuten, Report vorher einreichen'),
      wisoArea(10)
    ],
    rules: { part2Passing: 3 },
    oralNote: 'Mündliche Ergänzungsprüfung: etwa 15 Minuten in Geschäftsprozesse, Kundenkommunikation oder WiSo, Gewichtung 2:1.'
  }],
  ['nh324578', {
    title: 'Kraftfahrzeugmechatroniker/-in', source: law('kfzmechaausbv_2013'),
    areas: [
      jobArea('t1', 'Teil 1: Durchführen von Wartungs- und Instandhaltungsarbeiten (Serviceauftrag)', 35, 1, 'Arbeitsaufgabe etwa 3 Stunden mit Gespräch, schriftlich 120 Minuten'),
      jobArea('auftrag', 'Kundenauftrag', 35, 2, 'Arbeitsaufgaben bis 300 Minuten, situatives Fachgespräch bis 20 Minuten'),
      jobArea('kit', 'Kraftfahrzeug- und Instandhaltungstechnik', 10, 2, 'schriftlich, 120 Minuten', { written: true, oral: true }),
      jobArea('diag', 'Diagnosetechnik', 10, 2, 'schriftlich, 120 Minuten', { written: true, oral: true, exams: ['kfz-diag-satz'] }),
      wisoArea(10)
    ],
    rules: { mustPass: ['auftrag'], groupPassing: { ids: ['kit', 'diag', 'wiso'], n: 2, label: 'Mindestens 2 der übrigen Bereiche von Teil 2 mindestens ausreichend' } },
    oralNote: 'Mündliche Ergänzungsprüfung: etwa 15 Minuten in einem schriftlichen Bereich von Teil 2, Gewichtung 2:1.'
  }],
  ['xsw478', handwerkLike('Elektroniker/-in (Handwerk, ab 2021)', law('elekausbv_2021'),
    ['Elektrotechnische Anlagen und Betriebsmittel', 30, 'Arbeitsaufgabe 8 Stunden, schriftlich 120 Minuten'],
    [36, 'betrieblicher Kundenauftrag bzw. Arbeitsaufgabe mit Fachgespräch, insgesamt 16 Stunden'],
    [['se', 'Systementwurf', 12, 'schriftlich, 120 Minuten', ['elektro-se-satz']], ['fsa', 'Funktions- und Systemanalyse', 12, 'schriftlich, 120 Minuten', ['elektro-fsa-satz']]])],
  ['210715', handwerkLike('Anlagenmechaniker/-in für Sanitär-, Heizungs- und Klimatechnik', law('shkamausbv'),
    ['Installieren versorgungstechnischer Anlagen', 30, 'Arbeitsaufgabe 7 Stunden, schriftlich 60 Minuten'],
    [35, 'Arbeitsaufgabe 15 Stunden mit Fachgespräch'],
    [['ap', 'Arbeitsplanung', 15, 'schriftlich, 150 Minuten', ['shk-ap-satz']], ['sa', 'Systemanalyse und Instandhaltung', 10, 'schriftlich, 90 Minuten', []]])],
  ['89787i6u', {
    title: 'Fachkraft für Lagerlogistik (Verordnung 2004)', source: law('lwlogausbv'),
    areas: [
      jobArea('pa1', 'Praktische Arbeitsaufgabe 1', 25, 2, 'zwei Aufgaben zusammen bis 5 Stunden, je mit Fachgespräch'),
      jobArea('pa2', 'Praktische Arbeitsaufgabe 2', 25, 2, 'siehe Arbeitsaufgabe 1'),
      jobArea('pl', 'Prozesse der Lagerlogistik', 25, 2, 'schriftlich, 150 Minuten', { written: true, oral: true, exams: ['lager-prozesse-satz'] }),
      jobArea('gu', 'Rationeller und qualitätssichernder Güterumschlag', 15, 2, 'schriftlich, 90 Minuten', { written: true, oral: true }),
      wisoArea(10)
    ],
    rules: { single: true, groupAvg: [{ ids: ['pa1', 'pa2'], label: 'Praktische Arbeitsaufgaben zusammen mindestens ausreichend' }, { ids: ['pl', 'gu', 'wiso'], label: 'Schriftliche Bereiche zusammen (gewichtet) mindestens ausreichend' }], groupPassing: { ids: ['pl', 'gu', 'wiso'], n: 2, label: 'Mindestens 2 schriftliche Bereiche mindestens ausreichend' } },
    oralNote: 'Mündliche Ergänzungsprüfung: etwa 15 Minuten in einem mangelhaften schriftlichen Bereich, Gewichtung 2:1.',
    note: 'Für Ausbildungen, die nach einer neuen Verordnung beginnen, kann die Struktur abweichen. Prüfe das bei deiner IHK.'
  }],
  ['n233444', {
    title: 'Medizinischer Fachangestellter/Medizinische Fachangestellte', source: law('medfangausbv'),
    areas: [
      jobArea('prax', 'Praktischer Teil: komplexe Aufgabe mit Fachgespräch', 50, 2, 'bis 75 Minuten Aufgabe und bis 15 Minuten Fachgespräch'),
      jobArea('ba', 'Behandlungsassistenz', 20, 2, 'schriftlich, 120 Minuten', { written: true, oral: true }),
      jobArea('bo', 'Betriebsorganisation und -verwaltung', 20, 2, 'schriftlich, 120 Minuten', { written: true, oral: true }),
      wisoArea(10)
    ],
    rules: { noTotal: true, single: true, skipUngenuegend: true, mustPass: ['prax'], groupAvg: { ids: ['ba', 'bo', 'wiso'], label: 'Schriftlicher Teil (40 : 40 : 20) mindestens ausreichend' }, groupPassing: { ids: ['ba', 'bo', 'wiso'], n: 2, label: 'Mindestens 2 schriftliche Bereiche mindestens ausreichend' }, noneBelow30: ['ba', 'bo', 'wiso'] },
    oralNote: 'Mündliche Ergänzungsprüfung: bis 15 Minuten in einem mangelhaften schriftlichen Bereich, Gewichtung 2:1.',
    note: 'Prüfung der Ärztekammer. Praktischer und schriftlicher Teil müssen jeweils bestanden sein; das Gesamtergebnis oben ist nur ein Richtwert.'
  }],
  ['koch22', {
    title: 'Koch/Köchin (ab 2022)', source: law('kochausbv_2022'),
    areas: [
      jobArea('t1', 'Teil 1: Zubereiten von einfachen Speisen und Gerichten', 25, 1, 'schriftlich 60 Minuten, praktisch 4 Stunden mit Fachgespräch bis 15 Minuten'),
      jobArea('menu', 'Planen, Zubereiten und Präsentieren eines Drei-Gänge-Menüs', 35, 2, 'Arbeitsablaufplan und praktische Aufgabe, insgesamt 6 Stunden, Fachgespräch bis 15 Minuten'),
      jobArea('plw', 'Produkte, Lagerhaltung und Warenwirtschaft', 15, 2, 'schriftlich, 90 Minuten', { written: true, oral: true }),
      jobArea('tgt', 'Technologie, Gästeinformation und Arbeiten im Team', 15, 2, 'schriftlich, 90 Minuten', { written: true, oral: true }),
      wisoArea(10)
    ],
    rules: { part2Passing: 3 },
    oralNote: 'Mündliche Ergänzungsprüfung: etwa 15 Minuten in einem der drei schriftlichen Bereiche von Teil 2, Gewichtung 2:1.'
  }]
]);
for (const id of ['658658', '782319', '121214']) jobStructures.set(id, indMetLike('Industrielle Metallberufe (Industrie-, Zerspanungs-, Konstruktionsmechaniker/-in)', law('indmetausbv_2007'), metallWritten));
for (const id of ['544554', '655665', '753159', '147852', '212121']) jobStructures.set(id, { ...indMetLike('Industrielle Elektroberufe (Elektroniker/-in für Betriebstechnik, Automatisierungstechnik u. a.)', null, elektroWritten), note: 'Teil 1 zählt 40 %, Teil 2 60 % (darin Arbeitsauftrag 50 %, Systementwurf und Funktions- und Systemanalyse je 20 %, WiSo 10 %).' });
for (const [id, structure] of jobStructures) Object.assign(structure, { id: 'job-' + id });

// Exam sets on the job page. Jobs without own sets still get the WiSo set and the calculator.
const jobExamSets = new Map([
  ['indust24', [indT1Set]], ['100815', [handelVerkaufSet, handelWwkSet, handelGpSet]], ['110815', [handelVerkaufSet, handelWwkSet]],
  ['87930', [gahT1Set]], ['006989', [bankT1Set]], ['nh324578', [kfzSet]], ['xsw478', [elektroSeSet, elektroFsaSet]], ['210715', [shkSet]],
  ['89787i6u', [lagerSet]], ['786uz879', [lagerSet]],
  ...['658658', '782319', '121214'].map(id => [id, [metallAfaSet, metallFtSet]]),
  ...['544554', '655665', '753159', '147852', '212121'].map(id => [id, [elektroSeSet, elektroFsaSet]]),
  ['261016', []], ['n233444', []], ['koch22', []]
]);
for (const [id, sets] of jobExamSets) {
  if (occupationExamProfiles.has(id)) continue;
  const structure = jobStructures.get(id);
  occupationExamProfiles.set(id, {
    description: sets.length
      ? 'Prüfungssätze mit 100 Punkten im Stil der schriftlichen Prüfung. Bei jedem Durchgang ändern sich Zahlen, Firmen und ein Teil der Fragen.'
      : 'Für die berufsspezifischen Bereiche gibt es noch keine Prüfungssätze. Übe WiSo wie in der Prüfung und rechne dein Ergebnis mit den echten Gewichtungen aus.',
    source: structure?.source || sets[0]?.source || '',
    structure,
    exams: [...sets, wisoCareerSet]
  });
}

function jobStructureFor(name) {
  const structure = jobStructures.get(nonItProfileIds.get(name));
  return structure && { ...structure, source: structure.source || occupationProfileUrl(name) };
}

function jobStructureTable(structure) {
  if (!structure) return '';
  return `<section class="panel calc-table job-structure" aria-labelledby="job-structure-heading">
    <h3 id="job-structure-heading">So ist deine Prüfung aufgebaut</h3>
    <table><thead><tr><th scope="col">Prüfungsbereich</th><th scope="col">Form und Dauer</th><th scope="col">Gewicht</th></tr></thead><tbody>
    ${structure.areas.map(item => `<tr><th scope="row">${textHTML(item.label)}${item.part === 1 || structure.rules.single ? '' : ' <small>Teil 2</small>'}</th><td>${textHTML(item.form || '')}</td><td>${item.weight} %</td></tr>`).join('')}
    </tbody></table>
    <p class="small-note">${structure.note ? textHTML(structure.note) + ' ' : ''}${textHTML(structure.oralNote || '')}</p>
  </section>`;
}
