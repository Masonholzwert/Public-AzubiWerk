// Trainer for the AP2 project exam: Projektantrag check, 15-minute presentation with hard stop, Fachgespräch drill.
const projectTrainerKey = 'azubi-kompass-projekt-v1';
const projectPhases = ['Ist-Analyse und Planung', 'Entwurf und Entscheidung', 'Umsetzung', 'Test und Abnahme', 'Übergabe und Dokumentation'];
const projectChecklist = [
  'Ausgangssituation und Ist-Zustand sind beschrieben.',
  'Das Projektziel ist messbar formuliert (Soll-Zustand).',
  'Der eigene Anteil ist klar von Arbeiten anderer abgegrenzt.',
  'Die Zeitplanung ist nach Phasen gegliedert und hält die Stundenvorgabe ein.',
  'Es gibt eine echte Entscheidung zwischen Alternativen, die du begründen kannst.',
  'Die Vorgaben deiner IHK zur Dokumentation (Seitenzahl, Schrift, Anlagen) sind geprüft.',
  'Hilfsmittel mit generativer KI sind in einer Tabelle ausgewiesen, falls du welche nutzt.',
  'Der Projektantrag ist genehmigt, bevor das Projekt beginnt.'
];
const fachgespraechQuestions = [
  ['Warum haben Sie sich für diese Lösung entschieden und nicht für eine Alternative?', 'Nenne die Kriterien und wie du sie gewichtet hast, etwa in einer Nutzwertanalyse. Vergleiche mindestens eine echte Alternative mit denselben Kriterien.'],
  ['Wie haben Sie die Wirtschaftlichkeit Ihres Projekts beurteilt?', 'Stelle Projektkosten (Personal, Sachmittel, Lizenzen) dem Nutzen gegenüber. Amortisationszeit = Projektkosten ÷ Einsparung je Zeiteinheit.'],
  ['Was hätten Sie getan, wenn Ihr Zeitplan nicht gehalten hätte?', 'Erkläre Puffer, Priorisierung nach Muss- und Kann-Anforderungen und die frühzeitige Abstimmung mit dem Auftraggeber.'],
  ['Wie haben Sie die Qualität Ihres Ergebnisses nachgewiesen?', 'Beschreibe Testkonzept, konkrete Testfälle mit erwartetem Ergebnis und die Abnahme durch den Auftraggeber.'],
  ['Welche Risiken gab es, und wie sind Sie damit umgegangen?', 'Nenne ein konkretes Risiko, seine Auswirkung und deine Gegenmaßnahme, zum Beispiel eine Rückfalloption.'],
  ['Was genau war Ihr eigener Anteil am Projekt?', 'Trenne klar zwischen deiner Arbeit, Vorgaben und der Arbeit von Kollegen oder Dienstleistern.'],
  ['Wie haben Sie Datenschutz und IT-Sicherheit berücksichtigt?', 'Nenne betroffene Daten, Rechte und Rollen, Schutzmaßnahmen und wer sie geprüft oder freigegeben hat.'],
  ['Was würden Sie heute anders machen?', 'Nenne eine ehrliche, konkrete Verbesserung und begründe sie. Das ist kein Eingeständnis eines Fehlers, sondern Reflexion.'],
  ['Wie haben Sie die Nutzer eingebunden und das Ergebnis übergeben?', 'Erkläre Anforderungsaufnahme, Schulung oder Anleitung und wer den Betrieb nach der Übergabe verantwortet.'],
  ['Ihr Zeitplan weicht vom Antrag ab. Wie erklären Sie das?', 'Nenne die Abweichung in Stunden, ihre Ursache und wie du sie ausgeglichen hast. Abweichungen sind erlaubt, wenn sie begründet sind.'],
  ['Erklären Sie einen Fachbegriff aus Ihrer Präsentation genauer.', 'Prüfende fragen gern eine Ebene tiefer. Bereite zu jedem Fachbegriff auf deinen Folien eine kurze Erklärung mit Beispiel vor.'],
  ['Welche Lösung hätten Sie bei doppeltem Budget gewählt?', 'Zeige, dass du Alternativen kennst, und begründe, warum die gewählte Lösung für den Auftrag trotzdem angemessen war.'],
  ['Wie wird Ihre Lösung künftig gewartet und weiterentwickelt?', 'Nenne Zuständigkeiten, Dokumentation, Updates oder Monitoring und mögliche nächste Ausbaustufen.'],
  ['Welche rechtlichen oder vertraglichen Fragen mussten Sie klären?', 'Denke an Lizenzen, Datenschutz, Verträge mit Dienstleistern oder interne Freigaben.']
];

let projectTimer = null;

function readProjectTrainer() {
  const saved = readLocal(projectTrainerKey, {});
  return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
}

