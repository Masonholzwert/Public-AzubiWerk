const examStorageKey = 'azubi-kompass-exams-v1';
const examCatalog = [
  ap1Mock, ap1FullMock, wisoMock, wisoPracticeMock, wisoIhkSet, wisoCareerSet, ...Object.values(projectExams),
  ...[...occupationExamProfiles.values()].flatMap(profile => profile.exams)
].filter((exam, index, all) => all.findIndex(item => item.id === exam.id) === index);
for (const [track, profile] of Object.entries(ap2Tracks)) {
  for (const exam of profile.exams) {
    Object.assign(exam, { stage: 'AP2', minutes: exam.short ? 20 : 90, track });
    examCatalog.push(exam);
  }
}
const examDrafts = new Map();
let examInterval;

function selectedExamTrack() {
  const occupation = currentOccupation();
  return Object.keys(occupationsById).find(id => occupationsById[id] === occupation);
}

function examFromRoute() {
  const [page, id] = location.hash.slice(1).split('/');
  const exam = page === 'pruefung' ? examCatalog.find(item => item.id === id) : undefined;
  if (!exam) return undefined;
  const attempt = getAttempt(exam);
  return examVersion(exam, attempt ? attempt.seed ?? 0 : sessionExamSeed);
}

function readExamAttempts() {
  const saved = readLocal(examStorageKey, {});
  return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
}

function getAttempt(exam) {
  const draft = examDrafts.get(exam.id) ?? readExamAttempts()[exam.id];
  if (!draft || !Number.isFinite(draft.deadline) || !draft.answers || !draft.marks) return null;
  if (!draft.finished && Date.now() >= draft.deadline) {
    draft.finished = 'expired';
    saveAttempt(exam, draft);
  }
  return draft;
}

function saveAttempt(exam, attempt) {
  const attempts = readExamAttempts();
  attempts[exam.id] = attempt;
  if (writeLocal(examStorageKey, attempts)) {
    examDrafts.delete(exam.id);
  } else {
    examDrafts.set(exam.id, attempt);
  }
}

function newAttempt(exam, now = Date.now()) {
  return { deadline: now + exam.minutes * 60_000, index: 0, answers: {}, marks: {}, finished: '', seed: newExamSeed() };
}

