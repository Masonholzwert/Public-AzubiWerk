// IHK-style scoring: 100-point scale, grade key, auto-marked task types and the result calculator.
const ihkGradeSource = 'https://www.ihk.de/oldenburg/geschaeftsfelder/ausbildungweiterbildung/ausbildung/tipps-zur-ausbildung/ihk-notenschluessel-5024096';
const ihkGradeKey = [
  [92, 1, 'sehr gut'], [81, 2, 'gut'], [67, 3, 'befriedigend'],
  [50, 4, 'ausreichend'], [30, 5, 'mangelhaft'], [0, 6, 'ungenügend']
];

function ihkGrade(points) {
  const value = Math.round(Math.max(0, Math.min(100, Number(points) || 0)));
  const [, grade, label] = ihkGradeKey.find(([min]) => value >= min);
  return { points: value, grade, label };
}

function gradeText(points) {
  const { grade, label } = ihkGrade(points);
  return `Note ${grade} (${label})`;
}

// Additional task builders. All of them are marked automatically and only score when fully correct,
// as in the gebundene Aufgaben of the written IHK exams.
const multiChoice = (prompt, choices, correct, explanation, points = 1) =>
  ({ type: 'multi', prompt, choices, correct, criteria: [explanation], points });
const matchTask = (prompt, items, options, correct, explanation, points = 1) =>
  ({ type: 'match', prompt, items, options, correct, criteria: [explanation], points });
const orderTask = (prompt, items, correct, explanation, points = 1) =>
  ({ type: 'order', prompt, items, correct, criteria: [explanation], points });
const numberTask = (prompt, correct, unit, explanation, points = 1, tolerance = 0.005) =>
  ({ type: 'number', prompt, correct, unit, tolerance, criteria: [explanation], points });
// Open task with explicit points per marking criterion: scored(points, prompt, [3, 'Kriterium'], …)
const scored = (points, prompt, ...criteria) =>
  ({ prompt, points, criteria: criteria.map(([share, text]) => ({ text, points: share })) });

// Helpers for exam sets: Aufgabe with Anlagen, a table for an Anlage, a code or output listing.
const hs = (title, scenario, tasks, attachments = []) => ({ ...examCase(title, scenario, tasks), attachments });
const sheet = (head, rows) => `<table><thead><tr>${head.map(cell => `<th scope="col">${cell}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const listing = text => `<pre>${text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</pre>`;

// Exam-paper task types --------------------------------------------------------------------------
// Fill-in table. A cell is fixed text, or an input: { a: 12.5, unit: 'A' } (number, tol optional),
// { a: ['blau'] } (accepted words) or { o: ['i. O.', 'n. i. O.'], a: 0 } (select).
const tableTask = (points, prompt, columns, rows, explanation) =>
  ({ type: 'table', prompt, columns, rows, points, criteria: [explanation] });
// Calculation with one or more results and the working: results [{ label, a, unit, tol }].
const calcTask = (points, prompt, results, explanation) =>
  ({ type: 'calc', prompt, results, points, criteria: [explanation] });
// Short answers in prepared lines, self-marked by criterion: linesTask(4, 'Nennen Sie zwei …', 2, [2, '…'], [2, '…'])
const linesTask = (points, prompt, count, ...criteria) =>
  ({ type: 'lines', prompt, count, points, criteria: criteria.map(([share, text]) => ({ text, points: share })) });
// Complete a drawing: an SVG with select fields at slot positions (x, y in percent of the drawing).
const diagramTask = (points, prompt, svg, slots, explanation, ratio = '16 / 9') =>
  ({ type: 'diagram', prompt, svg, slots, ratio, points, criteria: [explanation] });

function tableInputs(task) {
  return task.rows.flat().filter(cell => cell && typeof cell === 'object');
}

function cellCorrect(cell, value) {
  if (value === null || value === undefined || String(value).trim() === '') return false;
  if (cell.o) return Number(value) === cell.a;
  if (typeof cell.a === 'number') {
    const number = parseNumberAnswer(value);
    return Number.isFinite(number) && Math.abs(number - cell.a) <= (cell.tol ?? (cell.unit === '€' ? 0.011 : Math.max(0.005, Math.abs(cell.a) * 0.005)));
  }
  const normal = text => String(text).toLocaleLowerCase('de').replace(/\s+/g, ' ').replace(/[.,;]$/, '').trim();
  return (Array.isArray(cell.a) ? cell.a : [cell.a]).some(item => normal(item) === normal(value));
}

