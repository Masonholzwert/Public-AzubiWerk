// Kurztrainings: instead of fixed short sets, every attempt draws one Aufgabe (25 points, about 20 minutes)
// from the full, randomised exam sets. WiSo short sets draw tasks from the WiSo bank, and the project
// exams draw their Fachgespräch questions from the track questions plus the general question pool.
function drawCase(sets) {
  return r => {
    const set = r.pick(sets);
    const cases = typeof set.build === 'function' ? set.build(r) : set.cases;
    const item = r.pick(cases);
    return [typeof item === 'function' ? item(r) : item];
  };
}
function makeShort(exam, sets, minutes, summary) {
  if (!exam || !sets.length) return;
  Object.assign(exam, { short: true, minutes, summary, build: drawCase(sets) });
}

for (const [track, sets] of Object.entries(ap2FullSets)) {
  for (const exam of ap2Tracks[track]?.exams ?? []) {
    if (!exam.short || sets.includes(exam)) continue;
    const own = sets.filter(set => set.id === exam.id + '-satz');
    makeShort(exam, own.length ? own : sets, 20, `Kurztraining: eine zufällig gezogene Aufgabe (25 Punkte, 20 Minuten) aus dem Prüfungssatz ${exam.title.replace(/ – .*$/, '')}. Bei jedem Durchgang neu.`);
  }
}
makeShort(ap1Mock, [ap1FullMock], 25, 'Kurztraining: eine zufällig gezogene Aufgabe aus dem AP1-Prüfungssatz (25 Punkte, etwa 22 Minuten). Bei jedem Durchgang neu.');
makeShort(officeExams.find(exam => exam.id === 'buero-informationstechnik'), [bueroItSet], 30, 'Kurztraining: eine zufällig gezogene Aufgabe aus dem Prüfungssatz Informationstechnisches Büromanagement. Bei jedem Durchgang neu.');
makeShort(officeExams.find(exam => exam.id === 'buero-kundenbeziehungen'), [bueroKbpSet], 35, 'Kurztraining: eine zufällig gezogene Aufgabe aus dem Prüfungssatz Kundenbeziehungsprozesse. Bei jedem Durchgang neu.');

// WiSo short sets: a draw from the 100-point bank (with its alternative versions).
function wisoDraw(count, title) {
  return r => {
    const tasks = wisoBuild().flatMap(item => item.tasks);
    return [examCase(title, 'Gebundene Aufgaben wie in der WiSo-Prüfung, bei jedem Durchgang neu gezogen.', r.sample(tasks, count))];
  };
}
for (const [exam, count] of [[wisoMock, 4], [wisoPracticeMock, 10], [officeExams.find(item => item.id === 'buero-wiso'), 10]]) {
  if (!exam) continue;
  Object.assign(exam, { short: true, minutes: count * 2, build: wisoDraw(count, 'Wirtschafts- und Sozialkunde'),
    summary: `Kurztraining: ${count} zufällig gezogene WiSo-Aufgaben in ${count * 2} Minuten. Bei jedem Durchgang neu.` });
}

// Project exams: three Fachgespräch questions per attempt, from the track and the general pool.
for (const exam of Object.values(projectExams)) {
  const [presentation, talk] = exam.cases;
  const trackQuestions = talk.tasks;
  exam.build = r => [presentation, {
    ...talk,
    tasks: r.sample([...r.sample(trackQuestions, 1), ...r.sample(fachgespraechQuestions.map(([prompt, hint]) => written(prompt, hint)), 2)], 3)
  }];
}

// Büromanagement Fachgespräch: three questions per attempt from a pool around the Fachaufgabe.
const bueroTalk = officeExams.find(exam => exam.id === 'buero-fachgespraech');
if (bueroTalk) {
  const extra = [
    ['Welche Informationen haben Sie vor Ihrer Entscheidung eingeholt, und von wem?', 'Nenne Quellen, Ansprechpersonen und wie du die Angaben geprüft hast.'],
    ['Welche Kosten sind entstanden, und wie haben Sie sie im Blick behalten?', 'Nenne Kostenarten, Vergleichswerte und wer die Ausgaben freigegeben hat.'],
    ['Welche rechtlichen Vorgaben mussten Sie beachten?', 'Etwa Vertragsrecht, Datenschutz, Aufbewahrungsfristen oder interne Richtlinien, jeweils mit Bezug zum Fall.'],
    ['Wie haben Sie mit Kolleginnen, Kunden oder Lieferanten kommuniziert?', 'Beschreibe Kommunikationswege, Abstimmungen und wie du Ergebnisse festgehalten hast.'],
    ['Was wäre passiert, wenn der Lieferant gar nicht hätte liefern können?', 'Beschreibe eine Alternative, ihre Folgen und wer darüber entscheidet.'],
    ['Woran messen Sie, dass Ihre Lösung erfolgreich war?', 'Nenne messbare Kriterien wie Termin, Kosten, Qualität oder Zufriedenheit und die Werte vorher und nachher.']
  ].map(([prompt, hint]) => written(prompt, hint));
  const [first] = bueroTalk.cases;
  bueroTalk.build = r => [{ ...first, tasks: r.sample([...first.tasks, ...extra], 3) }];
}