function remaining(examAttempt, now = Date.now()) {
  const seconds = Math.max(0, Math.ceil((examAttempt.deadline - now) / 1000));
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

function examTaskKey(caseIndex, taskIndex) {
  return `${caseIndex + 1}.${taskIndex + 1}`;
}

function caseIndexFor(exam, attempt) {
  return Number.isInteger(attempt.index) && exam.cases[attempt.index] ? attempt.index : 0;
}

function answeredTask(value, task) {
  return taskAnswered(task, value);
}

function examSummary(exam, attempt) {
  const result = { answered: 0, tasks: 0, points: 0, possible: 0, unmarked: 0 };
  exam.cases.forEach((item, caseIndex) => {
    item.tasks.forEach((task, taskIndex) => {
      const key = examTaskKey(caseIndex, taskIndex);
      const answer = attempt.answers[key];
      result.tasks++;
      result.possible += task.points;
      if (!answeredTask(answer, task)) return;
      result.answered++;
      if (isAutoTask(task)) {
        result.points += autoTaskPoints(task, answer);
      } else {
        const mark = markPoints(task, attempt.marks[key]);
        if (mark === null) result.unmarked++;
        else result.points += mark;
      }
    });
  });
  return result;
}

function examCard(exam, timed) {
  const existing = timed && getAttempt(exam);
  exam = examVersion(exam, existing ? existing.seed ?? 0 : 0);
  const title = existing?.finished ? 'Ergebnis öffnen' : existing ? 'Fortsetzen' : exam.short ? 'Kurztraining öffnen' : 'Probeprüfung öffnen';
  const href = '#pruefung/' + exam.id;
  const possible = examSummary(exam, { answers: {}, marks: {} }).possible;
  const result = existing?.finished ? examSummary(exam, existing) : null;
  return `<article class="module-card exam-card">
    ${timed ? `<div class="module-top"><span class="category lilac">${exam.minutes} Min.</span>${exam.short ? '<span class="category">Kurztraining</span>' : possible === 100 ? '<span class="category">100 Punkte</span>' : ''}${result && !result.unmarked ? `<span class="category">${gradeText(examScore100(result))}</span>` : ''}</div>` : ''}
    <h3 class="exam-card-title">${exam.title}</h3><p>${exam.summary}</p>
    <div class="action-row">${timed ? button(title, href, 'primary') : button('Aufgaben üben', href + '/training', 'outline')}</div>
  </article>`;
}

function examsHome(part) {
  if (part === 'ap2') return ap2Home(true);
  return `<div class="page-head section-page-head"><h1>Probeprüfungen</h1>
    <p>Bearbeite die Aufgaben mit Zeitlimit und vergleiche danach deine Antworten mit den Lösungen.</p></div>
    ${examPartNav(true, 'ap1')}
    <section class="study-section" aria-labelledby="ap1-exam-heading">
      <div class="section-head"><div><h2 id="ap1-exam-heading">Abschlussprüfung Teil 1</h2><p>${sharedAp1Note}</p></div></div>
      <div class="exam-grid">${examCard(ap1FullMock, true)}${examCard(ap1Mock, true)}</div>
    </section>
    <p class="small-note study-crosslink">${button('Ohne Zeitlimit lernen', '#lernen', 'quiet', 'book')}</p>`;
}

function ap2Home(timed = false) {
  const track = selectedExamTrack();
  const profile = ap2Tracks[track];
  return `<div class="page-head section-page-head"><h1>${timed ? 'AP2-Probeprüfungen' : 'AP2 lernen'}</h1>
    <p>${timed ? 'Wähle einen schriftlichen Prüfungsteil oder übe das Gespräch zu deinem Projekt.' : 'Lerne mit Kurzlektionen und übe die Fachaufgaben im eigenen Tempo.'}</p></div>
    ${examPartNav(timed, 'ap2')}
    <div class="study-profile">
      ${occupationPicker('Für IT-AP2 wählst du einen IT-Ausbildungsberuf. ' + sharedAp1Note, true)}</div>
    ${profile ? `<section class="study-section" aria-labelledby="ap2-specific">
      <div class="section-head"><h2 id="ap2-specific">Schriftliche Fachbereiche</h2></div>
      <div class="exam-grid">${profile.exams.filter(exam => !exam.short).map(exam => examCard(exam, timed)).join('')}</div>
      ${profile.exams.some(exam => exam.short) ? `<details class="short-sets"><summary>Kurztrainings (je etwa 10 Punkte)</summary>
        <div class="exam-grid">${profile.exams.filter(exam => exam.short).map(exam => examCard(exam, timed)).join('')}</div></details>` : ''}
    </section>` : `<p class="study-section empty-study-note">Wähle oben einen IT-Ausbildungsberuf, um die passenden Fachaufgaben zu sehen.</p>`}
    <section class="study-section" aria-labelledby="ap2-shared">
      <div class="section-head"><h2 id="ap2-shared">Gemeinsamer Prüfungsteil</h2></div>
      <div class="exam-grid">${examCard(wisoIhkSet, timed)}${examCard(wisoPracticeMock, timed)}</div>
      <details class="short-sets"><summary>Kurztraining</summary><div class="exam-grid">${examCard(wisoMock, timed)}</div></details>
    </section>
    ${profile ? `<section class="study-section" aria-labelledby="ap2-project">
      <div class="section-head"><div><h2 id="ap2-project">Betriebliche Projektarbeit</h2>${timed ? '' : `<p>${profile.project}</p>`}</div></div>
      <div class="exam-grid">${projectTrainerCard(track)}${examCard(projectExams[track], timed)}</div>
    </section>
    <section class="study-section" aria-labelledby="ap2-calc">
      <div class="section-head"><div><h2 id="ap2-calc">Gesamtergebnis</h2><p>Rechne aus, ob deine Punkte für das Bestehen reichen, mit den echten Gewichtungen und Bestehensregeln.</p></div></div>
      ${button('Ergebnisrechner öffnen', '#rechner', 'outline', 'target')}
    </section>` : ''}
    <p class="small-note study-crosslink">${timed ? button('Ohne Zeitlimit lernen', '#ap2', 'quiet', 'book') : button('Zu den AP2-Probeprüfungen', '#pruefungen/ap2', 'quiet', 'clock')}</p>`;
}

function examBack(exam, training = false) {
  if (exam.occupationId) return '#berufsuebung';
  if (training) return exam.stage === 'AP1' ? '#lernen' : '#ap2';
  return exam.stage === 'AP1' ? '#pruefungen' : '#pruefungen/ap2';
}

function examHeader(exam, suffix, training = false) {
  return `<a class="back" href="${examBack(exam, training)}">${exam.occupationId ? 'Zurück zur Berufsübung' : training ? `Zurück zu den ${exam.stage}-Übungen` : `Zurück zu den ${exam.stage}-Probeprüfungen`}</a>
    <div class="page-head"><span class="category lilac">${exam.stage}${suffix}</span>
    <h1>${exam.title}</h1>${exam.track ? `<p>${occupationsById[exam.track]}</p>` : ''}</div>`;
}

function autoSolution(task) {
  if (task.type === 'multi') return task.correct.map(index => task.choices[index]).join(' · ');
  if (task.type === 'match') return task.items.map((item, index) => `${item} → ${task.options[task.correct[index]]}`).join('<br>');
  if (task.type === 'order') return task.items.map((item, index) => [task.correct[index], item])
    .sort((a, b) => a[0] - b[0]).map(([rank, item]) => `${rank}. ${item}`).join('<br>');
  if (task.type === 'number') return `${task.correct.toLocaleString('de-DE', { maximumFractionDigits: 2 })}${task.unit ? ' ' + task.unit : ''}`;
  if (task.type === 'table') return paperTable(task, (cell) => `<strong>${cellSolution(cell)}</strong>`);
  if (task.type === 'calc') return task.results.map(result => `${result.label}: ${cellSolution(result)}`).join('<br>');
  if (task.type === 'diagram') return task.slots.map((slot, index) => `(${index + 1}) ${slot.o[slot.a]}`).join('<br>');
  return task.choices[task.correct];
}

function examExplanation(task) {
  const heading = isAutoTask(task) ? 'Lösung und Erklärung' : 'Musterlösung und Bewertung';
  const explicit = task.criteria.every(item => typeof item === 'object');
  return `<div class="exam-explanation"><h4>${heading}</h4>
    ${isAutoTask(task) ? `<p><strong>${autoSolution(task)}</strong></p><p>${task.criteria[0]}</p>${task.points > 1 ? `<small>${task.points} Punkte nur bei vollständig richtiger Lösung.</small>` : ''}`
      : `<ul>${task.criteria.map(criterion => `<li>${criterionText(criterion)}${explicit ? ` <small>(${caseLabel(criterion.points)})</small>` : ''}</li>`).join('')}</ul><small>${explicit
        ? `Insgesamt ${caseLabel(task.points)}.` : task.points === task.criteria.length
        ? 'Je Kriterium 1 Punkt.' : `Bis zu ${task.points} Punkte insgesamt. Bewerte auch Teillösungen.`} Gleichwertige Antworten zählen.</small>`}</div>`;
}

function caseAttachments(item) {
  return item.attachments?.length ? `<div class="exam-attachments">${item.attachments.map((attachment, index) => `<details class="exam-attachment" open>
    <summary>Anlage ${index + 1}: ${attachment.title}</summary><div class="exam-attachment-body">${attachment.body}</div></details>`).join('')}</div>` : '';
}

function casePoints(item) {
  return item.tasks.reduce((sum, task) => sum + task.points, 0);
}

function taskPromptExtra(task) {
  if (task.type === 'multi') return `<p class="task-hint">Wähle ${task.correct.length} Antworten.</p>`;
  if (task.type === 'order') return '<p class="task-hint">Vergib die Reihenfolge 1, 2, 3 … für die Schritte.</p>';
  if (task.type === 'match') return '<p class="task-hint">Ordne jeder Aussage die passende Kennziffer zu.</p>';
  if (task.type === 'table') return '<p class="task-hint">Ergänze die freien Felder der Tabelle.</p>';
  if (task.type === 'diagram') return '<p class="task-hint">Ergänze die nummerierten Stellen der Zeichnung.</p>';
  if (task.type === 'calc') return '<p class="task-hint">Gib den Rechenweg an und trage die Ergebnisse mit Einheit ein.</p>';
  return '';
}

function paperTable(task, renderCell) {
  let inputIndex = 0;
  return `<div class="paper-table-wrap"><table class="paper-table"><thead><tr>${task.columns.map(column => `<th scope="col">${column}</th>`).join('')}</tr></thead>
    <tbody>${task.rows.map(row => `<tr>${row.map(cell => `<td>${cell && typeof cell === 'object' ? renderCell(cell, inputIndex++) : cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function diagramFigure(task, renderSlot) {
  return `<div class="paper-diagram" style="aspect-ratio: ${task.ratio}">${task.svg}
    ${task.slots.map((slot, index) => `<div class="paper-slot" style="left: ${slot.x}%; top: ${slot.y}%">${renderSlot(slot, index)}</div>`).join('')}</div>`;
}

function examResources(exam) {
  return `${exam.instructions ? `<p>${exam.instructions}</p>` : ''}
    ${exam.attachment ? `<p><a href="${exam.attachment[0]}" download>${exam.attachment[1]}</a></p>` : ''}`;
}

function examTraining(exam) {
  const lessons = exam.stage === 'AP1' ? ap1StudyLessons : [ap2StudyLessons[exam.lessonId || exam.id]].filter(Boolean);
  return `<div class="reading exam-page">${examHeader(exam, ' · Training', true)}
    <div class="panel exam-intro"><p>${exam.summary} Löse die Aufgaben in deinem Tempo und öffne anschließend die Musterlösung.</p>
      ${examResources(exam)}
      <div class="action-row">${button('Zur Probeprüfung', '#pruefung/' + exam.id, 'outline')}</div></div>
    ${lessons.length ? studyLessonSection(lessons) : ''}
    <div class="study-section exam-stack">${exam.cases.map((item, caseIndex) => `<section class="panel exam-case">
      <h2>Aufgabe ${caseIndex + 1}: ${item.title}</h2><p class="case-scenario">${item.scenario}</p>${caseAttachments(item)}
      ${item.tasks.map((task, taskIndex) => `<div class="exam-task">
        <h3>${taskLabel(taskIndex, task)} ${task.prompt} <small class="task-points">${caseLabel(task.points)}</small></h3>
        ${taskPromptExtra(task)}${taskTextOptions(task)}
        <details><summary>Musterlösung ansehen</summary>${examExplanation(task)}</details>
      </div>`).join('')}
    </section>`).join('')}</div>
  </div>`;
}

function examIntro(exam) {
  const info = examSummary(exam, { answers: {}, marks: {} });
  return `<div class="reading exam-page">${examHeader(exam, ' · Probeprüfung')}
    <section class="panel exam-intro"><h2>Probeprüfung starten</h2>
      <p>${exam.minutes} Minuten · ${info.tasks} Aufgaben · ${info.possible} Punkte</p>
      <p>${exam.summary} Die Zeit läuft auch beim Neuladen und beim Verlassen der Seite weiter. Deine Antworten werden auf diesem Mac gespeichert.</p>
      ${exam.realistic ? `<p>${exam.realistic}</p>` : ''}
      <p class="exam-aids"><strong>Erlaubte Hilfsmittel:</strong> ${examAids(exam)}</p>
      ${examResources(exam)}
      <p>Die Aufgaben sind selbst erstellt. Nach der Abgabe kannst du offene Antworten anhand der Musterlösung selbst bewerten.</p>
      ${exam.source ? `<p><a href="${exam.source}" target="_blank" rel="noopener noreferrer">Prüfungsvorgaben der IHK</a></p>` : ''}
      <div class="action-row"><button type="button" class="button primary" data-exam-action="start">${icon('clock')} Timer starten</button>${button('Ohne Zeitlimit üben', '#pruefung/' + exam.id + '/training', 'outline')}
        <button type="button" class="button quiet" data-exam-action="print">Aufgabensatz drucken</button></div>
    </section></div>`;
}

function examInput(task, key, answer) {
  if (task.type === 'table') {
    const given = parseAnswerList(answer);
    return paperTable(task, (cell, index) => cell.o
      ? `<select data-exam-part="${key}" data-index="${index}" aria-label="Feld ${index + 1}"><option value="">–</option>${cell.o.map((option, value) => `<option value="${value}" ${given[index] !== null && given[index] !== undefined && String(given[index]) === String(value) ? 'selected' : ''}>${option}</option>`).join('')}</select>`
      : `<span class="paper-cell"><input type="text" maxlength="40" data-exam-part="${key}" data-index="${index}" aria-label="Feld ${index + 1}" value="${textHTML(given[index] ?? '')}" ${typeof cell.a === 'number' ? 'inputmode="decimal"' : ''}>${cell.unit ? `<span>${cell.unit}</span>` : ''}</span>`);
  }
  if (task.type === 'diagram') {
    const given = parseAnswerList(answer);
    return diagramFigure(task, (slot, index) => `<label><span class="paper-slot-number">${index + 1}</span><select data-exam-part="${key}" data-index="${index}" aria-label="Stelle ${index + 1}"><option value="">–</option>${slot.o.map((option, value) => `<option value="${value}" ${given[index] !== null && given[index] !== undefined && String(given[index]) === String(value) ? 'selected' : ''}>${option}</option>`).join('')}</select></label>`);
  }
  if (task.type === 'calc') {
    const given = parseAnswerObject(answer);
    return `<label class="paper-working">Rechenweg<textarea rows="4" maxlength="2000" data-exam-part="${key}" data-field="w">${textHTML(given.w ?? '')}</textarea></label>
      <div class="paper-results">${task.results.map((result, index) => `<label>${result.label} <input type="text" inputmode="decimal" maxlength="20" data-exam-part="${key}" data-index="${index}" value="${textHTML(given.r?.[index] ?? '')}"> ${result.unit ?? ''}</label>`).join('')}</div>`;
  }
  if (task.type === 'lines') {
    const given = parseAnswerList(answer);
    return `<ol class="paper-lines">${Array.from({ length: task.count }, (_, index) => `<li><input type="text" maxlength="200" data-exam-part="${key}" data-index="${index}" aria-label="Antwort ${index + 1}" value="${textHTML(given[index] ?? '')}"></li>`).join('')}</ol>`;
  }
  if (task.type === 'multi') {
    const picked = parseAnswerList(answer).map(Number);
    return `<fieldset class="exam-choices"><legend class="sr-only">Antworten auf Aufgabe ${key} wählen</legend>
      ${task.choices.map((option, index) => `<label><input type="checkbox" value="${index}" data-exam-part="${key}" ${picked.includes(index) ? 'checked' : ''}><span>${option}</span></label>`).join('')}
    </fieldset>`;
  }
  if (task.type === 'match' || task.type === 'order') {
    const picked = parseAnswerList(answer);
    const options = task.type === 'match' ? task.options.map((option, index) => [index, `${index + 1} ${option}`]) : task.items.map((_, index) => [index + 1, String(index + 1)]);
    return `${task.type === 'match' ? `<ol class="exam-match-key">${task.options.map(option => `<li>${option}</li>`).join('')}</ol>` : ''}
      <div class="exam-match">${task.items.map((item, index) => `<label><select data-exam-part="${key}" data-index="${index}" aria-label="${task.type === 'match' ? 'Kennziffer' : 'Position'} für ${textHTML(item)}">
        <option value="">–</option>${options.map(([value, label]) => `<option value="${value}" ${picked[index] !== null && picked[index] !== undefined && String(picked[index]) === String(value) ? 'selected' : ''}>${label}</option>`).join('')}
      </select><span>${item}</span></label>`).join('')}</div>`;
  }
  if (task.type === 'number') {
    return `<label class="exam-number">Ergebnis <input type="text" inputmode="decimal" maxlength="20" data-exam-answer="${key}" value="${textHTML(answer ?? '')}" placeholder="z. B. 1.234,56">${task.unit ? ` <span>${task.unit}</span>` : ''}</label>`;
  }
  if (!task.choices) {
    return `<label class="sr-only" for="answer-${key}">Antwort auf Aufgabe ${key}</label>
      <textarea id="answer-${key}" data-exam-answer="${key}" rows="5" maxlength="4000" placeholder="Deine Antwort">${textHTML(answer)}</textarea>`;
  }
  return `<fieldset class="exam-choices"><legend class="sr-only">Antwort auf Aufgabe ${key} wählen</legend>
    ${task.choices.map((option, index) => `<label><input type="radio" name="exam-${key}" value="${index}" data-exam-answer="${key}" ${answer === String(index) ? 'checked' : ''}><span>${option}</span></label>`).join('')}
  </fieldset>`;
}

function examInProgress(exam, attempt) {
  const index = caseIndexFor(exam, attempt);
  const item = exam.cases[index];
  const info = examSummary(exam, attempt);
  return `<div class="reading exam-page">${examHeader(exam, ' · Probeprüfung')}
    <div class="exam-toolbar">
      <div><strong data-exam-progress>${info.answered} von ${info.tasks} beantwortet</strong><small>Aufgabe ${index + 1} von ${exam.cases.length}</small></div>
      <div class="exam-clock">${icon('clock')} <output data-exam-timer role="timer" aria-label="Verbleibende Zeit">${remaining(attempt)}</output></div>
    </div>
    <p class="exam-storage-note" data-exam-storage role="status">${examDrafts.has(exam.id) ? 'Speichern ist in diesem Browser aktuell nicht möglich. Lass die Seite geöffnet.' : ''}</p>
    <nav class="exam-case-nav" aria-label="Aufgaben">${exam.cases.map((group, i) => `<button type="button" class="button outline" data-exam-case="${i}" ${i === index ? 'aria-current="step"' : ''}>Aufgabe ${i + 1}</button>`).join('')}</nav>
    <article class="panel exam-case">
      <h2>Aufgabe ${index + 1}: ${item.title} <small class="case-points">${caseLabel(casePoints(item))}</small></h2><p class="case-scenario">${item.scenario}</p>
      ${exam.attachment ? examResources(exam) : ''}${caseAttachments(item)}
      ${item.tasks.map((task, taskIndex) => {
        const key = examTaskKey(index, taskIndex);
        return `<div class="exam-task"><h3>${taskLabel(taskIndex, task)} ${task.prompt}</h3>
          <p class="task-points">${caseLabel(task.points)}</p>${taskPromptExtra(task)}
          ${examInput(task, key, attempt.answers[key])}</div>`;
      }).join('')}
    </article>
    <div class="action-row exam-controls">
      ${index > 0 ? `<button type="button" class="button outline" data-exam-case="${index - 1}">Vorherige Aufgabe</button>` : ''}
      ${index + 1 < exam.cases.length ? `<button type="button" class="button primary" data-exam-case="${index + 1}">Nächste Aufgabe</button>` : ''}
      <button type="button" class="button ${index + 1 < exam.cases.length ? 'outline' : 'primary'}" data-exam-action="confirm">Abgeben</button>
      <button type="button" class="button quiet" data-exam-action="print">Aufgabensatz drucken</button>
    </div>
    <dialog class="exam-dialog" data-exam-dialog>
      <h2>Probeprüfung abgeben?</h2>
      <p data-exam-confirm-copy></p>
      <div class="action-row"><button type="button" class="button outline" data-exam-action="cancel">Weiter bearbeiten</button>
        <button type="button" class="button primary" data-exam-action="finish">Jetzt abgeben</button></div>
    </dialog>
  </div>`;
}

function scoreMessage(exam, attempt) {
  const info = examSummary(exam, attempt);
  const scaled = info.possible === 100 ? '' : ` · umgerechnet ${examScore100(info)} von 100`;
  return `${info.points} von ${info.possible} Punkten${scaled}${info.unmarked ? ` · ${info.unmarked} noch zu bewerten` : ` · ${gradeText(examScore100(info))}`}`;
}

function markControls(task, key, mark) {
  const states = Array.isArray(mark) ? mark : [];
  const shares = criterionShares(task);
  return `<fieldset class="exam-mark-criteria"><legend>Selbstbewertung für Aufgabe ${key}: Welche Kriterien erfüllt deine Antwort?</legend>
    ${task.criteria.map((criterion, index) => {
      const choices = shares[index] >= 2 ? [[2, 'erfüllt'], [1, 'teilweise'], [0, 'nicht erfüllt']] : [[2, 'erfüllt'], [0, 'nicht erfüllt']];
      return `<div class="exam-mark-row"><p>${criterionText(criterion)}</p><div class="exam-mark-options" role="radiogroup" aria-label="Kriterium ${index + 1}">
        ${choices.map(([state, label]) => `<label><input type="radio" name="crit-${key}-${index}" value="${state}" data-exam-crit="${key}" data-index="${index}" ${states[index] === state ? 'checked' : ''}>${label}</label>`).join('')}
      </div></div>`;
    }).join('')}
    <p class="exam-mark-total" data-exam-mark-total="${key}">${markPoints(task, mark) === null ? 'Noch nicht bewertet' : `${markPoints(task, mark)} von ${caseLabel(task.points)}`}</p>
  </fieldset>`;
}

function answerText(task, answer) {
  if (!answeredTask(answer, task)) return 'Unbeantwortet';
  if (task.type === 'multi') return parseAnswerList(answer).map(index => task.choices[index]).filter(Boolean).map(textHTML).join(' · ');
  if (task.type === 'match') return parseAnswerList(answer).map((value, index) => `${textHTML(task.items[index])} → ${value === null || value === '' ? '–' : textHTML(task.options[value] ?? '–')}`).join('<br>');
  if (task.type === 'order') return parseAnswerList(answer).map((value, index) => `${value === null || value === '' ? '–' : value}. ${textHTML(task.items[index])}`).join('<br>');
  if (task.type === 'table') {
    const given = parseAnswerList(answer);
    return paperTable(task, (cell, index) => `<span class="${cellCorrect(cell, given[index]) ? 'cell-ok' : 'cell-wrong'}">${textHTML(given[index] === null || given[index] === undefined || given[index] === '' ? '–' : cell.o ? cell.o[given[index]] ?? '–' : given[index])}</span>`);
  }
  if (task.type === 'diagram') {
    const given = parseAnswerList(answer);
    return task.slots.map((slot, index) => `<span class="${cellCorrect(slot, given[index]) ? 'cell-ok' : 'cell-wrong'}">(${index + 1}) ${textHTML(slot.o[given[index]] ?? '–')}</span>`).join('<br>');
  }
  if (task.type === 'calc') {
    const given = parseAnswerObject(answer);
    return `${given.w ? `<p>${textHTML(given.w)}</p>` : ''}${task.results.map((result, index) => `<span class="${cellCorrect(result, given.r?.[index]) ? 'cell-ok' : 'cell-wrong'}">${result.label}: ${textHTML(given.r?.[index] || '–')} ${result.unit ?? ''}</span>`).join('<br>')}`;
  }
  if (task.type === 'lines') return `<ol>${parseAnswerList(answer).map(line => `<li>${textHTML(line || '–')}</li>`).join('')}</ol>`;
  if (task.choices) return textHTML(task.choices[Number(answer)] ?? 'Unbeantwortet');
  return `<p>${textHTML(answer)}</p>`;
}

function taskTextOptions(task) {
  if (task.choices) return `<ol class="exam-choices-text" type="A">${task.choices.map(answer => `<li>${answer}</li>`).join('')}</ol>`;
  if (task.type === 'match') return `<ol class="exam-choices-text">${task.options.map(option => `<li>${option}</li>`).join('')}</ol><ul>${task.items.map(item => `<li>__ ${item}</li>`).join('')}</ul>`;
  if (task.type === 'order') return `<ul>${task.items.map(item => `<li>__ ${item}</li>`).join('')}</ul>`;
  if (task.type === 'table') return paperTable(task, () => '<span class="paper-blank"></span>');
  if (task.type === 'diagram') return diagramFigure(task, (slot, index) => `<span class="paper-slot-number">${index + 1}</span>`) + `<p class="task-hint">Auswahl: ${[...new Set(task.slots.flatMap(slot => slot.o))].join(' · ')}</p>`;
  if (task.type === 'calc') return task.results.map(result => `<p>${result.label}: <span class="paper-blank"></span> ${result.unit ?? ''}</p>`).join('');
  if (task.type === 'lines') return `<ol class="paper-lines">${Array.from({ length: task.count }, () => '<li></li>').join('')}</ol>`;
  return '';
}

function printExam(exam) {
  document.querySelector('.print-report')?.remove();
  const article = document.createElement('article');
  article.className = 'print-report print-exam';
  const info = examSummary(exam, { answers: {}, marks: {} });
  article.innerHTML = `<h1>${exam.title}</h1>
    <p>${exam.stage} · ${exam.minutes} Minuten · ${info.tasks} Aufgaben · ${info.possible} Punkte</p>
    <p><strong>Erlaubte Hilfsmittel:</strong> ${examAids(exam)}</p>
    ${exam.cases.map((item, caseIndex) => `<section><h2>Aufgabe ${caseIndex + 1}: ${item.title} (${caseLabel(casePoints(item))})</h2><p>${item.scenario}</p>
      ${(item.attachments ?? []).map((attachment, index) => `<h3>Anlage ${index + 1}: ${attachment.title}</h3><div>${attachment.body}</div>`).join('')}
      ${item.tasks.map((task, taskIndex) => `<div class="print-task"><h3>${taskLabel(taskIndex, task)} ${task.prompt} (${caseLabel(task.points)})</h3>
        ${taskTextOptions(task)}${isAutoTask(task) ? '' : '<div class="print-lines"></div>'}</div>`).join('')}</section>`).join('')}`;
  document.body.append(article);
  window.print();
}

function examReview(exam, attempt) {
  const info = examSummary(exam, attempt);
  return `<div class="reading exam-page">${examHeader(exam, ' · Ergebnis')}
    <section class="panel exam-intro"><h2>${attempt.finished === 'expired' ? 'Zeit abgelaufen' : 'Probeprüfung abgegeben'}</h2>
      <p>${info.answered} von ${info.tasks} Aufgaben beantwortet.</p>
      <p class="exam-score" data-exam-score role="status">${scoreMessage(exam, attempt)}</p>
      <p>${exam.cases.every(item => item.tasks.every(isAutoTask)) ? 'Die Aufgaben werden automatisch ausgewertet. Wie in der IHK-Prüfung gibt es Punkte nur für vollständig richtige Lösungen.' : 'Vergleiche deine Antworten mit den Bewertungskriterien und markiere, welche erfüllt sind. So bewerten auch die Prüfenden der IHK. Das Ergebnis dient deiner Übung.'}</p>
      ${exam.stage !== 'Training' ? `<p>${button('Zum Ergebnisrechner', '#rechner', 'quiet', 'target')}</p>` : ''}
    </section>
    <div class="exam-stack">${exam.cases.map((item, caseIndex) => `<section class="panel exam-case">
      <h2>Aufgabe ${caseIndex + 1}: ${item.title}</h2><p class="case-scenario">${item.scenario}</p>${caseAttachments(item)}
      ${item.tasks.map((task, taskIndex) => {
        const key = examTaskKey(caseIndex, taskIndex);
        const answer = attempt.answers[key];
        const mark = attempt.marks[key];
        const auto = isAutoTask(task);
        const earned = auto ? autoTaskPoints(task, answer) : 0;
        return `<div class="exam-task"><h3>${taskLabel(taskIndex, task)} ${task.prompt}</h3>
          <div class="submitted-answer${auto ? (earned === task.points ? ' answer-correct' : ' answer-wrong') : ''}"><strong>Deine Antwort${auto ? ` · ${earned} von ${caseLabel(task.points)}` : ''}</strong><div class="answer-body">${answerText(task, answer)}</div></div>
          ${examExplanation(task)}
          ${!auto && answeredTask(answer, task) ? markControls(task, key, mark) : ''}
        </div>`;
      }).join('')}
    </section>`).join('')}</div>
    <div class="action-row"><button type="button" class="button outline" data-exam-action="confirm-retry">Neue Runde</button>${button('Zur Übersicht', examBack(exam), 'primary')}</div>
    <dialog class="exam-dialog" data-exam-dialog><h2>Neue Probeprüfung starten?</h2>
      <p>Die neue Runde ersetzt dein gespeichertes Ergebnis für diesen Prüfungsteil.</p>
      <div class="action-row"><button type="button" class="button outline" data-exam-action="cancel">Ergebnis behalten</button>
        <button type="button" class="button primary" data-exam-action="restart">Timer starten</button></div>
    </dialog>
  </div>`;
}

function examScreen(exam, training) {
  if (training) return examTraining(exam);
  const attempt = getAttempt(exam);
  if (!attempt) return examIntro(exam);
  return attempt.finished ? examReview(exam, attempt) : examInProgress(exam, attempt);
}

function syncExamClock() {
  clearInterval(examInterval);
  const display = document.querySelector('[data-exam-timer]');
  if (!display) return;
  const exam = examFromRoute();
  examInterval = setInterval(() => {
    const attempt = getAttempt(exam);
    if (!attempt || attempt.finished) {
      paint(true);
      return;
    }
    display.textContent = remaining(attempt);
    display.classList.toggle('time-low', attempt.deadline - Date.now() <= 300_000);
  }, 1000);
}

function taskByKey(exam, key) {
  const [caseNumber, taskNumber] = key.split('.').map(Number);
  return exam.cases[caseNumber - 1]?.tasks[taskNumber - 1];
}

const examMain = document.querySelector('main');
function examInputEvent(event) {
  const input = event.target;
  const key = input.dataset?.examAnswer || input.dataset?.examPart;
  if (!key || (['radio', 'checkbox', 'select-one'].includes(input.type) && event.type !== 'change') ||
    (!['radio', 'checkbox', 'select-one'].includes(input.type) && event.type !== 'input')) return;
  const exam = examFromRoute();
  const attempt = exam && getAttempt(exam);
  if (!attempt) return;
  if (attempt.finished) {
    paint(true);
    return;
  }
  if (input.dataset.examPart) {
    const parts = [...examMain.querySelectorAll(`[data-exam-part="${key}"]`)];
    const task = taskByKey(exam, key);
    const indexed = parts.filter(part => part.dataset.index !== undefined);
    if (task?.type === 'calc') {
      attempt.answers[key] = JSON.stringify({ w: (parts.find(part => part.dataset.field === 'w')?.value ?? '').slice(0, 2000), r: indexed.map(part => part.value.slice(0, 20)) });
    } else if (['table', 'lines', 'diagram'].includes(task?.type)) {
      attempt.answers[key] = JSON.stringify(indexed.map(part => part.value === '' ? null : part.value.slice(0, 200)));
    } else attempt.answers[key] = input.type === 'checkbox'
      ? JSON.stringify(parts.filter(part => part.checked).map(part => Number(part.value)))
      : JSON.stringify(parts.map(part => part.value === '' ? null : Number(part.value)));
  } else {
    attempt.answers[key] = input.value.slice(0, 4000);
  }
  saveAttempt(exam, attempt);
  const info = examSummary(exam, attempt);
  examMain.querySelector('[data-exam-progress]').textContent = `${info.answered} von ${info.tasks} beantwortet`;
  examMain.querySelector('[data-exam-storage]').textContent = examDrafts.has(exam.id)
    ? 'Speichern ist in diesem Browser aktuell nicht möglich. Lass die Seite geöffnet.' : '';
}
examMain.addEventListener('input', examInputEvent);
examMain.addEventListener('change', examInputEvent);

examMain.addEventListener('change', event => {
  const key = event.target.dataset?.examCrit;
  if (!key) return;
  const exam = examFromRoute();
  const attempt = exam && getAttempt(exam);
  const task = exam && taskByKey(exam, key);
  if (!attempt?.finished || !task || isAutoTask(task)) return;
  const states = Array.isArray(attempt.marks[key]) ? [...attempt.marks[key]] : task.criteria.map(() => null);
  states[Number(event.target.dataset.index)] = Number(event.target.value);
  attempt.marks[key] = states;
  saveAttempt(exam, attempt);
  const points = markPoints(task, states);
  examMain.querySelector(`[data-exam-mark-total="${key}"]`).textContent = points === null
    ? 'Bewerte alle Kriterien dieser Aufgabe.' : `${points} von ${caseLabel(task.points)}`;
  examMain.querySelector('[data-exam-score]').textContent = scoreMessage(exam, attempt);
});

examMain.addEventListener('click', event => {
  const caseButton = event.target.closest('[data-exam-case]');
  const action = event.target.closest('[data-exam-action]')?.dataset.examAction;
  if (!action && !caseButton) return;
  const exam = examFromRoute();
  if (!exam) return;
  if (action === 'print') {
    printExam(exam);
    return;
  }
  const attempt = getAttempt(exam);
  if ((action === 'start' && !attempt) || (action === 'restart' && attempt?.finished)) {
    saveAttempt(exam, newAttempt(exam));
    paint(true);
    return;
  }
  if (!attempt) return;
  const dialog = examMain.querySelector('[data-exam-dialog]');
  if (action === 'cancel') {
    dialog?.close();
    return;
  }
  if (action === 'confirm-retry' && attempt.finished) {
    dialog.showModal();
    return;
  }
  if (attempt.finished) {
    paint(true);
    return;
  }
  if (action === 'confirm') {
    const info = examSummary(exam, attempt);
    const unanswered = info.tasks - info.answered;
    dialog.querySelector('[data-exam-confirm-copy]').textContent = unanswered
      ? `${unanswered} ${unanswered === 1 ? 'Aufgabe ist' : 'Aufgaben sind'} noch offen. Nach der Abgabe siehst du die Musterlösungen.`
      : 'Du hast alle Aufgaben beantwortet. Nach der Abgabe siehst du die Musterlösungen.';
    dialog.showModal();
    return;
  }
  if (action === 'finish') {
    attempt.finished = 'submitted';
    saveAttempt(exam, attempt);
    paint(true);
    return;
  }
  if (caseButton && exam.cases[Number(caseButton.dataset.examCase)]) {
    attempt.index = Number(caseButton.dataset.examCase);
    saveAttempt(exam, attempt);
    paint(true);
  }
});
