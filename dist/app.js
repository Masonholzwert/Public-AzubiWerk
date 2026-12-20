const icons = {
  chevron: '<path d="m6 9 6 6 6-6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4m-7 9 2 2 4-4"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4m-5 0h10"/>',
  network: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4m-6 4v-4h12v4"/>',
  shield: '<path d="M12 22c5-2 8-5.5 8-11V5l-8-3-8 3v6c0 5.5 3 9 8 11zM8 12l3 3 5-5"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-1a6 6 0 0 1 12 0v1m1-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v1"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/>',
  book: '<path d="M12 6v15M3 4h4a5 5 0 0 1 5 3 5 5 0 0 1 5-3h4v14h-5a5 5 0 0 0-4 3 5 5 0 0 0-4-3H3z"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
  chart: '<path d="M4 3v17h17M9 15v-4m5 4V7m5 8V4"/>',
  flame: '<path d="M12 22c4 0 7-2.8 7-6.5 0-2.4-1.6-4.1-2.6-5.3-.1 1.8-1 2.2-1.6 2.4C15 7.8 12.3 4 11 2c.2 4.2-1.2 5.2-3.1 7.2C6 11.1 5 13.2 5 15.5 5 19.2 8 22 12 22Z"/><path d="M12 22a3 3 0 0 0 3-3c0-1.5-1.5-2.8-3-4-1.5 1.2-3 2.5-3 4a3 3 0 0 0 3 3Z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  arrowLeft: '<path d="m15 6-6 6 6 6"/>',
  arrowRight: '<path d="m9 6 6 6-6 6"/>',
  case: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12a24 24 0 0 0 18 0m-9 1v2"/>',
  calculator: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h1m6 0h1m-8 3h1m6 0h1m-8 3h1m6 0h1"/>',
  clipboard: '<path d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="8" y="3" width="8" height="4" rx="1"/><path d="M8 12h8m-8 4h6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  play: '<path d="m9 6 9 6-9 6z" fill="currentColor" stroke="none"/>',
  spark: '<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z"/>',
  trophy: '<path d="M8 21h8m-4-4v4M7 4h10v7a5 5 0 0 1-10 0zM7 6H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4"/>'
};
function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

const allLessons = modules.flatMap(module => module.lessons.map(lesson => ({ ...lesson, module })));
const goal = 3;
const storageKey = 'azubi-kompass-v1';
const main = document.querySelector('main');
let progress = loadProgress();
let session;
let activeRoute;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.completed && Array.isArray(saved.days) && Number.isInteger(saved.quizzes)) return saved;
  } catch {
    // Learning remains possible when browser storage is unavailable.
  }
  return { completed: {}, days: [], quizzes: 0 };
}

function localDay(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  const two = number => String(number).padStart(2, '0');
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}

function stats() {
  const monday = localDay(-((new Date().getDay() + 6) % 7));
  const finished = allLessons.filter(lesson => progress.completed[lesson.id]);
  let streak = 0;
  let offset = progress.days.includes(localDay()) ? 0 : -1;
  while (progress.days.includes(localDay(offset))) {
    streak++;
    offset--;
  }
  return {
    done: finished.length,
    weekly: finished.filter(lesson => progress.completed[lesson.id].firstDay >= monday).length,
    streak
  };
}

function recordResult() {
  const today = localDay();
  if (!progress.days.includes(today)) progress.days.push(today);
  if (session.lesson) {
    const past = progress.completed[session.lesson.id];
    progress.completed[session.lesson.id] = {
      firstDay: past?.firstDay ?? today,
      best: Math.max(past?.best ?? 0, session.correct)
    };
  } else if (!session.ap1) {
    progress.quizzes++;
  } else {
    saveAp1Best(session.ap1, session.correct, session.questions.length);
  }
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    document.querySelector('.footer span:last-child').textContent = 'Der Browser kann deinen Lernstand gerade nicht dauerhaft speichern.';
  }
}