function projectState(track) {
  const saved = readProjectTrainer()[track];
  return { hours: {}, checks: {}, title: '', ...(saved && typeof saved === 'object' ? saved : {}) };
}

function saveProjectState(track, state) {
  const saved = readProjectTrainer();
  saved[track] = state;
  writeLocal(projectTrainerKey, saved);
}

function projectTrainerCard(track) {
  return `<article class="module-card exam-card">
    <div class="module-top"><span class="category lilac">15 + 15 Min.</span><span class="category">Trainer</span></div>
    <h3 class="exam-card-title">Projekt-Trainer</h3><p>Projektantrag prüfen, Präsentation mit hartem Abbruch nach 15 Minuten und zufällige Fragen fürs Fachgespräch.</p>
    <div class="action-row">${button('Trainer öffnen', '#projekt/' + track, 'primary')}</div>
  </article>`;
}

function projectHoursSummary(track, state) {
  const limit = track === 'anwendungsentwicklung' ? 80 : 40;
  const values = projectPhases.map((_, index) => Number(state.hours[index]) || 0);
  const total = values.reduce((a, b) => a + b, 0);
  const docShare = total ? values[4] / total * 100 : 0;
  const notes = [];
  if (!total) notes.push(['', 'Trage deine geplanten Stunden je Phase ein.']);
  else {
    if (total > limit) notes.push(['fail', `${total} Stunden liegen über der Vorgabe von ${limit} Stunden. Ein solcher Antrag wird abgelehnt.`]);
    else if (total < limit * 0.9) notes.push(['warn', `${total} Stunden liegen mehr als 10 % unter der Vorgabe von ${limit} Stunden. Prüfe, ob das Projekt genug Umfang hat.`]);
    else notes.push(['ok', `${total} von ${limit} Stunden geplant.`]);
    if (docShare > 15) notes.push(['warn', `Die Dokumentation macht ${Math.round(docShare)} % aus. Viele IHKs erwarten 10 bis 15 %.`]);
  }
  return { limit, total, notes };
}