function cellSolution(cell) {
  if (cell.o) return cell.o[cell.a];
  const value = Array.isArray(cell.a) ? cell.a[0] : cell.a;
  return `${typeof value === 'number' ? value.toLocaleString('de-DE', cell.unit === '€' ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 3 }) : value}${cell.unit ? ' ' + cell.unit : ''}`;
}

function parseAnswerObject(value) {
  try {
    const object = JSON.parse(value);
    return object && typeof object === 'object' && !Array.isArray(object) ? object : {};
  } catch {
    return {};
  }
}

function autoTaskPoints(task, value) {
  if (task.type === 'table' || task.type === 'diagram' || task.type === 'calc') {
    const cells = task.type === 'table' ? tableInputs(task) : task.type === 'diagram' ? task.slots : task.results;
    const given = task.type === 'calc' ? (parseAnswerObject(value).r ?? []) : parseAnswerList(value);
    const right = cells.filter((cell, index) => cellCorrect(cell, given[index])).length;
    return Math.round(task.points * right / cells.length);
  }
  return autoTaskCorrect(task, value) ? task.points : 0;
}

function isAutoTask(task) {
  return Boolean(task.choices) || ['match', 'order', 'number', 'table', 'calc', 'diagram'].includes(task.type);
}

function taskLabel(taskIndex, task) {
  return task.label ?? `${String.fromCharCode(97 + taskIndex)})`;
}

