const sharedAp1Note = 'Die AP1 ist für alle sieben IT-Ausbildungen gleich.';

function occupationPicker(hint = 'Wird in neue Wochenberichte übernommen.', itOnly = false) {
  const active = currentOccupation();
  const specialistPrefix = 'Fachinformatiker/in – ';
  const specialties = occupations.filter(job => job.startsWith(specialistPrefix));
  const otherJobs = occupations.filter(job => !job.startsWith(specialistPrefix));
  const options = (jobs, displayName = job => job) => jobs.map(job => `
    <label class="occupation-option" data-occupation-option>
      <input type="radio" name="occupation" value="${textHTML(job)}" ${job === active ? 'checked' : ''}>
      <span>${textHTML(displayName(job))}</span>
    </label>`).join('');

  return `<div class="occupation-picker">
    <button type="button" class="occupation-trigger" aria-haspopup="dialog" aria-controls="occupation-dialog" aria-describedby="occupation-hint" data-open-occupation>
      <span class="tile lilac">${icon('case')}</span>
      <span class="occupation-trigger-text"><span class="occupation-label">Dein Ausbildungsberuf</span>
        <strong>${textHTML(active || (itOnly ? 'IT-Ausbildung auswählen' : 'Ausbildung auswählen'))}</strong></span>
      ${active ? '<span class="occupation-edit" aria-hidden="true">Ändern</span>' : icon('chevron')}
    </button>
    <p class="occupation-hint" id="occupation-hint">${textHTML(hint)}</p>
    <span class="sr-only" data-occupation-status role="status"></span>
    <dialog class="occupation-dialog" id="occupation-dialog" aria-labelledby="occupation-dialog-title">
      <form data-occupation-form>
        <div class="occupation-dialog-header"><h2 id="occupation-dialog-title">Ausbildungsberuf auswählen</h2>
          <button type="button" class="occupation-close" aria-label="Schließen" data-close-occupation>${icon('close')}</button>
        </div>
        ${itOnly ? '' : `<div class="occupation-search">
          <label for="occupation-search">Ausbildungsberuf suchen</label>
          <input id="occupation-search" type="search" data-occupation-search autocomplete="off" placeholder="z. B. Büromanagement">
          <p data-occupation-count role="status">${allOccupationNames.length} Auswahlmöglichkeiten</p>
        </div>`}
        <div class="occupation-choices">
          <fieldset><legend>Fachinformatiker/in</legend>${options(specialties, job => job.slice(specialistPrefix.length))}</fieldset>
          <fieldset><legend>Weitere IT-Ausbildungen</legend>${options(otherJobs)}</fieldset>
          ${itOnly ? '' : `<fieldset><legend>Weitere Ausbildungsberufe A–Z</legend>${options(otherOccupationEntries.map(([job]) => job))}</fieldset>
            <p class="occupation-empty" data-occupation-empty hidden>Keine passenden Ausbildungsberufe gefunden.</p>
            <a class="occupation-source" href="${occupationCatalogSource}" target="_blank" rel="noopener noreferrer">Quelle: BIBB-Berufesuche</a>`}
        </div>
        <div class="occupation-dialog-footer">
          <p class="occupation-error" data-occupation-error role="status"></p>
          ${active ? '<button type="button" class="button quiet" data-clear-occupation>Auswahl zurücksetzen</button>' : ''}
          <button type="submit" class="button primary">Übernehmen</button>
        </div>
      </form>
    </dialog>
  </div>`;
}

const occupationMain = document.querySelector('main');
function commitOccupation(form, value) {
  const feedback = form.querySelector('[data-occupation-error]');
  if (value !== '' && !occupationNameSet.has(value)) {
    feedback.textContent = 'Wähle zuerst einen Ausbildungsberuf aus.';
    return;
  }
  if (!writeLocal(occupationKey, value)) {
    feedback.textContent = 'Deine Auswahl konnte nicht gespeichert werden.';
    return;
  }
  form.closest('dialog').close();
  paint();
  occupationMain.querySelector('[data-open-occupation]').focus({ preventScroll: true });
  occupationMain.querySelector('[data-occupation-status]').textContent = value ? 'Auswahl gespeichert.' : 'Auswahl zurückgesetzt.';
}

