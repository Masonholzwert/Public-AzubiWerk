// Kurze Einführung beim ersten Start. Wird einmal gezeigt und kann über den Footer erneut geöffnet werden.
(() => {
  const introKey = 'azubi-kompass-intro-v1';
  const store = () => window.azubiMacStorage ?? localStorage;
  const steps = [
    { icon: 'spark', title: 'Willkommen bei AzubiWerk',
      text: 'Hier lernst du für deine Ausbildung, übst Prüfungen und führst dein Berichtsheft. Alles bleibt auf deinem Gerät, ganz ohne Konto.' },
    { icon: 'home', tab: 'Start', title: 'Start',
      text: 'Deine Übersicht: Lernstand, Lernserie und Wochenziel auf einen Blick, dazu der schnelle Einstieg in die nächste Übung.' },
    { icon: 'book', tab: 'Lernen', title: 'Lernen',
      text: 'Lektionen und Quizfragen zu den Themen deiner Ausbildung. Kurze Einheiten, die du jederzeit fortsetzen kannst.' },
    { icon: 'clock', tab: 'Prüfungen', title: 'Prüfungen',
      text: 'Übe AP1, AP2 und WiSo wie in der echten Prüfung, mit Zeitvorgabe, Auswertung und Notenrechner.' },
    { icon: 'clipboard', tab: 'Berichtsheft', title: 'Berichtsheft',
      text: 'Schreibe deine Wochenberichte direkt in der App und exportiere sie, wenn du sie abgeben musst.' },
    { icon: 'case', tab: 'Toolbox', title: 'Toolbox',
      text: 'Zum Nachschlagen: ein IT-Glossar und Links zu offiziellen Informationen wie Berufsprofil und Ausbildungsnachweis.' },
    { icon: 'target', title: 'Wähle deinen Ausbildungsberuf',
      text: 'Damit passen Prüfungen, Lernthemen und Berichte zu dir. Du kannst den Beruf später jederzeit auf der Startseite ändern.', last: true }
  ];
  let index = 0;
  let dialog;

  function seen() {
    try { return Boolean(JSON.parse(store().getItem(introKey))); } catch { return false; }
  }
  function markSeen() {
    try { store().setItem(introKey, JSON.stringify(true)); } catch { /* Einführung erscheint dann erneut. */ }
  }

  function render() {
    const step = steps[index];
    dialog.innerHTML = `<div class="intro-body">
      <button type="button" class="intro-skip" data-intro="skip">Überspringen</button>
      <span class="intro-icon">${icon(step.icon)}</span>
      ${step.tab ? `<span class="intro-tab">Tab ${index} von 5</span>` : ''}
      <h2 id="intro-title">${step.title}</h2>
      <p>${step.text}</p>
      <div class="intro-dots" aria-hidden="true">${steps.map((_, i) => `<span${i === index ? ' class="active"' : ''}></span>`).join('')}</div>
    </div>
    <div class="intro-actions">
      ${index > 0 ? `<button type="button" class="button quiet" data-intro="back">${icon('arrowLeft')}Zurück</button>` : '<span></span>'}
      ${step.last
        ? `<button type="button" class="button primary" data-intro="job">Beruf auswählen</button>`
        : `<button type="button" class="button primary" data-intro="next">${index === 0 ? 'Los geht’s' : 'Weiter'}${icon('arrowRight')}</button>`}
    </div>`;
    if (step.tab) location.hash = ['uebersicht', 'lernen', 'pruefungen', 'berichte', 'toolbox'][index - 1];
    dialog.querySelector('.intro-actions .primary').focus({ preventScroll: true });
  }

  function close(openJob) {
    markSeen();
    dialog.close();
    const pick = () => openJob && document.querySelector('main [data-open-occupation]')?.click();
    if (location.hash === '#uebersicht' || location.hash === '') pick();
    else {
      window.addEventListener('hashchange', () => setTimeout(pick), { once: true });
      location.hash = 'uebersicht';
    }
  }

  function open() {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'intro-dialog';
      dialog.setAttribute('aria-labelledby', 'intro-title');
      dialog.addEventListener('click', event => {
        const action = event.target.closest('[data-intro]')?.dataset.intro;
        if (action === 'next') { index++; render(); }
        else if (action === 'back') { index--; render(); }
        else if (action === 'skip') close(false);
        else if (action === 'job') close(true);
      });
      dialog.addEventListener('cancel', event => { event.preventDefault(); close(false); });
      document.body.append(dialog);
    }
    index = 0;
    render();
    dialog.showModal();
  }

  window.azubiIntro = Object.freeze({ open });
  document.querySelector('[data-open-intro]')?.addEventListener('click', open);
  if (!seen()) open();
})();