function button(label, href, kind = 'primary', symbol) {
  return `<a class="button ${kind}" href="${href}">${symbol ? icon(symbol) : ''}${label}</a>`;
}

function meter(value, max, label) {
  return `<progress value="${value}" max="${max}" aria-label="${label}">${value} von ${max}</progress>`;
}

function metrics() {
  const { done, weekly, streak } = stats();
  return `<div class="metrics">
    <article class="metric"><span class="tile lilac">${icon('book')}</span><div><strong>${done} <small>/ ${allLessons.length}</small></strong><span>Lektionen abgeschlossen</span></div></article>
    <article class="metric"><span class="tile peach">${icon('flame')}</span><div><strong>${streak} <small>${streak === 1 ? 'Tag' : 'Tage'}</small></strong><span>Lernserie</span></div></article>
    <article class="metric"><span class="tile mint">${icon('target')}</span><div><strong>${Math.min(weekly, goal)} <small>/ ${goal}</small></strong><span>Wochenziel</span></div></article>
  </div>`;
}

function moduleCards() {
  return `<div class="module-grid">${modules.map(module => {
    const done = module.lessons.filter(lesson => progress.completed[lesson.id]).length;
    return `<article class="module-card">
      <div class="module-top"><span class="tile ${module.tone}">${icon(module.icon)}</span><span class="category ${module.tone}">${module.category}</span></div>
      <h3>${module.title}</h3>
      <p>${module.description}</p>
      <div class="module-meta"><span>${done} von ${module.lessons.length} Lektionen</span><strong>${Math.round(done / module.lessons.length * 100)} %</strong></div>
      ${meter(done, module.lessons.length, `Fortschritt in ${module.title}`)}
      ${button('Modul öffnen', `#modul/${module.id}`, 'outline')}
    </article>`;
  }).join('')}</div>`;
}

function listModules() {
  return `<div class="page-head"><h1>Lernmodule</h1><p>Wähle ein Thema und starte mit einer kurzen Lektion.</p></div>${moduleCards()}`;
}

function moduleDetail(module) {
  return `<div class="reading">
    <a class="back" href="#module">Alle Lernmodule</a>
    <div class="page-head"><span class="tile ${module.tone}">${icon(module.icon)}</span><h1>${module.title}</h1><p>${module.description}</p></div>
    <div class="lesson-list">${module.lessons.map(lesson => `<a class="lesson-row" href="#lektion/${lesson.id}">
      <span class="tile ${module.tone}">${icon(progress.completed[lesson.id] ? 'check' : 'book')}</span>
      <span><strong>${lesson.title}</strong><small>${lesson.minutes} Min. · ${progress.completed[lesson.id] ? `Bester Versuch: ${progress.completed[lesson.id].best}/${lesson.questions.length} richtig` : lesson.questions.length + ' Übungsfragen'}</small></span>
      <span class="row-action">${progress.completed[lesson.id] ? 'Wiederholen' : 'Öffnen'}</span>
    </a>`).join('')}</div></div>`;
}