occupationMain.addEventListener('click', event => {
  const trigger = event.target.closest('[data-open-occupation]');
  if (trigger) {
    const dialog = document.getElementById(trigger.getAttribute('aria-controls'));
    const form = dialog.querySelector('form');
    form.reset();
    const search = form.querySelector('[data-occupation-search]');
    if (search) filterOccupations(form, '');
    dialog.querySelector('[data-occupation-error]').textContent = '';
    dialog.showModal();
    const option = search ?? dialog.querySelector('input:checked') ?? dialog.querySelector('input[type="radio"]');
    option?.focus();
    return;
  }
  const close = event.target.closest('[data-close-occupation]');
  if (close) close.closest('dialog').close();
  const clear = event.target.closest('[data-clear-occupation]');
  if (clear) commitOccupation(clear.form, '');
});

function filterOccupations(form, query) {
  let matches = 0;
  for (const group of form.querySelectorAll('fieldset')) {
    let groupMatches = 0;
    for (const option of group.querySelectorAll('[data-occupation-option]')) {
      const match = !query.trim() || occupationMatches(option.querySelector('input').value, query);
      option.hidden = !match;
      if (match) groupMatches++;
    }
    group.hidden = groupMatches === 0;
    matches += groupMatches;
  }
  form.querySelector('[data-occupation-count]').textContent = query.trim()
    ? `${matches} Treffer`
    : `${matches} Auswahlmöglichkeiten`;
  form.querySelector('[data-occupation-empty]').hidden = matches > 0;
}

occupationMain.addEventListener('input', event => {
  if (event.target.matches('[data-occupation-search]')) {
    const form = event.target.form;
    filterOccupations(form, event.target.value);
    form.querySelector('[data-occupation-error]').textContent = '';
  }
});

occupationMain.addEventListener('keydown', event => {
  if (event.key === 'Enter' && event.target.matches('[data-occupation-search]')) event.preventDefault();
});

occupationMain.addEventListener('submit', event => {
  const form = event.target;
  if (!form.matches('[data-occupation-form]')) return;
  event.preventDefault();
  commitOccupation(form, new FormData(form).get('occupation'));
});

const startExamPartKey = 'azubi-kompass-start-part-v1';
let startExamPart = readLocal(startExamPartKey, 'ap1') === 'ap2' ? 'ap2' : 'ap1';

occupationMain.addEventListener('click', event => {
  const part = event.target.closest('[data-start-part]')?.dataset.startPart;
  if (part !== 'ap1' && part !== 'ap2') return;
  if (part === startExamPart) return;
  startExamPart = part;
  writeLocal(startExamPartKey, part);
  paint();
  occupationMain.querySelector(`[data-start-part="${part}"]`).focus({ preventScroll: true });
});

// One AP1/AP2 choice for the whole app: the part you last opened is remembered everywhere.
function syncExamPart(page, id, mode) {
  let part;
  if (page === 'lernen' || page === 'ap1' || (page === 'pruefungen' && id !== 'ap2')) part = 'ap1';
  if (page === 'ap2' || (page === 'pruefungen' && id === 'ap2')) part = 'ap2';
  if (page === 'pruefung') {
    const exam = examFromRoute();
    if (exam && !exam.occupationId) part = exam.stage === 'AP1' ? 'ap1' : 'ap2';
  }
  if (part && part !== startExamPart) {
    startExamPart = part;
    writeLocal(startExamPartKey, part);
  }
}

function navSection(page, id, mode) {
  if (['lernen', 'ap1', 'ap2', 'modul', 'lektion', 'uebung', 'module', 'quiz', 'fortschritt'].includes(page)) return 'lernen';
  if (page === 'berufsuebung') return id === 'lernen' ? 'lernen' : 'pruefungen';
  if (page === 'pruefung') return mode === 'training' ? 'lernen' : 'pruefungen';
  if (page === 'bericht') return 'berichte';
  if (page === 'rechner' || page === 'projekt') return 'pruefungen';
  return page;
}

function navTargets() {
  const occupation = currentOccupation();
  const second = startExamPart === 'ap2';
  if (occupation && !isItOccupation(occupation)) return { lernen: '#berufsuebung/lernen', pruefungen: '#berufsuebung' };
  return { lernen: second ? '#ap2' : '#lernen', pruefungen: second ? '#pruefungen/ap2' : '#pruefungen' };
}