function parseAnswerList(value) {
  try {
    const list = JSON.parse(value);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function parseNumberAnswer(value) {
  const text = String(value ?? '').trim().replace(/\s|€|%/g, '');
  if (!text) return NaN;
  const normal = text.includes(',') ? text.replaceAll('.', '').replace(',', '.') : text;
  return Number(normal);
}

function taskAnswered(task, value) {
  if (typeof value !== 'string' || value.trim() === '') return false;
  if (task?.type === 'multi') return parseAnswerList(value).length > 0;
  if (['match', 'order', 'table', 'diagram', 'lines'].includes(task?.type)) return parseAnswerList(value).some(item => item !== null && String(item).trim() !== '');
  if (task?.type === 'calc') {
    const answer = parseAnswerObject(value);
    return (answer.r ?? []).some(item => item !== null && String(item).trim() !== '') || Boolean(answer.w?.trim());
  }
  return true;
}

function autoTaskCorrect(task, value) {
  if (!taskAnswered(task, value)) return false;
  if (task.type === 'multi') {
    const picked = parseAnswerList(value).map(Number).sort((a, b) => a - b);
    const expected = [...task.correct].sort((a, b) => a - b);
    return picked.length === expected.length && picked.every((item, index) => item === expected[index]);
  }
  if (task.type === 'match' || task.type === 'order') {
    const picked = parseAnswerList(value);
    return task.correct.every((item, index) => Number(picked[index]) === item && picked[index] !== null && picked[index] !== '');
  }
  if (task.type === 'number') {
    const number = parseNumberAnswer(value);
    return Number.isFinite(number) && Math.abs(number - task.correct) <= task.tolerance;
  }
  return Number(value) === task.correct;
}

function criterionText(criterion) {
  return typeof criterion === 'string' ? criterion : criterion.text;
}

function criterionShares(task) {
  const explicit = task.criteria.every(item => typeof item === 'object');
  return task.criteria.map(item => explicit ? item.points : task.points / task.criteria.length);
}

// A mark is either a whole number (older attempts) or one state per criterion: 0 none, 1 partly, 2 fully.
function markPoints(task, mark) {
  if (Number.isInteger(mark)) return mark >= 0 && mark <= task.points ? mark : null;
  if (!Array.isArray(mark) || mark.length !== task.criteria.length || mark.some(state => ![0, 1, 2].includes(state))) return null;
  const shares = criterionShares(task);
  const sum = mark.reduce((total, state, index) => total + shares[index] * state / 2, 0);
  return Math.min(task.points, Math.round(sum));
}

function examScore100(info) {
  return info.possible ? Math.round(info.points / info.possible * 100) : 0;
}

function caseLabel(points) {
  return `${points} ${points === 1 ? 'Punkt' : 'Punkte'}`;
}

function examAids(exam) {
  if (exam.aids) return exam.aids;
  if (exam.kind === 'project') return 'Eigene Notizen zu deinem Projekt.';
  return 'Nicht programmierbarer Taschenrechner. Keine Bücher, Unterlagen oder Internetzugriff, sofern deine IHK nichts anderes zulässt.';
}

// Result calculator ------------------------------------------------------------------------------
const calcStorageKey = 'azubi-kompass-rechner-v1';
const itExamStructure = track => {
  const exams = ap2Tracks[track]?.exams.filter(exam => !exam.short) ?? [];
  const shortExams = ap2Tracks[track]?.exams.filter(exam => exam.short) ?? [];
  const written = exams.map((exam, index) => ({
    id: 'ga' + (index + 1), label: exam.title.replace(/ – Prüfungssatz$/, ''), weight: 10, part: 2, written: true, oral: true,
    exams: [exam.id, shortExams[index]?.id].filter(Boolean), sperrfach: exam.sperrfach
  }));
  return {
    id: 'it-' + track,
    title: occupationsById[track],
    source: 'https://www.ihk.de/blueprint/servlet/resource/blob/5689110/cf0fbe8390366c551d1012699016c904/umsetzung-ap-teil-2-neue-it-berufe-2020-data.pdf',
    areas: [
      { id: 'ap1', label: 'Teil 1: Einrichten eines IT-gestützten Arbeitsplatzes', weight: 20, part: 1, written: true, exams: ['ap1-pruefungssatz', 'ap1-arbeitsplatz'] },
      { id: 'projekt', label: 'Betriebliche Projektarbeit', weight: 50, part: 2, split: ['Dokumentation', 'Präsentation und Fachgespräch'] },
      ...written,
      { id: 'wiso', label: 'Wirtschafts- und Sozialkunde', weight: 10, part: 2, written: true, oral: true, exams: ['wiso-ihk-satz', 'wiso-pruefungssatz', 'ap2-wiso'] }
    ],
    rules: { part2Passing: 3 },
    oralNote: 'Mündliche Ergänzungsprüfung: 15 Minuten in einem schriftlichen Bereich von Teil 2, Gewichtung schriftlich zu mündlich 2:1.'
  };
};
const officeExamStructure = {
  id: 'buero',
  title: 'Kaufmann/Kauffrau für Büromanagement (ab 2025)',
  source: 'https://www.gesetze-im-internet.de/b_romkfausbv_2025/__15.html',
  areas: [
    { id: 'it-buero', label: 'Teil 1: Informationstechnisches Büromanagement', weight: 25, part: 1, written: true, exams: ['buero-informationstechnik'] },
    { id: 'kbp', label: 'Kundenbeziehungsprozesse', weight: 30, part: 2, written: true, oral: true, exams: ['buero-kundenbeziehungen'] },
    { id: 'wq', label: 'Fachaufgabe in der Wahlqualifikation', weight: 35, part: 2, exams: ['buero-fachgespraech'] },
    { id: 'wiso', label: 'Wirtschafts- und Sozialkunde', weight: 10, part: 2, written: true, oral: true, exams: ['buero-wiso-satz', 'buero-wiso'] }
  ],
  rules: { part2Passing: 2 },
  oralNote: 'Mündliche Ergänzungsprüfung: 15 Minuten in Kundenbeziehungsprozesse oder Wirtschafts- und Sozialkunde, Gewichtung 2:1.'
};

function readCalc() {
  const saved = readLocal(calcStorageKey, {});
  return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
}

function bestExamScore(ids) {
  const attempts = readExamAttempts();
  let best = null;
  for (const id of ids ?? []) {
    const exam = examCatalog.find(item => item.id === id);
    const attempt = attempts[id];
    if (!exam || !attempt?.finished) continue;
    const info = examSummary(examVersion(exam, attempt.seed ?? 0), attempt);
    const score = { points: examScore100(info), title: exam.title, unmarked: info.unmarked };
    if (!best || score.points > best.points) best = score;
  }
  return best;
}

function customStructure(name, saved) {
  const rows = Array.isArray(saved?.rows) && saved.rows.length ? saved.rows : [
    { label: 'Teil 1', weight: 30, part: 1 },
    { label: 'Praktischer Prüfungsbereich', weight: 40, part: 2 },
    { label: 'Schriftlicher Prüfungsbereich', weight: 20, part: 2 },
    { label: 'Wirtschafts- und Sozialkunde', weight: 10, part: 2 }
  ];
  return {
    id: 'custom-' + (nonItProfileIds.get(name) || 'beruf'), custom: true, title: name || 'Dein Ausbildungsberuf',
    source: occupationProfileUrl(name),
    areas: rows.map((row, index) => ({
      id: 'r' + index, label: row.label, weight: Number(row.weight) || 0, part: row.part === 1 ? 1 : 2,
      exams: /wirtschafts/i.test(row.label) ? ['wiso-beruf'] : []
    })),
    rules: { part2Passing: 0 }
  };
}

function calcStructure() {
  const occupation = currentOccupation();
  const track = Object.keys(occupationsById).find(id => occupationsById[id] === occupation);
  if (track && ap2Tracks[track]) return itExamStructure(track);
  if (nonItProfileIds.get(occupation) === 'kfmfb25') return officeExamStructure;
  const job = typeof jobStructureFor === 'function' ? jobStructureFor(occupation) : null;
  if (job) return job;
  return customStructure(occupation, readCalc().custom?.[occupation]);
}

function areaValue(structure, area, saved) {
  if (area.split) {
    const parts = area.split.map((_, index) => Number(saved[`${structure.id}.${area.id}.${index}`]));
    if (parts.every(Number.isFinite) && parts.every((value, index) => saved[`${structure.id}.${area.id}.${index}`] !== '' && saved[`${structure.id}.${area.id}.${index}`] !== undefined)) {
      return { value: parts.reduce((a, b) => a + b, 0) / parts.length, from: 'manual' };
    }
    return { value: null };
  }
  const manual = saved[`${structure.id}.${area.id}`];
  if (manual !== undefined && manual !== '' && Number.isFinite(Number(manual))) return { value: Number(manual), from: 'manual' };
  const best = bestExamScore(area.exams);
  return best ? { value: best.points, from: 'exam', best } : { value: null };
}

function evaluateResult(structure, values) {
  const areas = structure.areas;
  const rules = structure.rules || {};
  const total = areas.reduce((sum, area, index) => sum + area.weight * values[index], 0) / 100;
  const part2 = areas.filter(area => area.part === 2);
  const part2Weight = part2.reduce((sum, area) => sum + area.weight, 0);
  const part2Score = part2Weight ? part2.reduce((sum, area) => sum + area.weight * values[areas.indexOf(area)], 0) / part2Weight : total;
  const part2Values = part2.map(area => Math.round(values[areas.indexOf(area)]));
  const indexOf = id => areas.findIndex(area => area.id === id);
  const valueOf = id => Math.round(values[indexOf(id)]);
  const groupAvg = ids => {
    const weight = ids.reduce((sum, id) => sum + areas[indexOf(id)].weight, 0);
    return ids.reduce((sum, id) => sum + areas[indexOf(id)].weight * values[indexOf(id)], 0) / weight;
  };
  const allAreas = structure.custom || rules.single;
  const checks = [
    ...(rules.noTotal ? [] : [[rules.single ? 'Gesamtergebnis mindestens ausreichend (50 Punkte)' : 'Gesamtergebnis aus Teil 1 und Teil 2 mindestens ausreichend (50 Punkte)', Math.round(total) >= 50]]),
    ...(structure.custom || rules.single || rules.skipPart2 ? [] : [['Ergebnis von Teil 2 mindestens ausreichend', Math.round(part2Score) >= 50]]),
    ...(rules.mustPass || []).map(id => [`„${areas[indexOf(id)].label.replace(/^Teil \d: /, '')}“ mindestens ausreichend`, valueOf(id) >= 50]),
    ...[].concat(rules.groupAvg || []).map(group => [group.label, Math.round(groupAvg(group.ids)) >= 50]),
    ...(rules.groupPassing ? [[rules.groupPassing.label || `Mindestens ${rules.groupPassing.n} dieser Bereiche mindestens ausreichend`,
      rules.groupPassing.ids.filter(id => valueOf(id) >= 50).length >= rules.groupPassing.n]] : []),
    ...(rules.part2Passing ? [[`Mindestens ${rules.part2Passing} Prüfungsbereiche von Teil 2 mindestens ausreichend`,
      part2Values.filter(value => value >= 50).length >= rules.part2Passing]] : []),
    ...(rules.skipUngenuegend ? [] : [[allAreas ? 'Kein Prüfungsbereich ungenügend (unter 30 Punkten)' : 'Kein Prüfungsbereich von Teil 2 ungenügend (unter 30 Punkten)',
      (allAreas ? values.map(Math.round) : part2Values).every(value => value >= 30)]]),
    ...(rules.noneBelow30 ? [['Kein schriftlicher Bereich ungenügend (unter 30 Punkten)', rules.noneBelow30.every(id => valueOf(id) >= 30)]] : []),
    ...areas.filter(area => area.sperrfach).map(area => [`Sperrfach „${area.label}“ mindestens ausreichend`, Math.round(values[areas.indexOf(area)]) >= 50])
  ];
  return { total, part2Score, checks, passed: checks.every(([, ok]) => ok) };
}

function oralRescue(structure, values) {
  if (structure.custom) return [];
  return structure.areas.flatMap((area, index) => {
    if (!area.oral || Math.round(values[index]) >= 50) return [];
    for (let oral = 0; oral <= 100; oral++) {
      const next = [...values];
      next[index] = (2 * values[index] + oral) / 3;
      if (evaluateResult(structure, next).passed) return [{ area, oral }];
    }
    return [{ area, oral: null }];
  });
}

function resultCalculator() {
  const structure = calcStructure();
  const saved = readCalc();
  const rows = structure.areas.map(area => ({ area, ...areaValue(structure, area, saved) }));
  const complete = rows.every(row => row.value !== null);
  const values = rows.map(row => row.value ?? 0);
  const result = complete ? evaluateResult(structure, values) : null;
  const rescue = result && !result.passed ? oralRescue(structure, values) : [];
  const input = (key, value, label, placeholder = '–') => `<input type="number" min="0" max="100" step="1" inputmode="numeric" data-calc="${key}" aria-label="${textHTML(label)}" value="${value ?? ''}" placeholder="${placeholder}">`;
  return `<div class="reading exam-page">
    <a class="back" href="${isItOccupation(currentOccupation()) ? '#pruefungen/ap2' : '#berufsuebung'}">Zurück zu den Probeprüfungen</a>
    <div class="page-head"><span class="category lilac">Ergebnisrechner</span><h1>Bestehe ich die Abschlussprüfung?</h1>
      <p>${textHTML(structure.title)}. Trage deine Punkte je Prüfungsbereich ein (0–100). Ergebnisse aus deinen Probeprüfungen werden automatisch übernommen.</p>${structure.note ? `<p class="small-note">${textHTML(structure.note)}</p>` : ''}</div>
    ${structure.custom ? `<section class="panel calc-custom"><h2>Prüfungsbereiche deines Berufs</h2>
      <p>Die Bereiche und Gewichtungen stehen in deiner Ausbildungsordnung (§ „Gewichtungs- und Bestehensregelung“). Passe die Zeilen an.</p>
      <div class="calc-rows">${structure.areas.map((area, index) => `<div class="calc-custom-row">
        <input type="text" maxlength="80" data-calc-row="${index}" data-calc-field="label" aria-label="Name des Bereichs ${index + 1}" value="${textHTML(area.label)}">
        <label>Gewicht <input type="number" min="0" max="100" data-calc-row="${index}" data-calc-field="weight" value="${area.weight}"> %</label>
        <label>Teil <select data-calc-row="${index}" data-calc-field="part"><option value="1" ${area.part === 1 ? 'selected' : ''}>1</option><option value="2" ${area.part === 2 ? 'selected' : ''}>2</option></select></label>
        <button type="button" class="button quiet" data-calc-remove="${index}" aria-label="Bereich ${index + 1} entfernen">Entfernen</button></div>`).join('')}</div>
      <div class="action-row"><button type="button" class="button outline" data-calc-add>Bereich hinzufügen</button>
        <a class="button quiet" href="${textHTML(structure.source)}" target="_blank" rel="noopener noreferrer">Ausbildungsordnung beim BIBB</a></div>
      ${structure.areas.reduce((sum, area) => sum + area.weight, 0) !== 100 ? `<p class="calc-warning" role="status">Die Gewichte ergeben zusammen ${structure.areas.reduce((sum, area) => sum + area.weight, 0)} %, nicht 100 %.</p>` : ''}
    </section>` : ''}
    <section class="panel calc-table" aria-labelledby="calc-heading"><h2 id="calc-heading">Deine Punkte</h2>
      <table><thead><tr><th scope="col">Prüfungsbereich</th><th scope="col">Gewicht</th><th scope="col">Punkte</th><th scope="col">Note</th></tr></thead><tbody>
      ${rows.map(({ area, value, from, best }) => `<tr${area.sperrfach ? ' class="calc-sperrfach"' : ''}>
        <th scope="row">${textHTML(area.label)}${area.part === 1 || structure.rules.single ? '' : ' <small>Teil 2</small>'}${area.sperrfach ? ' <small>Sperrfach</small>' : ''}
          ${from === 'exam' ? `<small class="calc-from">aus Probeprüfung „${textHTML(best.title)}“${best.unmarked ? ', noch nicht vollständig bewertet' : ''}</small>` : ''}</th>
        <td>${area.weight} %</td>
        <td>${area.split ? area.split.map((part, index) => `<label class="calc-split">${part}${input(`${structure.id}.${area.id}.${index}`, saved[`${structure.id}.${area.id}.${index}`], `${area.label}: ${part}`)}</label>`).join('')
          : input(`${structure.id}.${area.id}`, from === 'manual' ? value : '', area.label + ', Punkte', from === 'exam' ? String(value) : '–')}</td>
        <td>${value === null ? '–' : `${ihkGrade(value).grade} <small>${ihkGrade(value).label}</small>`}</td></tr>`).join('')}
      </tbody></table>
    </section>
    <section class="panel calc-result" aria-live="polite">${result ? `
      <h2>${result.passed ? 'Bestanden' : 'Nicht bestanden'}</h2>
      <p class="exam-score">Gesamtergebnis ${result.total.toLocaleString('de-DE', { maximumFractionDigits: 1 })} Punkte · ${gradeText(result.total)}</p>
      <ul class="calc-checks">${result.checks.map(([label, ok]) => `<li class="${ok ? 'ok' : 'fail'}">${ok ? '✓' : '✗'} ${label}</li>`).join('')}</ul>
      ${rescue.length ? `<h3>Mündliche Ergänzungsprüfung</h3><ul>${rescue.map(({ area, oral }) => `<li>${textHTML(area.label)}: ${oral === null
        ? 'reicht allein nicht zum Bestehen.' : `mit mindestens ${oral} Punkten in der mündlichen Prüfung wäre die Prüfung bestanden.`}</li>`).join('')}</ul><p class="small-note">${structure.oralNote}</p>` : ''}`
      : '<h2>Noch unvollständig</h2><p>Trage für jeden Prüfungsbereich Punkte ein oder schließe die passende Probeprüfung ab.</p>'}
      <p class="small-note">Notenschlüssel der IHK: ab 92 sehr gut, ab 81 gut, ab 67 befriedigend, ab 50 ausreichend, ab 30 mangelhaft. Die Bestehensregeln stammen aus der Ausbildungsordnung${structure.custom ? '; für deinen Beruf prüfst du sie bitte selbst' : ''}. Das Ergebnis ist eine Schätzung.</p>
      <p class="small-note"><a href="${textHTML(structure.source)}" target="_blank" rel="noopener noreferrer">Quelle der Prüfungsstruktur</a> · <a href="${ihkGradeSource}" target="_blank" rel="noopener noreferrer">IHK-Notenschlüssel</a></p>
    </section>
  </div>`;
}

document.querySelector('main').addEventListener('change', event => {
  const target = event.target;
  if (!location.hash.startsWith('#rechner')) return;
  const saved = readCalc();
  if (target.dataset.calc) {
    const value = target.value === '' ? '' : Math.max(0, Math.min(100, Math.round(Number(target.value))));
    saved[target.dataset.calc] = value;
  } else if (target.dataset.calcRow) {
    const structure = calcStructure();
    const rows = structure.areas.map(area => ({ label: area.label, weight: area.weight, part: area.part }));
    const row = rows[Number(target.dataset.calcRow)];
    if (!row) return;
    const field = target.dataset.calcField;
    row[field] = field === 'label' ? target.value.slice(0, 80) : Number(target.value);
    saved.custom = { ...saved.custom, [currentOccupation()]: { rows } };
  } else return;
  writeLocal(calcStorageKey, saved);
  paint();
});

document.querySelector('main').addEventListener('click', event => {
  if (!location.hash.startsWith('#rechner')) return;
  const add = event.target.closest('[data-calc-add]');
  const remove = event.target.closest('[data-calc-remove]');
  if (!add && !remove) return;
  const saved = readCalc();
  const rows = calcStructure().areas.map(area => ({ label: area.label, weight: area.weight, part: area.part }));
  if (add && rows.length < 10) rows.push({ label: 'Neuer Prüfungsbereich', weight: 0, part: 2 });
  if (remove && rows.length > 1) rows.splice(Number(remove.dataset.calcRemove), 1);
  saved.custom = { ...saved.custom, [currentOccupation()]: { rows } };
  writeLocal(calcStorageKey, saved);
  paint();
});