function lessonDetail(lesson) {
  return `<div class="reading">
    <a class="back" href="#modul/${lesson.module.id}">${lesson.module.title}</a>
    <div class="page-head"><span class="category ${lesson.module.tone}">${lesson.module.category}</span><h1>${lesson.title}</h1><p>${lesson.intro}</p></div>
    <article class="panel lesson-content">
      ${lesson.notes.map(([heading, detail]) => `<section><h2>${heading}</h2><p>${detail}</p></section>`).join('')}
      ${lesson.source ? `<p class="source"><a href="${lesson.source[1]}" target="_blank" rel="noopener noreferrer">${lesson.source[0]}</a></p>` : ''}
      ${button('Übung starten', `#uebung/${lesson.id}`, 'primary', 'play')}
    </article>
  </div>`;
}

function quizIntro() {
  return `<div class="reading"><div class="page-head"><span class="tile lilac">${icon('bolt')}</span><h1>Wissenscheck</h1><p>Teste dein Wissen mit sechs zufällig ausgewählten Fragen aus allen Lernmodulen.</p></div>
    <div class="panel quiz-intro"><h2>Gemischtes Quiz</h2><p>Zu jeder Antwort bekommst du eine Erklärung. Am Ende siehst du dein Ergebnis.</p>
      ${button('Quiz starten', '#quiz/start', 'primary', 'play')}
    </div></div>`;
}

function startQuiz(lesson) {
  const questions = lesson ? lesson.questions : allLessons.map(item => {
    return item.questions[Math.floor(Math.random() * item.questions.length)];
  });
  return { lesson, questions, index: 0, correct: 0, selected: null, finished: false };
}

function quizScreen() {
  const { lesson, ap1, title, questions, index, correct, selected, finished } = session;
  const back = ap1 ? '#lernen' : lesson ? `#lektion/${lesson.id}` : '#quiz';
  const backLabel = ap1 ? 'AP1-Themen' : lesson ? lesson.title : 'Wissenscheck';

  if (finished) {
    return `<div class="reading"><a class="back" href="${back}">${backLabel}</a>
      <section class="panel result"><span class="tile lilac">${icon('trophy')}</span><h1>${ap1 ? 'Übung abgeschlossen' : lesson ? 'Lektion abgeschlossen' : 'Quiz abgeschlossen'}</h1>
      <p class="score">${correct} <small>/ ${questions.length}</small></p><p>Fragen richtig beantwortet</p>
      <div class="quiz-actions"><button class="button outline" type="button" data-action="retry">Wiederholen</button>${button(ap1 ? 'Zu den Themen' : lesson ? 'Zum Modul' : 'Zum Fortschritt', ap1 ? '#lernen' : lesson ? `#modul/${lesson.module.id}` : '#fortschritt')}</div></section></div>`;
  }

  const [prompt, choices, answer, explanation] = questions[index];
  return `<div class="reading">
    <a class="back" href="${back}">${backLabel}</a>
    <section class="panel quiz-panel">
      <div class="module-meta"><span>Frage ${index + 1} von ${questions.length}</span><strong>${title ?? (lesson ? 'Lektionsübung' : 'Gemischtes Quiz')}</strong></div>
      ${meter(index + (selected === null ? 0 : 1), questions.length, 'Beantwortete Quizfragen')}
      <h1>${prompt}</h1>
      <div class="answers">${choices.map((choice, item) => {
        let status = '';
        if (selected !== null && item === answer) status = 'correct';
        if (selected === item && item !== answer) status = 'incorrect';
        return `<button type="button" class="answer ${status}" data-answer="${item}" ${selected === null ? '' : 'disabled'}><span>${String.fromCharCode(65 + item)}</span>${choice}${status === 'correct' ? icon('check') : ''}</button>`;
      }).join('')}</div>
      ${selected === null ? '' : `<div class="feedback ${selected === answer ? 'good' : 'review'}" role="status"><strong>${selected === answer ? 'Richtig!' : 'Noch nicht richtig.'}</strong> ${explanation}</div>
        <button type="button" class="button primary next" data-action="next">${index + 1 === questions.length ? 'Ergebnis ansehen' : 'Nächste Frage'}</button>`}
    </section>
  </div>`;
}