function updateNav(page, id, mode) {
  const selected = navSection(page, id, mode);
  const targets = navTargets();
  for (const link of document.querySelectorAll('[data-nav]')) {
    if (targets[link.dataset.nav]) link.setAttribute('href', targets[link.dataset.nav]);
    if (link.dataset.nav === selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

function overviewCard(symbol, title, description, label, href) {
  const external = href.startsWith('https://');
  return `<a class="overview-card" href="${textHTML(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>
    <span class="tile lilac">${icon(symbol)}</span>
    <div><h3>${title}</h3><p>${description}</p><span class="overview-link">${label}</span></div>
  </a>`;
}

function itOverview() {
  const occupation = currentOccupation();
  const second = startExamPart === 'ap2';
  const it = isItOccupation(occupation);
  const officialProfile = occupationProfileUrl(occupation);
  const monday = mondayOf(todayGermany());
  const currentReport = allReports()[monday];
  const report = overviewCard('clipboard', 'Berichtsheft',
    'Erfasse deine Ausbildungswoche und exportiere sie als PDF.',
    currentReport ? 'Wochenbericht öffnen' : 'Wochenbericht schreiben', '#bericht/' + monday);
  const toolbox = overviewCard('case', 'Toolbox',
    occupation && !it ? 'Offizielle Informationen zu deiner Ausbildung und zum Berichtsheft.'
      : 'Schlage IT-Begriffe nach und finde offizielle Informationen zur Ausbildung.',
    'Toolbox öffnen', '#toolbox');
  const everyday = `<section class="overview-section overview-everyday" aria-labelledby="overview-tools-title">
    <h2 id="overview-tools-title">Dein Ausbildungsalltag</h2>
    <div class="overview-grid">${report}${toolbox}</div>
  </section>`;
  if (!occupation) {
    return `<div class="exam-start">
      <div class="page-head exam-start-heading"><h1>Deine Ausbildung</h1>
        <p>Wähle deinen Ausbildungsberuf, um passende Lerninhalte und Übungen zu sehen.</p>
      </div>
      <div class="exam-start-profile exam-start-onboarding">${occupationPicker()}</div>
      ${everyday}
    </div>`;
  }

  const careerExam = occupationExamProfiles.has(nonItProfileIds.get(occupation));
  const cards = it
    ? overviewCard('book', 'Lernen', second
      ? 'Kurzlektionen und Fachaufgaben für deinen IT-Ausbildungsberuf.'
      : 'Kurzlektionen und Übungsfragen zu den gemeinsamen AP1-Themen.',
      'Übung starten', second ? '#ap2' : '#lernen') +
      overviewCard('clock', 'Probeprüfung', second
        ? 'Schriftliche Prüfungsteile sowie Präsentation und Fachgespräch üben.'
        : 'Bearbeite vier Aufgabenblöcke in 90 Minuten und prüfe dein Ergebnis.',
      'Probeprüfung öffnen', second ? '#pruefungen/ap2' : '#pruefung/ap1-pruefungssatz')
    : overviewCard('book', 'Für deinen Beruf üben', 'Kurzlektionen und ein Praxisfall mit Beispiellösungen.', 'Berufsübung starten', careerExam ? '#berufsuebung/lernen' : '#berufsuebung') +
      (careerExam
        ? overviewCard('clock', 'Prüfungstraining', 'Übe die Prüfungsbereiche deiner Ausbildung mit Zeitlimit.', 'Prüfungstraining öffnen', '#berufsuebung')
        : overviewCard('compass', 'Berufsprofil beim BIBB', 'Ausbildungsinhalte und offizielle Unterlagen zu deinem Beruf.', 'Berufsprofil öffnen', officialProfile));

  return `<div class="exam-start">
    <div class="page-head exam-start-heading"><h1>Deine Ausbildung</h1></div>
    <div class="exam-start-profile">${occupationPicker(it ? 'Für deine AP2-Themen und neue Wochenberichte.' : undefined)}</div>
    <section class="overview-section overview-learning" aria-labelledby="overview-learning-title">
      <div class="overview-learning-head">
        <h2 id="overview-learning-title">${it || careerExam ? 'Prüfung vorbereiten' : 'Für deinen Beruf lernen'}</h2>
        ${it ? `<div class="exam-start-switch" role="group" aria-label="Prüfungsteil auswählen">
          <button type="button" data-start-part="ap1" aria-pressed="${!second}" aria-controls="exam-start-actions">AP1</button>
          <button type="button" data-start-part="ap2" aria-pressed="${second}" aria-controls="exam-start-actions">AP2</button>
        </div>` : ''}
      </div>
      ${it ? `<div id="exam-start-actions" role="group" aria-labelledby="exam-start-title">
        <p class="sr-only" id="exam-start-title">Abschlussprüfung Teil ${second ? '2' : '1'}</p>
        ${!second ? `<p class="overview-ap1-note">${sharedAp1Note}</p>` : ''}
        <div class="overview-grid">${cards}</div>
      </div>` : `<div class="overview-grid">${cards}</div>`}
    </section>
    ${everyday}
  </div>`;
}

function examPartNav(timed, part) {
  const ap1 = timed ? '#pruefungen' : '#lernen';
  const ap2 = timed ? '#pruefungen/ap2' : '#ap2';
  return `<nav class="part-nav" aria-label="Prüfungsteil">
    <a href="${ap1}" ${part === 'ap1' ? 'aria-current="page"' : ''}>AP1</a>
    <a href="${ap2}" ${part === 'ap2' ? 'aria-current="page"' : ''}>AP2</a>
  </nav>`;
}

const ap1BestKey = 'azubi-kompass-ap1-best-v1';
function ap1Best() {
  const saved = readLocal(ap1BestKey, {});
  return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
}
function saveAp1Best(id, correct, total) {
  const best = ap1Best();
  if ((best[id]?.correct ?? -1) >= correct) return;
  best[id] = { correct, total };
  writeLocal(ap1BestKey, best);
}

function ap1Screen() {
  const best = ap1Best();
  return `<div class="page-head section-page-head"><h1>AP1 lernen</h1>
    <p>Erst die Kurzlektionen lesen, dann die Themen üben. ${sharedAp1Note}</p></div>
    ${examPartNav(false, 'ap1')}
    <div class="study-steps">
      <a href="#lernen" data-scroll-to="study-lessons-heading"><span>1</span>Lesen</a>
      <a href="#lernen" data-scroll-to="ap1-topics"><span>2</span>Üben</a>
      <a href="#pruefungen"><span>3</span>Probeprüfung</a>
    </div>
    ${studyLessonSection(ap1StudyLessons)}
    <section class="study-section" aria-labelledby="ap1-topics">
      <div class="section-head topic-head"><div><h2 id="ap1-topics">Themen üben</h2><p>Sechs Fragen pro Thema, mit Erklärung zu jeder Antwort.</p></div>${button('Gemischte Übung', '#ap1/gemischt', 'outline', 'bolt')}</div>
      <div class="module-grid ap1-grid">${ap1Topics.map(topic => {
        const result = best[topic.id];
        return `<article class="module-card"><div class="module-top">
        <span class="tile ${topic.tone}">${icon(topic.icon)}</span><span class="category ${topic.tone}">${topic.questions.length} Fragen</span>
      </div><h3>${topic.title}</h3><p>${topic.description}</p>
      <div class="topic-progress">${result
        ? `<div class="module-meta"><span>Bestes Ergebnis</span><strong>${result.correct} / ${result.total}</strong></div>${meter(result.correct, result.total, 'Bestes Ergebnis in ' + topic.title)}`
        : '<div class="module-meta"><span>Noch nicht geübt</span></div>'}</div>
      ${button(result ? 'Nochmal üben' : 'Übung starten', '#ap1/' + topic.id, result ? 'outline' : 'primary')}
      </article>`;
      }).join('')}</div>
    </section>
    <p class="small-note study-crosslink">${button('Weiter zur AP1-Probeprüfung', '#pruefungen', 'quiet', 'clock')}</p>`;
}

const glossary = [
  ['Backup', 'Eine getrennte Kopie von Daten, aus der sich ein früherer Stand wiederherstellen lässt.'],
  ['DHCP', 'Ein Netzwerkdienst, der Geräten automatisch IP-Adressen und weitere Netzwerkeinstellungen zuweist.'],
  ['DNS', 'Das Domain Name System liefert zu Namen passende Datensätze, etwa IP-Adressen.'],
  ['DSGVO', 'Die Datenschutz-Grundverordnung regelt in der EU den Umgang mit personenbezogenen Daten.'],
  ['Integrität', 'Schutzziel, das sich auf die Korrektheit von Informationen und den Schutz vor unberechtigten Änderungen bezieht.'],
  ['MFA', 'Mehrfaktor-Authentifizierung kombiniert unterschiedliche Nachweise, etwa Wissen und Besitz.'],
  ['RAID', 'Mehrere physische Datenträger werden zu einem Verbund zusammengefasst. Das gewählte RAID-Level bestimmt Eigenschaften wie Redundanz und nutzbare Kapazität.'],
  ['Standardgateway', 'Der Router, über den ein Gerät Pakete sendet, wenn keine speziellere Route zum Ziel existiert.'],
  ['Subnetzmaske', 'Bei IPv4 kennzeichnet sie, welcher Teil einer Adresse zum Netz gehört und welcher Teil einzelne Hosts bezeichnet.'],
  ['VLAN', 'Ein logisch getrenntes Ethernet-Netz, das eine eigene Broadcast-Domäne auf gemeinsam genutzter Hardware bildet.']
];
function toolboxScreen() {
  const occupation = currentOccupation();
  const it = !occupation || isItOccupation(occupation);
  const profile = occupation ? occupationProfileUrl(occupation) : '';
  const link = (symbol, title, text, href) => `<a class="tool-link" href="${textHTML(href)}" target="_blank" rel="noopener noreferrer">
    <span class="tile lilac">${icon(symbol)}</span><span><strong>${title}</strong><small>${text}</small></span><span class="row-action">Öffnen ↗</span></a>`;
  const links = [
    profile ? link('compass', 'Berufsprofil beim BIBB', textHTML(occupation) + ': Ausbildungsinhalte und Unterlagen', profile) : '',
    link('clipboard', 'Ausbildungsnachweis', 'IHK-Hinweise: welche Angaben in den Bericht gehören', reportSource),
    it ? link('target', 'AP1 im Überblick', '„Einrichten eines IT-gestützten Arbeitsplatzes“, 90 Min., 20 % der Gesamtnote', examSource) : '',
    it ? link('lock', 'DSGVO', 'Datenschutz-Grundverordnung auf EUR-Lex', privacySource) : ''
  ].join('');
  return `<div class="page-head feature-head"><span class="tile peach">${icon('case')}</span><h1>Toolbox</h1>
    <p>${it ? 'IT-Begriffe nachschlagen und offizielle Informationen finden.' : 'Offizielle Informationen zu deiner Ausbildung.'}</p></div>
    ${it ? `<section class="toolbox-glossary" aria-labelledby="glossary">
      <div class="section-head"><h2 id="glossary">IT-Glossar</h2><span class="glossary-count" data-glossary-count>${glossary.length} Begriffe</span></div>
      <label class="glossary-search"><span class="sr-only">Begriff suchen</span>${icon('search')}
        <input type="search" placeholder="Begriff suchen, z. B. VLAN" autocomplete="off" data-glossary-search></label>
      <div class="glossary-list">${glossary.map(([name, text]) => `<details class="panel" data-glossary-item="${textHTML((name + ' ' + text).toLowerCase())}"><summary>${name}</summary><p>${text}
       ${name === 'DSGVO' ? `<a href="${privacySource}" target="_blank" rel="noopener noreferrer">Verordnung auf EUR-Lex</a>` : ''}</p></details>`).join('')}</div>
      <p class="glossary-empty" data-glossary-empty hidden>Kein Begriff gefunden.</p>
    </section>` : ''}
    <section class="dashboard-section" aria-labelledby="tool-links"><div class="section-head"><h2 id="tool-links">Offizielle Informationen</h2></div>
      <div class="lesson-list tool-links">${links}</div>
    </section>
    ${occupation && !it ? `<p class="small-note">Übungen zu deinem Beruf findest du unter ${button('Lernen', '#berufsuebung/lernen', 'quiet', 'book')}</p>` : ''}`;
}

occupationMain.addEventListener('click', event => {
  const jump = event.target.closest('[data-scroll-to]');
  if (!jump) return;
  event.preventDefault();
  document.getElementById(jump.dataset.scrollTo)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

occupationMain.addEventListener('input', event => {
  if (!event.target.matches('[data-glossary-search]')) return;
  const query = event.target.value.trim().toLowerCase();
  let shown = 0;
  for (const item of occupationMain.querySelectorAll('[data-glossary-item]')) {
    const match = !query || item.dataset.glossaryItem.includes(query);
    item.hidden = !match;
    if (match) shown++;
    if (query && match && item.dataset.glossaryItem.startsWith(query)) item.open = true;
  }
  occupationMain.querySelector('[data-glossary-empty]').hidden = shown > 0;
  occupationMain.querySelector('[data-glossary-count]').textContent = query ? `${shown} Treffer` : `${shown} Begriffe`;
});

function startAP1(id) {
  const topic = ap1Topics.find(item => item.id === id);
  const questions = topic ? [...topic.questions] : ap1Topics.map(item => item.questions[Math.floor(Math.random() * item.questions.length)]);
  for (let index = questions.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [questions[index], questions[other]] = [questions[other], questions[index]];
  }
  return { ap1: id, title: topic?.title ?? 'Gemischte Übung', questions, index: 0, correct: 0, selected: null, finished: false };
}
