/* Bodo, das AzubiWerk-Maskottchen: setzt passende Pose in den Seitenkopf. */
(() => {
  const poses = {
    uebersicht: ['start', 'Bodo winkt'],
    lernen: ['lernen', 'Bodo liest'], module: ['lernen', 'Bodo liest'], modul: ['lernen', 'Bodo liest'],
    lektion: ['lernen', 'Bodo liest'], quiz: ['lernen', 'Bodo liest'], berufsuebung: ['lernen', 'Bodo liest'], ap2: ['lernen', 'Bodo liest'],
    pruefungen: ['pruefung', 'Bodo mit Prüfungsbogen'],
    berichte: ['berichtsheft', 'Bodo mit Berichtsheft'], bericht: ['berichtsheft', 'Bodo mit Berichtsheft'],
    toolbox: ['toolbox', 'Bodo mit Werkzeugkoffer'],
    fortschritt: ['geschafft', 'Bodo mit Medaille'],
    fehler: ['fehler', 'Bodo radiert einen Fehler weg']
  };
  const img = (pose, alt, extra = '') => `<img class="bodo ${extra}" src="mascot/bodo-${pose}.png" alt="" title="${alt}" aria-hidden="true" draggable="false">`;
  function place() {
    const main = document.getElementById('main');
    if (!main || main.querySelector('.bodo')) return;
    const route = location.hash.replace(/^#/, '') || 'uebersicht';
    const page = route.split('/')[0];
    const result = main.querySelector('.panel.result');
    if (result) { result.classList.add('has-bodo'); result.insertAdjacentHTML('beforeend', img('geschafft', 'Bodo mit Medaille', 'bodo-result')); return; }
    if (page === 'pruefung') return; // laufende Prüfung: kein Maskottchen
    const head = main.querySelector('.page-head');
    const pose = /fehler/.test(route) ? poses.fehler : poses[page];
    if (!head || !pose) return;
    head.classList.add('has-bodo');
    head.insertAdjacentHTML('beforeend', img(...pose));
  }
  const start = () => {
    const main = document.getElementById('main');
    if (!main) return;
    new MutationObserver(place).observe(main, { childList: true });
    place();
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