function formatClock(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

function projectTrainer(track) {
  const state = projectState(track);
  const { limit, total, notes } = projectHoursSummary(track, state);
  const trackQuestions = (projectExamTopics[track]?.prompts ?? []);
  return `<div class="reading exam-page">
    <a class="back" href="#pruefungen/ap2">Zurück zu den AP2-Probeprüfungen</a>
    <div class="page-head"><span class="category lilac">AP2 · Betriebliche Projektarbeit</span><h1>Projekt-Trainer</h1>
      <p>${occupationsById[track]}. Der Prüfungsbereich zählt 50 % der Gesamtnote: Dokumentation sowie Präsentation und Fachgespräch je zur Hälfte.</p></div>
    <section class="panel project-section" aria-labelledby="antrag-heading">
      <h2 id="antrag-heading">1. Projektantrag prüfen</h2>
      <label class="project-title">Thema deines Projekts <input type="text" maxlength="160" data-project-field="title" value="${textHTML(state.title)}" placeholder="z. B. Einführung eines Ticketsystems für den Service Desk"></label>
      <h3>Zeitplanung (höchstens ${limit} Stunden)</h3>
      <div class="project-hours">${projectPhases.map((phase, index) => `<label>${phase}<input type="number" min="0" max="${limit}" step="0.5" data-project-hours="${index}" value="${state.hours[index] ?? ''}"> h</label>`).join('')}
        <p class="project-total"><strong>Summe: ${total} h</strong></p></div>
      <ul class="calc-checks">${notes.map(([kind, text]) => `<li class="${kind}">${text}</li>`).join('')}</ul>
      <h3>Checkliste</h3>
      <div class="project-checks">${projectChecklist.map((item, index) => `<label><input type="checkbox" data-project-check="${index}" ${state.checks[index] ? 'checked' : ''}> ${item}</label>`).join('')}</div>
      <p class="small-note">Nicht offengelegte KI-Nutzung gilt als Täuschung und wird mit 0 Punkten bewertet. Die genauen Vorgaben zur Dokumentation unterscheiden sich je IHK.</p>
    </section>
    <section class="panel project-section" aria-labelledby="praes-heading">
      <h2 id="praes-heading">2. Präsentation (höchstens 15 Minuten)</h2>
      <p>Halte deine Präsentation laut. Plane 13 bis 15 Minuten. Nach 15 Minuten bricht der Prüfungsausschuss ab, egal wie weit du bist.</p>
      <div class="project-clock" data-project-clock="praes"><output role="timer" aria-label="Präsentationszeit">00:00</output><p data-project-status="praes">Bereit.</p></div>
      <div class="action-row"><button type="button" class="button primary" data-project-timer="praes">Präsentation starten</button>
        <button type="button" class="button outline" data-project-stop>Stopp</button></div>
    </section>
    <section class="panel project-section" aria-labelledby="fg-heading">
      <h2 id="fg-heading">3. Fachgespräch (etwa 15 Minuten)</h2>
      <p>Das Fachgespräch bezieht sich auf Inhalt und Umfeld deines Projekts. Ziehe Fragen, antworte laut in ganzen Sätzen und öffne erst danach den Hinweis.</p>
      <div class="project-clock" data-project-clock="fg"><output role="timer" aria-label="Zeit im Fachgespräch">00:00</output><p data-project-status="fg">Bereit.</p></div>
      <div class="action-row"><button type="button" class="button primary" data-project-timer="fg">Fachgespräch starten</button>
        <button type="button" class="button outline" data-project-question>Nächste Frage</button></div>
      <div class="project-question" data-project-question-box aria-live="polite"></div>
      <script type="application/json" data-project-bank>${JSON.stringify([...fachgespraechQuestions, ...trackQuestions]).replaceAll('<', '\\u003c')}</script>
    </section>
    <p class="small-note">${button('Schriftliche Reflexion zum Projekt üben', '#pruefung/it-projekt-' + track, 'quiet', 'clock')}</p>
  </div>`;
}

function stopProjectTimer() {
  clearInterval(projectTimer?.interval);
  projectTimer = null;
}

function startProjectTimer(kind) {
  stopProjectTimer();
  const started = Date.now();
  const limit = 15 * 60;
  const tick = () => {
    const box = document.querySelector(`[data-project-clock="${kind}"]`);
    if (!box) return stopProjectTimer();
    const seconds = Math.min(limit, Math.floor((Date.now() - started) / 1000));
    box.querySelector('output').textContent = formatClock(seconds);
    const status = box.querySelector('[data-project-status]');
    box.classList.toggle('time-low', kind === 'praes' && seconds >= 13 * 60);
    if (kind === 'praes') {
      status.textContent = seconds >= limit ? 'Abbruch: Die 15 Minuten sind um. In der Prüfung endet die Präsentation hier.'
        : seconds >= 13 * 60 ? 'Gute Länge. Komm jetzt zum Schluss.' : seconds >= 10 * 60 ? 'Noch zu kurz für eine volle Präsentation.' : 'Läuft …';
    } else {
      status.textContent = seconds >= limit ? 'Das Fachgespräch ist zu Ende.' : 'Läuft …';
    }
    if (seconds >= limit) stopProjectTimer();
  };
  projectTimer = { kind, interval: setInterval(tick, 500) };
  tick();
}

function showProjectQuestion() {
  const bank = JSON.parse(document.querySelector('[data-project-bank]')?.textContent || '[]');
  const box = document.querySelector('[data-project-question-box]');
  if (!bank.length || !box) return;
  const last = Number(box.dataset.last ?? -1);
  let index = Math.floor(Math.random() * bank.length);
  if (bank.length > 1 && index === last) index = (index + 1) % bank.length;
  box.dataset.last = index;
  const title = projectState(location.hash.split('/')[1]).title;
  box.innerHTML = `<h3>${title ? `Zu deinem Projekt „${textHTML(title)}“: ` : ''}${textHTML(bank[index][0])}</h3>
    <details><summary>Hinweis zur Antwort</summary><div class="exam-explanation"><p>${textHTML(bank[index][1])}</p></div></details>`;
}

document.querySelector('main').addEventListener('change', event => {
  const [page, track] = location.hash.slice(1).split('/');
  if (page !== 'projekt' || !ap2Tracks[track]) return;
  const target = event.target;
  const state = projectState(track);
  if (target.dataset.projectHours) {
    const value = target.value === '' ? '' : Math.max(0, Math.min(200, Number(target.value)));
    state.hours[target.dataset.projectHours] = value;
  } else if (target.dataset.projectCheck) {
    state.checks[target.dataset.projectCheck] = target.checked;
  } else if (target.dataset.projectField === 'title') {
    state.title = target.value.slice(0, 160);
  } else return;
  saveProjectState(track, state);
  if (target.dataset.projectHours) paint();
});

document.querySelector('main').addEventListener('click', event => {
  if (!location.hash.startsWith('#projekt/')) return;
  const timer = event.target.closest('[data-project-timer]');
  if (timer) startProjectTimer(timer.dataset.projectTimer);
  if (event.target.closest('[data-project-stop]')) stopProjectTimer();
  if (event.target.closest('[data-project-question]')) showProjectQuestion();
});

window.addEventListener('hashchange', () => {
  if (!location.hash.startsWith('#projekt/')) stopProjectTimer();
});
