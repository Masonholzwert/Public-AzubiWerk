const reportKey = 'azubi-kompass-reports-v1';
const occupationKey = 'azubi-kompass-occupation';
const weekdays = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
const reportFields = [
  ['betrieb', 'Betriebliche Tätigkeiten', 'Welche Aufgaben hast du bearbeitet?', 'Aufgabe – Vorgehen – Ergebnis'],
  ['unterweisung', 'Unterweisungen und Schulungen', 'Was wurde dir gezeigt oder erklärt?', 'Thema – geübter Arbeitsschritt'],
  ['schule', 'Berufsschule', 'Welche Lernfelder und Themen hattest du?', 'Lernfeld – Thema – Übung']
];
const clockTime = new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const germanDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' });
let reportDraft;
let reportTab = 'weekly';
let activeDay = 0;
let reportDetailsOpen = false;
const draftChanges = new Map();

function textHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function readLocal(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function writeLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
function addDays(day, offset) {
  const date = new Date(day + 'T12:00:00Z');
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}
function todayGermany(now = new Date()) {
  const parts = Object.fromEntries(germanDay.formatToParts(now).map(part => [part.type, part.value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}
function mondayOf(day) {
  const weekday = new Date(day + 'T12:00:00Z').getUTCDay();
  return addDays(day, -((weekday + 6) % 7));
}
function formatDay(day) {
  return day.split('-').reverse().join('.');
}
function weekNumber(monday) {
  const thursday = addDays(monday, 3);
  const beginning = Date.parse(thursday.slice(0, 4) + '-01-01');
  return Math.floor((Date.parse(thursday) - beginning) / 604800000) + 1;
}
function allReports() {
  const reports = readLocal(reportKey, {});
  return reports && typeof reports === 'object' && !Array.isArray(reports) ? reports : {};
}
function currentOccupation() {
  const value = readLocal(occupationKey, null);
  return value === '' || occupationNameSet.has(value) ? value : null;
}
function occupationOptions(value) {
  const option = job => `<option ${job === value ? 'selected' : ''}>${textHTML(job)}</option>`;
  const prior = value && !occupationNameSet.has(value) ? option(value) : '';
  return `<option value="">Bitte auswählen</option>${prior}
    <optgroup label="IT-Ausbildungen">${occupations.map(option).join('')}</optgroup>
    <optgroup label="Weitere Ausbildungsberufe A–Z">${otherOccupationEntries.map(([job]) => option(job)).join('')}</optgroup>`;
}
function draftFor(monday) {
  if (draftChanges.has(monday)) return draftChanges.get(monday);
  const reports = allReports();
  if (reports[monday]) return structuredClone(reports[monday]);
  const recent = Object.values(reports).sort((a, b) => b.start.localeCompare(a.start))[0];
  const empty = () => ({ betrieb: '', unterweisung: '', schule: '', stundenBetrieb: '', stundenSchule: '' });
  return { start: monday, name: recent?.name ?? '', occupation: currentOccupation() ?? recent?.occupation ?? '',
    year: recent?.year ?? '1', company: recent?.company ?? '', weekly: empty(), daily: weekdays.map(empty) };
}
function reportSnippet(report) {
  const texts = [report.weekly, ...(report.daily ?? [])].flatMap(entry => entry ? reportFields.map(([key]) => entry[key]) : []);
  const first = texts.find(text => text && text.trim());
  if (!first) return 'Noch keine Einträge';
  const line = first.trim().split('\n')[0];
  return line.length > 90 ? line.slice(0, 88) + '…' : line;
}
function reportHours(report) {
  const sum = key => [report.weekly, ...(report.daily ?? [])].reduce((total, entry) => total + (parseFloat(String(entry?.[key] ?? '').replace(',', '.')) || 0), 0);
  const work = sum('stundenBetrieb');
  const school = sum('stundenSchule');
  return work || school ? `${work ? work + ' h Betrieb' : ''}${work && school ? ' · ' : ''}${school ? school + ' h Schule' : ''}` : '';
}
function reportHome() {
  const today = todayGermany();
  const monday = mondayOf(today);
  const lastMonday = addDays(monday, -7);
  const reports = allReports();
  const dates = Object.keys(reports).sort().reverse();
  const friday = today === addDays(monday, 4);
  const saved = reports[monday];
  return `<div class="page-head feature-head"><span class="tile mint">${icon('clipboard')}</span><h1>Wochenberichte</h1>
    <p>Dokumentiere deine Arbeit im Betrieb und deine Themen in der Berufsschule.</p></div>
    ${friday && !saved ? `<div class="feedback review reminder-inline">${icon('clock')} <strong>Heute ist Freitag.</strong> Dein Wochenbericht steht noch aus.</div>` : ''}
    <section class="panel week-hero" aria-labelledby="week-title">
      <div class="week-hero-main">
        <span class="tile lilac">${icon('calendar')}</span>
        <div><span class="category lilac">KW ${weekNumber(monday)}</span>
          <h2 id="week-title">Diese Woche</h2><p>${formatDay(monday)} – ${formatDay(addDays(monday, 6))}</p></div>
        <span class="status-pill ${saved ? 'done' : 'open'}">${saved ? icon('check') + ' Gespeichert' : 'Noch nicht geschrieben'}</span>
      </div>
      ${saved ? `<p class="week-snippet">${textHTML(reportSnippet(saved))}</p>` : ''}
      <div class="action-row">${button(saved ? 'Bericht öffnen' : 'Bericht schreiben', '#bericht/' + monday, 'primary', 'clipboard')}
        ${reports[lastMonday] ? '' : button('Letzte Woche nachtragen (KW ' + weekNumber(lastMonday) + ')', '#bericht/' + lastMonday, 'outline')}</div>
      <div class="week-reminder">${icon('clock')}<span><strong>Freitagserinnerung</strong> jeden Freitag um 15 Uhr in deinem Kalender</span>
        <button type="button" class="button quiet" data-report-action="calendar">${icon('download')} Zum Kalender hinzufügen</button></div>
    </section>
    <section class="dashboard-section" aria-labelledby="archive-title">
      <div class="section-head archive-head"><div><h2 id="archive-title">Gespeicherte Berichte</h2>${dates.length ? `<p>${dates.length} ${dates.length === 1 ? 'Woche' : 'Wochen'} dokumentiert</p>` : ''}</div>
        <form class="week-picker" data-report-form="picker"><label for="other-week">Andere Woche öffnen</label>
        <input id="other-week" type="date" name="date" value="${monday}" min="2000-01-01" max="2099-12-31" required>
        <button class="button outline" type="submit">Öffnen</button></form></div>
      <div class="lesson-list">${dates.length ? dates.map(day => {
        const hours = reportHours(reports[day]);
        return `<a class="lesson-row report-row" href="#bericht/${day}">
        <span class="tile mint">${icon('clipboard')}</span><span><strong>Kalenderwoche ${weekNumber(day)} <em>${formatDay(day)} – ${formatDay(addDays(day, 6))}</em></strong>
        <small>${textHTML(reportSnippet(reports[day]))}${hours ? ' · ' + hours : ''}</small></span><span class="row-action">Öffnen</span></a>`;
      }).join('') :
        '<div class="panel"><p>Hier erscheinen deine gespeicherten Wochenberichte.</p></div>'}</div>
    </section>
    <p class="small-note">Lege den Bericht deiner Ausbilderin oder deinem Ausbilder zur Prüfung vor. <a href="${reportSource}" target="_blank" rel="noopener noreferrer">IHK-Hinweise zum Ausbildungsnachweis</a></p>`;
}

function reportEditor(monday) {
  if (!reportDraft || reportDraft.start !== monday) {
    reportDraft = draftFor(monday);
    reportDetailsOpen = false;
    reportTab = reportDraft.daily.some(day => reportFields.some(([key]) => day[key])) && !reportFields.some(([key]) => reportDraft.weekly[key]) ? 'daily' : 'weekly';
    activeDay = Math.max(0, Math.min(6, Math.round((Date.parse(todayGermany()) - Date.parse(monday)) / 86400000)));
  }
  const draft = reportDraft;
  const entry = reportTab === 'daily' ? draft.daily[activeDay] : draft.weekly;
  const saved = allReports()[monday];
  const previous = addDays(monday, -7);
  const next = addDays(monday, 7);
  const details = [draft.company, draft.occupation, draft.year ? draft.year + '. Ausbildungsjahr' : ''].filter(Boolean).map(textHTML).join(' · ');
  return `<div class="reading report-editor">
    <div class="report-topbar"><a class="back" href="#berichte">Alle Wochenberichte</a>
      <nav class="week-nav" aria-label="Woche wechseln">
        <a href="#bericht/${previous}" aria-label="Vorherige Woche, KW ${weekNumber(previous)}">${icon('arrowLeft')}KW ${weekNumber(previous)}</a>
        ${next <= '2099-12-28' ? `<a href="#bericht/${next}" aria-label="Nächste Woche, KW ${weekNumber(next)}">KW ${weekNumber(next)}${icon('arrowRight')}</a>` : ''}
      </nav></div>
    <div class="page-head"><span class="category mint">Kalenderwoche ${weekNumber(monday)}</span><h1>Ausbildungsnachweis</h1>
    <p>${formatDay(monday)} – ${formatDay(addDays(monday, 6))} · <span class="report-state">${saved ? 'Gespeichert' : 'Noch nicht gespeichert'}</span></p></div>
    <form class="panel report-form" data-report-form="editor">
      <details class="report-details" ${draft.name && !reportDetailsOpen ? '' : 'open'}>
        <summary><span class="tile lilac">${icon('people')}</span>
          <span><strong>${textHTML(draft.name) || 'Deine Angaben'}</strong><small>${details || 'Name, Betrieb, Beruf und Ausbildungsjahr'}</small></span>
          <span class="row-action">Ändern</span></summary>
        <div class="form-grid">
          <label>Name <input name="name" autocomplete="name" maxlength="80" required value="${textHTML(draft.name)}"></label>
          <label>Ausbildungsbetrieb <input name="company" autocomplete="organization" maxlength="95" value="${textHTML(draft.company)}"></label>
          <label>Ausbildungsberuf <select name="occupation" required>${occupationOptions(draft.occupation)}</select></label>
          <label>Ausbildungsjahr <select name="year">${[1, 2, 3, 4].map(year => `<option value="${year}" ${String(year) === draft.year ? 'selected' : ''}>${year}. Jahr</option>`).join('')}</select></label>
        </div>
        <p class="small-note">Wird für die nächsten Wochen übernommen.</p>
      </details>
      <div class="form-section">
        <div class="report-toolbar">
          <div class="segmented" aria-label="Erfassungsansicht">
            <button type="button" data-report-action="weekly" aria-pressed="${reportTab === 'weekly'}">Wochenübersicht</button>
            <button type="button" data-report-action="daily" aria-pressed="${reportTab === 'daily'}">Tage einzeln</button>
          </div>
          <label class="template-field">${icon('spark')}<span class="sr-only">Schreibhilfe</span><select data-report-template aria-label="Schreibhilfe einfügen"><option value="">Schreibhilfe einfügen</option>
            ${reportFields.map(([key, title]) => `<option value="${key}">${title}</option>`).join('')}</select></label>
        </div>
        <p class="small-note report-hint">Du kannst die ganze Woche zusammenfassen oder jeden Tag einzeln eintragen. Füllst du beides aus, stehen beide im PDF. Schreibhilfen sind nur Platzhalter für deine echten Tätigkeiten.</p>
        ${reportTab === 'daily' ? `<label class="date-field">Ausbildungstag <select data-report-day>${weekdays.map((day, index) => `<option value="${index}" ${index === activeDay ? 'selected' : ''}>${day}, ${formatDay(addDays(monday, index))}</option>`).join('')}</select></label>` : ''}
        ${reportFields.map(([key, title, placeholder]) => `<label class="entry-field">${title}
          <textarea name="${key}" rows="3" maxlength="3000" placeholder="${placeholder}">${textHTML(entry[key])}</textarea>
        </label>`).join('')}
        <div class="form-grid">
          <label>Stunden im Betrieb <input name="stundenBetrieb" inputmode="decimal" maxlength="12" value="${textHTML(entry.stundenBetrieb)}" placeholder="z. B. 24"></label>
          <label>Stunden in der Berufsschule <input name="stundenSchule" inputmode="decimal" maxlength="12" value="${textHTML(entry.stundenSchule)}" placeholder="z. B. 8"></label>
        </div>
      </div>
      <div class="report-actions"><button type="submit" class="button primary">${icon('check')} Speichern</button>
        <button type="submit" name="export" value="pdf" class="button outline">${icon('download')} PDF herunterladen</button>
        <p class="form-message" role="status"></p></div>
    </form></div>`;
}
function captureReport(form) {
  const data = new FormData(form);
  for (const key of ['name', 'company', 'occupation', 'year']) reportDraft[key] = String(data.get(key) ?? '');
  const entry = reportTab === 'daily' ? reportDraft.daily[activeDay] : reportDraft.weekly;
  for (const key of [...reportFields.map(field => field[0]), 'stundenBetrieb', 'stundenSchule']) entry[key] = String(data.get(key) ?? '');
  draftChanges.set(reportDraft.start, reportDraft);
}
function validMonday(day) {
  return /^20\d\d-\d\d-\d\d$/.test(day) && !Number.isNaN(Date.parse(day)) &&
    addDays(day, 0) === day && mondayOf(day) === day;
}
function downloadFile(content, mime, filename) {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function rememberFriday(now = new Date()) {
  const today = todayGermany(now);
  let friday = addDays(mondayOf(today), 4);
  if (today > friday || (today === friday && clockTime.format(now) >= '15:00')) friday = addDays(friday, 7);
  const date = friday.replaceAll('-', '');
  const stamp = now.toISOString().replace(/[-:]|\.\d{3}/g, '');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AzubiWerk//Wochenbericht//DE', 'CALSCALE:GREGORIAN',
    'BEGIN:VTIMEZONE', 'TZID:Europe/Berlin',
    'BEGIN:DAYLIGHT', 'DTSTART:19960331T020000', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0200', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'END:DAYLIGHT',
    'BEGIN:STANDARD', 'DTSTART:19961027T030000', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD',
    'END:VTIMEZONE', 'BEGIN:VEVENT', 'UID:wochenbericht-freitag@azubi-kompass.local', 'DTSTAMP:' + stamp,
    'DTSTART;TZID=Europe/Berlin:' + date + 'T150000', 'DURATION:PT15M',
    'RRULE:FREQ=WEEKLY;BYDAY=FR', 'SUMMARY:Wochenbericht schreiben',
    'DESCRIPTION:Einträge für Betrieb und Berufsschule ergänzen.',
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:PT0M', 'DESCRIPTION:Zeit für deinen Wochenbericht.',
    'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
}

mainReportEvents();
function mainReportEvents() {
  const target = document.querySelector('main');
  target.addEventListener('input', event => {
    const form = event.target.closest('[data-report-form="editor"]');
    if ((event.target.matches('input, textarea, select[name]')) && form) captureReport(form);
    if (form && event.target.closest('.report-details')) {
      const summary = form.querySelector('.report-details summary');
      const facts = [reportDraft.company, reportDraft.occupation, reportDraft.year ? reportDraft.year + '. Ausbildungsjahr' : ''].filter(Boolean).join(' · ');
      summary.querySelector('strong').textContent = reportDraft.name || 'Deine Angaben';
      summary.querySelector('small').textContent = facts || 'Name, Betrieb, Beruf und Ausbildungsjahr';
    }
  });
  target.addEventListener('toggle', event => {
    if (event.target.matches?.('.report-details')) reportDetailsOpen = event.target.open;
  }, true);
  target.addEventListener('change', event => {
    const selector = event.target;
    const form = selector.closest('[data-report-form="editor"]');
    if (!form) return;
    if (selector.matches('[data-report-day]')) {
      captureReport(form);
      activeDay = Number(selector.value);
      paint();
      target.querySelector('[data-report-day]').focus();
    }
    if (selector.matches('[data-report-template]') && selector.value) {
      const [, , , example] = reportFields.find(([key]) => key === selector.value);
      const input = form.elements.namedItem(selector.value);
      const addition = (input.value ? '\n' : '') + example;
      if (input.value.length + addition.length <= input.maxLength) {
        input.value += addition;
        captureReport(form);
      }
      selector.value = '';
      input.focus();
    }
  });
  target.addEventListener('click', event => {
    const action = event.target.closest('[data-report-action]')?.dataset.reportAction;
    if (action === 'calendar') {
      downloadFile(rememberFriday(), 'text/calendar;charset=utf-8', 'wochenbericht-erinnerung.ics');
    }
    if (action === 'weekly' || action === 'daily') {
      captureReport(event.target.closest('form'));
      reportTab = action;
      paint();
      target.querySelector(`[data-report-action="${action}"]`).focus();
    }
  });
  target.addEventListener('submit', event => {
    const form = event.target;
    if (!form.dataset.reportForm) return;
    event.preventDefault();
    if (form.dataset.reportForm === 'picker') {
      const day = new FormData(form).get('date');
      location.hash = 'bericht/' + mondayOf(day);
      return;
    }
    captureReport(form);
    const message = form.querySelector('.form-message');
    if (!reportDraft.name.trim()) {
      message.textContent = 'Bitte gib deinen Namen ein.';
      form.querySelector('.report-details').open = true;
      form.elements.namedItem('name').focus();
      return;
    }
    let printed = false;
    if (event.submitter?.value === 'pdf') {
      try {
        downloadFile(reportPdf(reportDraft), 'application/pdf', `wochenbericht-${reportDraft.start}.pdf`);
      } catch (error) {
        if (!(error instanceof RangeError)) throw error;
        printReport(reportDraft);
        printed = true;
      }
    }
    const reports = allReports();
    reports[reportDraft.start] = reportDraft;
    const stored = writeLocal(reportKey, reports);
    if (stored) form.closest('.report-editor').querySelector('.report-state').textContent = 'Gespeichert';
    message.textContent = stored ? (printed ? 'Wähle im Druckdialog „Als PDF speichern“.' : 'Wochenbericht gespeichert.') :
      'Der Browser konnte den Wochenbericht nicht dauerhaft speichern. Du kannst ihn als PDF herunterladen.';
  });
}