function progressScreen() {
  const { weekly } = stats();
  return `<div class="page-head"><h1>Dein Fortschritt</h1><p>Sieh, was du schon geschafft hast und was diese Woche noch vor dir liegt.</p></div>
  ${metrics()}
  <div class="progress-grid">
    <section class="panel"><div class="module-top"><span class="tile mint">${icon('target')}</span></div><h2>Dein Wochenziel</h2>
      <p>${weekly >= goal ? 'Wochenziel erreicht!' : `Schließe noch ${goal - weekly} ${goal - weekly === 1 ? 'neue Lektion' : 'neue Lektionen'} ab, um dein Wochenziel zu erreichen.`}</p>
      ${meter(Math.min(weekly, goal), goal, 'Wochenziel')}
    </section>
    <section class="panel"><div class="module-top"><span class="tile peach">${icon('bolt')}</span></div><h2>Gemischte Quizrunden</h2>
      <p><strong>${progress.quizzes}</strong> ${progress.quizzes === 1 ? 'Runde' : 'Runden'} abgeschlossen.</p>
      ${button('Zum Quiz', '#quiz', 'outline')}
    </section>
  </div>
  <section class="dashboard-section"><div class="section-head"><h2>Lernmodule im Überblick</h2></div>${moduleCards()}</section>`;
}

function paint(focus = false) {
  const route = location.hash.slice(1) || 'uebersicht';
  const [page, id, mode] = route.split('/');
  const exam = examFromRoute();
  const module = modules.find(item => item.id === id);
  const lesson = allLessons.find(item => item.id === id);
  const ap1Route = page === 'ap1' && (id === 'gemischt' || ap1Topics.some(topic => topic.id === id));
  const quizRoute = ap1Route || (page === 'quiz' && id === 'start') || (page === 'uebung' && lesson);
  if (route !== activeRoute) {
    activeRoute = route;
    session = ap1Route ? startAP1(id) : quizRoute ? startQuiz(lesson) : null;
    if (page !== 'bericht') reportDraft = undefined;
  }

  syncExamPart(page, id, mode);
  let view;
  if (quizRoute) view = quizScreen();
  else if (page === 'modul' && module) view = moduleDetail(module);
  else if (page === 'lektion' && lesson) view = lessonDetail(lesson);
  else if (page === 'quiz') view = quizIntro();
  else if (page === 'lernen') view = ap1Screen();
  else if (page === 'berufsuebung') view = careerPracticeScreen(id === 'lernen');
  else if (page === 'pruefungen') view = examsHome(id);
  else if (page === 'ap2') view = ap2Home();
  else if (page === 'pruefung' && exam) view = examScreen(exam, mode === 'training');
  else if (page === 'rechner') view = resultCalculator();
  else if (page === 'projekt' && ap2Tracks[id]) view = projectTrainer(id);
  else if (page === 'berichte') view = reportHome();
  else if (page === 'bericht' && id && validMonday(id)) view = reportEditor(id);
  else if (page === 'toolbox') view = toolboxScreen();
  else if (page === 'module') view = listModules();
  else if (page === 'fortschritt') view = progressScreen();
  else if (page === 'uebersicht') view = itOverview();
  else view = `<div class="page-head"><h1>Seite nicht gefunden</h1>${button('Zur Übersicht', '#uebersicht')}</div>`;

  main.innerHTML = view;
  syncExamClock();
  updateNav(page, id, mode);
  if (focus) main.focus();
}

main.addEventListener('click', event => {
  const answer = event.target.closest('[data-answer]');
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (!session) return;
  if (answer && session.selected === null) {
    session.selected = Number(answer.dataset.answer);
    if (session.selected === session.questions[session.index][2]) session.correct++;
    paint();
    main.querySelector('.next').focus({ preventScroll: true });
  }
  if (action === 'next' && session.selected !== null && !session.finished) {
    if (session.index + 1 === session.questions.length) {
      session.finished = true;
      recordResult();
    } else {
      session.index++;
      session.selected = null;
    }
    paint(true);
  }
  if (action === 'retry') {
    session = session.ap1 ? startAP1(session.ap1) : startQuiz(session.lesson);
    paint(true);
  }
});

document.querySelector('.skip')?.addEventListener('click', event => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView();
});

for (const node of document.querySelectorAll('[data-icon]')) node.innerHTML = icon(node.dataset.icon);
window.addEventListener('hashchange', () => paint(true));
paint();
