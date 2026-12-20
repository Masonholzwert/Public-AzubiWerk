// Kaufmann/Kauffrau für Büromanagement: full exam sets (100 points) in the style of the written IHK exams,
// with new values on every attempt. The earlier short sets stay available as Kurztraining.
const bueroCompanies = ['Büroland Hansen GmbH', 'Kontor Weber KG', 'Papierwerk Nord GmbH', 'OfficePlus Brandt OHG', 'Schreibwelt Krüger GmbH'];
const bueroCustomers = [['Muster AG', 'Frau', 'Dr. Petra Schulz', 'Lindenstraße 12', '34117 Kassel'], ['Holzbau Meier GmbH', 'Herrn', 'Jonas Meier', 'Am Sägewerk 3', '37073 Göttingen'], ['Praxis am Ring', 'Frau', 'Aylin Demir', 'Ringstraße 48', '35037 Marburg'], ['Stadtbibliothek Fulda', 'Herrn', 'Lukas Brandt', 'Heinrichstraße 33', '36037 Fulda']];
const shuffleSelect = (r, options, right) => {
  const order = r.shuffle(options.map((_, i) => i));
  return { o: order.map(i => options[i]), a: order.indexOf(right) };
};

function bueroAngebote(r, firm) {
  const articles = [['Schreibtischleuchte', r.int(10, 30)], ['Monitorarm', r.int(5, 15)], ['Fußstütze', r.int(8, 20)]];
  const suppliers = ['A', 'B', 'C'].map(name => ({
    name, prices: articles.map(() => r.step(18, 95, 0.5)), rebate: r.pick([0, 3, 5, 8, 10]), freight: r.pick([0, 15, 25, 39]), days: r.int(3, 12)
  }));
  const deadline = r.int(5, 9);
  const calc = s => {
    const goods = roundTo(articles.reduce((sum, [, qty], i) => sum + qty * s.prices[i], 0), 2);
    const rebate = roundTo(goods * s.rebate / 100, 2);
    const net = roundTo(goods - rebate + s.freight, 2);
    const vat = roundTo(net * 0.19, 2);
    return { goods, rebate, net, vat, gross: roundTo(net + vat, 2) };
  };
  const results = suppliers.map(calc);
  if (!suppliers.some(s => s.days <= deadline)) suppliers[r.int(0, 2)].days = deadline;
  const valid = suppliers.map((s, i) => [i, s.days <= deadline]).filter(([, ok]) => ok).map(([i]) => i);
  const best = valid.sort((a, b) => results[a].net - results[b].net)[0];
  const money = a => ({ a, unit: '€' });
  const functions = r.sample([['SUMME', 'Werte eines Bereichs addieren'], ['WENN', 'Abhängig von einer Bedingung unterschiedliche Werte ausgeben'], ['SVERWEIS', 'Einen Wert in der ersten Spalte einer Tabelle suchen und einen Wert aus derselben Zeile zurückgeben'], ['RUNDEN', 'Eine Zahl auf eine bestimmte Anzahl Nachkommastellen runden'], ['MITTELWERT', 'Den Durchschnitt eines Bereichs berechnen'], ['ZÄHLENWENN', 'Zellen zählen, die ein Kriterium erfüllen']], 4);
  const limit = r.pick([250, 500, 1000]), value = r.step(limit * 0.5, limit * 1.6, 10), pct = r.pick([2, 3, 5]);
  const formulaResult = value >= limit ? roundTo(value * (1 - pct / 100), 2) : value;
  return hs('Angebote mit der Tabellenkalkulation vergleichen', `Sie arbeiten in der Bürokoordination der ${firm}. Für neue Arbeitsplätze werden ${articles.map(([name, qty]) => `${qty} × ${name}`).join(', ')} benötigt. Die Lieferung muss spätestens ${deadline} Arbeitstage nach Bestellung erfolgen. Drei Angebote liegen vor (Anlage 1). Alle Preise sind netto.`, [
    tableTask(10, 'Vervollständigen Sie die Vergleichstabelle. Der Rabatt gilt auf den Warenwert, Versand wird danach addiert.', ['Berechnung', 'Anbieter A', 'Anbieter B', 'Anbieter C'], [
      ['Warenwert', ...results.map(x => money(x.goods))],
      ['− Rabatt', ...results.map(x => money(x.rebate))],
      ['Nettobetrag inkl. Versand', ...results.map(x => money(x.net))],
      ['+ 19 % USt', ...results.map(x => money(x.vat))],
      ['Bruttobetrag', ...results.map(x => money(x.gross))]
    ], suppliers.map((s, i) => `${s.name}: ${euro(results[i].goods)} − ${euro(results[i].rebate)} + ${euro(s.freight)} = ${euro(results[i].net)}, brutto ${euro(results[i].gross)}`).join('. ') + '.'),
    { ...choice('Welchen Anbieter empfehlen Sie unter Beachtung des Preises und der Lieferfrist?', ['Anbieter A', 'Anbieter B', 'Anbieter C'], best,
      `Lieferfrist höchstens ${deadline} Arbeitstage: ${suppliers.map(s => `${s.name} ${s.days} Tage`).join(', ')}. Von den rechtzeitigen Anbietern ist ${suppliers[best].name} am günstigsten.`), points: 3, keepOrder: true },
    matchTask('Ordnen Sie die Funktionen der Tabellenkalkulation ihrem Zweck zu.', functions.map(([name]) => name), functions.map(([, purpose]) => purpose), [0, 1, 2, 3],
      functions.map(([name, purpose]) => `${name}: ${purpose}`).join('. ') + '.', 4),
    linesTask(4, 'Notieren Sie die Formel für Zelle E5: Sie soll den Bruttobetrag aus dem Nettobetrag in D5 und dem Steuersatz in B1 berechnen und auf zwei Nachkommastellen runden. Die Formel wird nach unten kopiert.', 1,
      [2, 'Rechenweg richtig: D5 * (1 + B1), gerundet mit RUNDEN(…;2).'], [2, 'Absoluter Bezug auf den Steuersatz: =RUNDEN(D5*(1+$B$1);2).']),
    numberTask(`Welches Ergebnis liefert =WENN(C3>=${limit};C3*(1-${pct}%);C3), wenn in C3 der Wert ${de(value)} steht?`, formulaResult, '', `${de(value)} ${value >= limit ? `≥ ${limit}, also ${de(value)} · ${de(1 - pct / 100, 2)} = ${de(formulaResult, 2)}` : `< ${limit}, also bleibt der Wert ${de(value)}`}.`, 4, 0.01)
  ], [{ title: 'Angebote', body: sheet(['Artikel', 'Menge', 'Anbieter A', 'Anbieter B', 'Anbieter C'], [
    ...articles.map(([name, qty], i) => [name, String(qty), ...suppliers.map(s => euro(s.prices[i]))]),
    ['Rabatt auf Warenwert', '', ...suppliers.map(s => `${s.rebate} %`)], ['Versand je Bestellung', '', ...suppliers.map(s => euro(s.freight))], ['Lieferzeit', '', ...suppliers.map(s => `${s.days} Arbeitstage`)]
  ]) }]);
}

function bueroAuswertung(r, firm) {
  const months = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni'];
  const sales = months.map(() => r.step(18000, 42000, 500));
  const sum = sales.reduce((a, b) => a + b, 0);
  const mean = roundTo(sum / 6, 2), max = Math.max(...sales);
  const share = roundTo(sales[5] / sum * 100, 2);
  const change = roundTo((sales[5] - sales[4]) / sales[4] * 100, 2);
  const threshold = r.step(25000, 35000, 1000);
  const count = sales.filter(v => v > threshold).length;
  return hs('Umsätze auswerten', `Die ${firm} wertet die Umsätze des ersten Halbjahres aus. Die Werte stehen in den Zellen B2 bis B7 (Anlage 1).`, [
    tableTask(8, 'Berechnen Sie die Kennzahlen.', ['Kennzahl', 'Ergebnis'], [
      ['Summe Halbjahr', num(sum, undefined, '€')], ['Durchschnitt je Monat', num(mean, undefined, '€')], ['Höchster Monatsumsatz', num(max, undefined, '€')], ['Anteil Juni am Halbjahr', num(share, 0.01, '%')]
    ], `Summe ${euro(sum)}, Mittelwert ${euro(mean)}, Maximum ${euro(max)}, Juni ${euro(sales[5])} ÷ ${euro(sum)} · 100 ≈ ${de(share, 2)} %.`),
    calcTask(4, 'Berechnen Sie die prozentuale Veränderung des Umsatzes von Mai auf Juni.', [{ label: 'Veränderung', a: change, unit: '%', tol: 0.01 }],
      `(${de(sales[5])} − ${de(sales[4])}) ÷ ${de(sales[4])} · 100 ≈ ${de(change, 2)} %.`),
    numberTask(`Welches Ergebnis liefert =ZÄHLENWENN(B2:B7;">${threshold}")?`, count, '', `Umsätze über ${de(threshold)} €: ${sales.filter(v => v > threshold).map(v => de(v)).join(', ') || 'keine'}. Ergebnis ${count}.`, 4, 0),
    { ...choice('Welches Diagramm eignet sich, um die Entwicklung der Umsätze über die Monate darzustellen?', ['Linien- oder Säulendiagramm', 'Kreisdiagramm', 'Netzdiagramm', 'Blasendiagramm'], 0, 'Zeitliche Entwicklungen zeigt man mit Linien- oder Säulendiagrammen. Kreisdiagramme zeigen Anteile an einem Ganzen.'), points: 3 },
    { ...choice('In C2 steht =B2/$B$8. Was steht nach dem Kopieren in Zelle C3?', ['=B3/$B$8', '=B3/$B$9', '=B2/$B$8', '=C3/$B$8'], 0, 'Der relative Bezug B2 passt sich an (B3), der absolute Bezug $B$8 bleibt gleich.'), points: 3, keepOrder: true },
    linesTask(3, 'Nennen Sie drei Regeln für ein übersichtliches Diagramm.', 3, [1, 'Aussagekräftiger Titel'], [1, 'Beschriftete Achsen mit Einheit'], [1, 'Wenige, gut unterscheidbare Farben, Legende nur wenn nötig'])
  ], [{ title: 'Umsätze erstes Halbjahr', body: sheet(['Zeile', 'Monat (A)', 'Umsatz (B)'], months.map((m, i) => [String(i + 2), m, euro(sales[i])])) + '<p>B8: Summe des Halbjahres.</p>' }]);
}

function bueroText(r, firm) {
  const [company, salutation, name, street, city] = r.pick(bueroCustomers);
  const notations = r.sample([
    ['Telefonnummer', ['0561 1234-56', '0561/1234-56', '(0561) 123456']],
    ['Uhrzeit', ['14:30 Uhr', '14.30h', '14,30 Uhr']],
    ['Betrag', ['1.250,00 EUR', '1250.00 EUR', 'EUR 1 250,-']],
    ['Datum numerisch', ['2026-03-05', '5.3.26', '05.3.2026']],
    ['Postleitzahl und Ort', [city, 'D-' + city, city.replace(/^(\d\d)(\d\d\d)/, '$1 $2')]],
    ['IBAN', ['DE12 5005 0000 1234 5678 90', 'DE125005000012345678 90', 'DE 1250 0500 0012 3456 7890']]
  ], 4);
  const kind = r.pick([['Bestellung', 'Bestellung von Büromaterial gemäß Ihrem Angebot vom 3. März'], ['Mahnung', 'Zahlungserinnerung zur Rechnung 2026-0415'], ['Reklamation', 'Mängelrüge zu Ihrer Lieferung vom 12. Februar']]);
  return hs('Geschäftskorrespondenz nach DIN 5008', `Sie bereiten für die ${firm} Schreiben an ${company} vor. Ansprechpartner ist ${salutation === 'Frau' ? 'Frau' : 'Herr'} ${name}.`, [
    orderTask('Bringen Sie die Zeilen der Anschriftzone in die richtige Reihenfolge.', [`${salutation} ${name}`, city, company, street], [2, 4, 1, 3],
      `Anschriftzone: ${company}, ${salutation} ${name}, ${street}, ${city}. Die Firma steht vor dem Namen der Ansprechperson.`, 4),
    tableTask(8, 'Wählen Sie jeweils die Schreibweise, die der DIN 5008 entspricht.', ['Angabe', 'Schreibweise'], notations.map(([label, options]) => [label, shuffleSelect(r, options, 0)]),
      notations.map(([label, options]) => `${label}: ${options[0]}`).join('. ') + '.'),
    linesTask(6, `Formulieren Sie Betreff und die ersten zwei Sätze eines Schreibens: ${kind[0]} (${kind[1]}).`, 3,
      [2, `Betreff ohne das Wort „Betreff“, fett möglich, aussagekräftig: etwa „${kind[1]}“.`], [2, 'Anrede passend zur Ansprechperson.'], [2, 'Einleitung kundenorientiert, sachlich und auf den Anlass bezogen.']),
    pool(
      { ...choice('Was ist beim Serienbrief die Datenquelle?', ['Die Tabelle oder Datei mit den Empfängerdaten', 'Das Hauptdokument mit dem gleichbleibenden Text', 'Der Drucker', 'Die Vorlage für den Briefkopf'], 0, 'Die Datenquelle enthält die veränderlichen Daten (Name, Anschrift). Im Hauptdokument stehen Text und Seriendruckfelder.'), points: 3 },
      { ...choice('Wo steht nach DIN 5008 der Betreff?', ['Zwei Leerzeilen unter dem Informationsblock bzw. der Anschrift, ohne das Wort „Betreff“', 'In der Fußzeile', 'Direkt über der Grußformel', 'Rechtsbündig neben der Anrede'], 0, 'Der Betreff steht mit Abstand unter Anschrift und Informationsblock, das Wort „Betreff“ entfällt.'), points: 3 }
    ),
    multiChoice('Welche zwei Angaben müssen auf den Geschäftsbriefen einer GmbH stehen?', ['Registergericht und Handelsregisternummer', 'Die Namen aller Mitarbeitenden', 'Alle Geschäftsführer mit Familiennamen und mindestens einem ausgeschriebenen Vornamen', 'Der Jahresumsatz', 'Die private Anschrift des Geschäftsführers'], [0, 2],
      '§ 35a GmbHG: Rechtsform, Sitz, Registergericht und -nummer sowie alle Geschäftsführer gehören auf Geschäftsbriefe.', 4)
  ]);
}

function bueroOrganisation(r, firm) {
  const km = r.int(80, 420), hours = r.pick([[10, 14, 'mehr als 8 Stunden'], [26, 28, 'zwei Tage (An- und Abreisetag)']]), nights = hours[0] > 24 ? 1 : 0;
  const hotel = nights ? r.step(79, 139, 1) : 0, parking = r.step(0, 24, 2);
  const fahrt = roundTo(km * 2 * 0.3, 2), meals = hours[1];
  const total = roundTo(fahrt + meals + hotel + parking, 2);
  const files = r.sample([['Eingangsrechnung', 0], ['Buchungsbeleg (Kontoauszug)', 0], ['Empfangener Handelsbrief (Angebot)', 1], ['Kopie eines versandten Geschäftsbriefs', 1], ['Jahresabschluss', 2], ['Inventar', 2]], 4);
  return hs('Reisekosten, Ablage und Datenschutz', `Eine Kollegin der ${firm} fährt mit dem eigenen Pkw zu einem Kunden. Die einfache Strecke beträgt ${km} km. Sie ist ${hours[2]} unterwegs${nights ? ' und übernachtet im Hotel' : ''}.`, [
    tableTask(10, 'Erstellen Sie die Reisekostenabrechnung (Kilometerpauschale 0,30 € je km, Verpflegungspauschale laut Anlage 1).', ['Position', 'Betrag'], [
      ['Fahrtkosten (Hin- und Rückfahrt)', num(fahrt, undefined, '€')], ['Verpflegungspauschale', num(meals, undefined, '€')], ['Übernachtung laut Beleg', euro(hotel)], ['Parkgebühren laut Beleg', euro(parking)], ['Erstattungsbetrag', num(total, undefined, '€')]
    ], `${km} km · 2 · 0,30 € = ${euro(fahrt)}. Verpflegung ${euro(meals)}. Summe ${euro(total)}.`),
    matchTask('Ordnen Sie die Unterlagen der Aufbewahrungsfrist nach HGB und AO zu.', files.map(([name]) => name), ['8 Jahre', '6 Jahre', '10 Jahre'], files.map(([, f]) => f),
      'Seit 2025 gilt für Buchungsbelege wie Rechnungen und Kontoauszüge eine Frist von 8 Jahren. Handels- und Geschäftsbriefe 6 Jahre. Jahresabschlüsse, Inventare und Handelsbücher 10 Jahre.', 4),
    multiChoice('Welche zwei Maßnahmen schützen personenbezogene Kundendaten im Büro?', ['Bildschirm beim Verlassen des Platzes sperren', 'Kundenlisten im Altpapier entsorgen', 'Zugriffsrechte nur nach Aufgabe vergeben', 'Passwörter am Monitor notieren', 'Kundendaten per privater E-Mail weiterleiten'], [0, 2],
      'Bildschirmsperre und rollenbasierte Zugriffsrechte sind technische und organisatorische Maßnahmen nach Art. 32 DSGVO.', 4),
    { ...choice('Eine E-Mail fordert Sie auf, über einen Link „sofort Ihr Passwort zu bestätigen“, da das Konto sonst gesperrt werde. Wie reagieren Sie?', ['Link nicht anklicken, Absender prüfen und die IT informieren', 'Link anklicken und Passwort eingeben', 'Die E-Mail an alle Kollegen weiterleiten', 'Antworten und um Rückruf bitten'], 0, 'Typische Phishing-Merkmale: Zeitdruck, Drohung, Link zur Passworteingabe. Nicht reagieren und der IT melden.'), points: 3 },
    linesTask(4, 'Nennen Sie zwei Regeln für sichere Passwörter.', 2, [2, 'Lang (mindestens 12 Zeichen) und schwer zu erraten, etwa eine Passphrase.'], [2, 'Für jeden Dienst ein eigenes Passwort, Passwortmanager und wenn möglich Zwei-Faktor-Anmeldung.'])
  ], [{ title: 'Verpflegungspauschalen (Inland)', body: sheet(['Abwesenheit', 'Pauschale'], [['mehr als 8 Stunden', '14,00 €'], ['24 Stunden (voller Tag)', '28,00 €'], ['An- und Abreisetag bei Übernachtung', 'je 14,00 €']]) + (nights ? '<p>Hinweis: Bei einer Übernachtung zählen An- und Abreisetag je 14 €, zusammen 28 €.</p>' : '') }]);
}

const bueroItSet = {
  id: 'buero-it-satz', stage: 'Teil 1', minutes: 120, occupationId: 'kfmfb25',
  title: 'Informationstechnisches Büromanagement – Prüfungssatz',
  summary: 'Vier Aufgaben zu je 25 Punkten: Tabellenkalkulation, Auswertung, Korrespondenz nach DIN 5008, Reisekosten und Datenschutz. Bei jedem Durchgang neue Werte.',
  realistic: 'In der echten Prüfung arbeitest du am Computer mit Tabellenkalkulation und Textverarbeitung. Hier rechnest du die Ergebnisse und notierst Formeln, die Auswertung erfolgt nach Punkten.',
  source: officeExamSource,
  build: r => {
    const firm = r.pick(bueroCompanies);
    return [bueroAngebote(r, firm), bueroAuswertung(r, firm), bueroText(r, firm), bueroOrganisation(r, firm)];
  }
};

function kbpKalkulation(r, firm) {
  const list = r.step(20, 120, 0.5), supRebate = r.pick([5, 10, 15]), supSkonto = r.pick([2, 3]), freight = r.step(0.5, 4, 0.1);
  const handling = r.pick([20, 25, 30, 35]), profit = r.pick([8, 10, 12, 15]), custSkonto = r.pick([2, 3]), custRebate = r.pick([5, 10, 15]);
  const rebate = roundTo(list * supRebate / 100, 2), target = roundTo(list - rebate, 2), skonto = roundTo(target * supSkonto / 100, 2), cash = roundTo(target - skonto, 2), cost = roundTo(cash + freight, 2);
  const selfCost = roundTo(cost * (1 + handling / 100), 2), barvk = roundTo(selfCost * (1 + profit / 100), 2), zielvk = roundTo(barvk / (1 - custSkonto / 100), 2), listvk = roundTo(zielvk / (1 - custRebate / 100), 2);
  const qty = r.int(20, 200), gross = roundTo(qty * listvk * (1 - custRebate / 100) * 1.19, 2);
  const m = a => num(a, undefined, '€');
  return hs('Angebot kalkulieren', `Sie arbeiten im Vertrieb der ${firm}. Ein Kunde fragt einen Artikel an, den Sie für ${euro(list)} (Listeneinkaufspreis) beziehen. Der Lieferer gewährt ${supRebate} % Rabatt und ${supSkonto} % Skonto, die Bezugskosten betragen ${euro(freight)} je Stück. Sie kalkulieren mit ${handling} % Handlungskosten und ${profit} % Gewinn und gewähren dem Kunden ${custSkonto} % Skonto und ${custRebate} % Rabatt.`, [
    tableTask(12, 'Führen Sie die Angebotskalkulation (Vorwärtskalkulation) für ein Stück durch.', ['Kalkulationsschritt', 'Betrag'], [
      ['Listeneinkaufspreis', euro(list)], [`− ${supRebate} % Liefererrabatt`, m(rebate)], ['= Zieleinkaufspreis', m(target)], [`− ${supSkonto} % Liefererskonto`, m(skonto)], ['= Bareinkaufspreis', m(cash)], ['+ Bezugskosten', euro(freight)], ['= Bezugspreis', m(cost)],
      [`+ ${handling} % Handlungskosten = Selbstkosten`, m(selfCost)], [`+ ${profit} % Gewinn = Barverkaufspreis`, m(barvk)], [`+ ${custSkonto} % Kundenskonto (im Hundert) = Zielverkaufspreis`, m(zielvk)], [`+ ${custRebate} % Kundenrabatt (im Hundert) = Listenverkaufspreis`, m(listvk)]
    ], `Bezugspreis ${euro(cost)}, Selbstkosten ${euro(selfCost)}, Barverkaufspreis ${euro(barvk)}. Kundenskonto und -rabatt werden im Hundert gerechnet: ${euro(barvk)} ÷ ${de(1 - custSkonto / 100, 2)} = ${euro(zielvk)}, ÷ ${de(1 - custRebate / 100, 2)} = ${euro(listvk)}.`),
    calcTask(4, `Der Kunde bestellt ${qty} Stück. Berechnen Sie den Rechnungsbetrag brutto nach Abzug des Kundenrabatts (19 % USt).`, [{ label: 'Rechnungsbetrag', a: gross, unit: '€', tol: 0.05 }],
      `${qty} · ${euro(listvk)} · ${de(1 - custRebate / 100, 2)} · 1,19 ≈ ${euro(gross)}.`),
    pool(
      { ...choice('Sie schreiben „Angebot freibleibend“. Was bedeutet das?', ['Das Angebot ist unverbindlich, Sie sind nicht daran gebunden', 'Die Lieferung ist kostenlos', 'Der Kunde muss das Angebot annehmen', 'Das Angebot gilt genau vier Wochen'], 0, 'Freizeichnungsklauseln wie „freibleibend“ oder „solange der Vorrat reicht“ schränken die Bindung an das Angebot ein.'), points: 3 },
      { ...choice('Wie lange ist ein schriftliches Angebot ohne Frist gegenüber Abwesenden bindend?', ['So lange, wie unter normalen Umständen mit einer Antwort zu rechnen ist', 'Genau 24 Stunden', 'Immer zwei Wochen', 'Unbegrenzt'], 0, '§ 147 Abs. 2 BGB: Bindung bis zu dem Zeitpunkt, an dem der Eingang der Antwort unter regelmäßigen Umständen erwartet werden darf.'), points: 3 }
    ),
    multiChoice('Welche zwei Angaben gehören in ein vollständiges Angebot?', ['Preis und Lieferbedingungen', 'Private Telefonnummer des Geschäftsführers', 'Zahlungsbedingungen', 'Gewinnzuschlag der Kalkulation', 'Interne Kostenstelle'], [0, 2],
      'Ein Angebot nennt Art, Menge, Preis, Lieferung und Zahlung. Kalkulationsdetails bleiben intern.', 3),
    linesTask(3, 'Nennen Sie drei Möglichkeiten, das Angebot für den Kunden attraktiver zu machen, ohne den Listenpreis zu senken.', 3,
      [1, 'Etwa kürzere Lieferzeit oder kostenlose Lieferung'], [1, 'Etwa Mengenrabatt ab einer Staffel oder Skonto'], [1, 'Etwa Serviceleistungen, Garantie oder Musterlieferung'])
  ]);
}

function kbpRechnung(r, firm) {
  const qty = r.int(10, 120), price = r.step(8, 60, 0.5), rebate = r.pick([0, 5, 10]), freight = r.pick([0, 19.9, 35, 49]), skonto = r.pick([2, 3]);
  const goods = roundTo(qty * price, 2), rebateAmount = roundTo(goods * rebate / 100, 2), net = roundTo(goods - rebateAmount + freight, 2), vat = roundTo(net * 0.19, 2), gross = roundTo(net + vat, 2);
  const skontoAmount = roundTo(gross * skonto / 100, 2), pay = roundTo(gross - skontoAmount, 2);
  const m = a => num(a, undefined, '€');
  const terms = r.pick([['ab Werk', 'Der Käufer trägt alle Versandkosten ab dem Lager des Verkäufers.'], ['frei Haus', 'Der Verkäufer trägt alle Versandkosten bis zum Käufer.'], ['unfrei', 'Der Käufer trägt die Fracht ab der Versandstation.']]);
  return hs('Auftrag abwickeln und Rechnung erstellen', `Ein Kunde bestellt bei der ${firm} ${qty} Stück zu ${euro(price)} netto. Vereinbart sind ${rebate} % Rabatt, ${freight ? `${euro(freight)} Versandkosten` : 'keine Versandkosten'} und ${skonto} % Skonto bei Zahlung innerhalb von 10 Tagen.`, [
    tableTask(10, 'Erstellen Sie die Rechnung und berechnen Sie den Zahlbetrag bei Skontoabzug.', ['Position', 'Betrag'], [
      ['Warenwert', m(goods)], ['− Rabatt', m(rebateAmount)], ['+ Versand', euro(freight)], ['= Nettobetrag', m(net)], ['+ 19 % USt', m(vat)], ['= Rechnungsbetrag', m(gross)], [`− ${skonto} % Skonto`, m(skontoAmount)], ['= Zahlbetrag', m(pay)]
    ], `${qty} · ${euro(price)} = ${euro(goods)}, Rabatt ${euro(rebateAmount)}, Netto ${euro(net)}, USt ${euro(vat)}, brutto ${euro(gross)}. Skonto ${euro(skontoAmount)}, Zahlbetrag ${euro(pay)}.`),
    { ...choice(`Im Vertrag steht „${terms[0]}“. Was bedeutet das?`, ['Der Käufer trägt alle Versandkosten ab dem Lager des Verkäufers.', 'Der Verkäufer trägt alle Versandkosten bis zum Käufer.', 'Der Käufer trägt die Fracht ab der Versandstation.', 'Die Ware wird nur gegen Vorkasse geliefert.'], ['ab Werk', 'frei Haus', 'unfrei'].indexOf(terms[0]), terms[1]), points: 3 },
    orderTask('Bringen Sie die Schritte der Auftragsabwicklung in die richtige Reihenfolge.', ['Rechnung erstellen', 'Bestellung prüfen', 'Ware kommissionieren und versenden', 'Auftragsbestätigung senden', 'Zahlungseingang überwachen'], [4, 1, 3, 2, 5],
      'Bestellung prüfen, bestätigen, versenden, Rechnung stellen, Zahlungseingang überwachen.', 4),
    multiChoice('Welche zwei Angaben sind Pflichtangaben einer Rechnung nach § 14 UStG?', ['Steuernummer oder USt-IdNr. des leistenden Unternehmers', 'Geburtsdatum des Kunden', 'Fortlaufende Rechnungsnummer', 'Name des Sachbearbeiters', 'Telefonnummer des Kunden'], [0, 2],
      'Pflicht sind u. a. Namen und Anschriften, Steuernummer oder USt-IdNr., Ausstellungsdatum, fortlaufende Nummer, Menge und Art, Entgelt, Steuersatz und -betrag.', 4),
    linesTask(4, 'Nennen Sie zwei Inhalte einer Auftragsbestätigung und erklären Sie, warum sie wichtig ist.', 2,
      [2, 'Inhalte: Artikel, Menge, Preis, Liefertermin, Zahlungsbedingungen.'], [2, 'Sie sichert ab, dass beide Seiten dasselbe vereinbart haben, besonders wenn die Bestellung vom Angebot abweicht.'])
  ]);
}

function kbpMahnung(r, firm) {
  const amount = r.step(800, 9800, 10), days = r.int(15, 90), base = r.pick([1.27, 1.52, 2.27, 3.12, 3.37]), b2b = r.chance(0.6);
  const rate = roundTo(base + (b2b ? 9 : 5), 2);
  const interest = roundTo(amount * rate / 100 * days / 365, 2);
  return hs('Zahlungsverzug bearbeiten', `Eine Rechnung der ${firm} über ${euro(amount)} wurde nicht bezahlt. Der Kunde ist ${b2b ? 'ein Unternehmen' : 'ein Verbraucher'} und seit ${days} Tagen in Verzug. Der Basiszinssatz beträgt ${de(base, 2)} %.`, [
    calcTask(8, 'Berechnen Sie den Verzugszinssatz und die Verzugszinsen (365 Tage).', [{ label: 'Zinssatz', a: rate, unit: '%', tol: 0.001 }, { label: 'Verzugszinsen', a: interest, unit: '€', tol: 0.02 }],
      `§ 288 BGB: ${b2b ? 'Ohne Verbraucherbeteiligung 9' : 'Mit Verbraucher 5'} Prozentpunkte über dem Basiszinssatz, also ${de(rate, 2)} %. ${euro(amount)} · ${de(rate, 2)} % · ${days} ÷ 365 = ${euro(interest)}.${b2b ? ' Zusätzlich kann eine Pauschale von 40 € verlangt werden.' : ''}`),
    { ...choice('Wann kommt ein Unternehmen als Schuldner spätestens ohne Mahnung in Verzug, wenn kein Zahlungstermin vereinbart ist?', ['30 Tage nach Fälligkeit und Zugang der Rechnung', 'Sofort mit Erhalt der Ware', 'Erst nach drei Mahnungen', 'Nach einem Jahr'], 0, '§ 286 Abs. 3 BGB: spätestens 30 Tage nach Fälligkeit und Zugang der Rechnung. Verbraucher nur, wenn in der Rechnung darauf hingewiesen wurde.'), points: 3 },
    orderTask('Bringen Sie die Schritte vom außergerichtlichen zum gerichtlichen Mahnverfahren in die richtige Reihenfolge.', ['Mahnbescheid beantragen', 'Zahlungserinnerung', 'Vollstreckungsbescheid beantragen', 'Letzte Mahnung mit Fristsetzung', 'Zwangsvollstreckung'], [3, 1, 4, 2, 5],
      'Zahlungserinnerung, letzte Mahnung, Mahnbescheid, Vollstreckungsbescheid, Zwangsvollstreckung.', 4),
    linesTask(6, 'Formulieren Sie den Kern einer Mahnung: Bezug, Forderung mit Frist und Hinweis auf Folgen.', 3,
      [2, 'Bezug auf Rechnungsnummer, Datum und offenen Betrag.'], [2, 'Klare Zahlungsfrist mit Datum.'], [2, 'Sachlicher Hinweis auf Verzugszinsen und weitere Schritte (gerichtliches Mahnverfahren).']),
    { ...choice('Wann verjährt eine gewöhnliche Kaufpreisforderung aus dem Jahr 2026?', ['Mit Ablauf des 31.12.2029', 'Mit Ablauf des 31.12.2026', 'Nach 10 Jahren', 'Nie'], 0, '§§ 195, 199 BGB: regelmäßige Verjährung 3 Jahre, beginnend mit dem Ende des Jahres, in dem der Anspruch entstanden ist.'), points: 4 }
  ]);
}

function kbpReklamation(r, firm) {
  const orders = [r.int(100, 200), r.int(120, 240)], complaints = [r.int(5, 18), r.int(3, 15)];
  const quotes = orders.map((o, i) => roundTo(complaints[i] / o * 100, 2));
  const customers = ['Kunde 1', 'Kunde 2', 'Kunde 3', 'Kunde 4', 'Kunde 5'];
  const sales = customers.map(() => r.step(5000, 80000, 1000));
  const total = sales.reduce((a, b) => a + b, 0);
  const shares = sales.map(s => roundTo(s / total * 100, 2));
  const cls = shares.map(s => s >= 25 ? 0 : s >= 10 ? 1 : 2);
  return hs('Reklamation und Kundenauswertung', `Ein Kunde der ${firm} reklamiert beschädigte Ware. Im Vertrieb werden außerdem Reklamationen und Umsätze ausgewertet: Im Mai gab es ${complaints[0]} Reklamationen bei ${orders[0]} Aufträgen, im Juni ${complaints[1]} bei ${orders[1]}.`, [
    calcTask(6, 'Berechnen Sie die Reklamationsquoten für Mai und Juni und die Veränderung in Prozentpunkten.', [{ label: 'Mai', a: quotes[0], unit: '%', tol: 0.01 }, { label: 'Juni', a: quotes[1], unit: '%', tol: 0.01 }, { label: 'Veränderung', a: roundTo(quotes[1] - quotes[0], 2), unit: 'Prozentpunkte', tol: 0.02 }],
      `${complaints[0]} ÷ ${orders[0]} · 100 ≈ ${de(quotes[0], 2)} %. ${complaints[1]} ÷ ${orders[1]} · 100 ≈ ${de(quotes[1], 2)} %. Veränderung ${de(roundTo(quotes[1] - quotes[0], 2), 2)} Prozentpunkte.`),
    tableTask(8, 'Führen Sie eine ABC-Analyse der Kunden durch: A ab 25 % Umsatzanteil, B ab 10 %, C darunter.', ['Kunde', 'Umsatz', 'Anteil in %', 'Klasse'],
      customers.map((c, i) => [c, euro(sales[i]), num(shares[i], 0.01), { o: ['A', 'B', 'C'], a: cls[i] }]),
      `Gesamtumsatz ${euro(total)}. ` + customers.map((c, i) => `${c}: ${de(shares[i], 2)} % (${'ABC'[cls[i]]})`).join(', ') + '.'),
    { ...choice('Der Kunde verlangt wegen der beschädigten Ware sofort sein Geld zurück. Was muss er nach dem Gesetz in der Regel zuerst verlangen?', ['Nacherfüllung (Reparatur oder Ersatzlieferung)', 'Rücktritt vom Vertrag', 'Schadensersatz statt der Leistung', 'Minderung um 50 %'], 0, '§ 439 BGB: Vorrang der Nacherfüllung. Rücktritt oder Minderung erst, wenn die Nacherfüllung fehlschlägt oder verweigert wird.'), points: 3 },
    linesTask(5, 'Formulieren Sie eine kundenorientierte Antwort auf die Reklamation in drei Sätzen.', 3,
      [2, 'Bedauern und Dank für den Hinweis.'], [2, 'Konkrete Lösung mit Termin, etwa Ersatzlieferung bis Freitag.'], [1, 'Hinweis zur Rücksendung, ohne Kosten für den Kunden.']),
    { ...choice('Welche Maßnahme senkt die Reklamationsquote nachhaltig?', ['Ursachen der Reklamationen auswerten und den Prozess anpassen', 'Reklamationen nicht mehr erfassen', 'Die Preise erhöhen', 'Reklamationen nur noch telefonisch annehmen'], 0, 'Nur wer Ursachen auswertet (etwa Verpackung, Kommissionierung), kann Fehler dauerhaft vermeiden.'), points: 3 }
  ]);
}

const bueroKbpSet = {
  id: 'buero-kbp-satz', stage: 'Teil 2', minutes: 150, occupationId: 'kfmfb25',
  title: 'Kundenbeziehungsprozesse – Prüfungssatz',
  summary: 'Vier Aufgaben zu je 25 Punkten: Angebotskalkulation, Rechnung, Zahlungsverzug, Reklamation und Kundenauswertung. Bei jedem Durchgang neue Werte.',
  realistic: 'Wie in der IHK-Prüfung: ein Unternehmen, mehrere Aufgaben mit Rechnungen, Fachfragen und Formulierungen, 150 Minuten.',
  source: officeExamSource,
  build: r => {
    const firm = r.pick(bueroCompanies);
    return [kbpKalkulation(r, firm), kbpRechnung(r, firm), kbpMahnung(r, firm), kbpReklamation(r, firm)];
  }
};

for (const id of ['buero-informationstechnik', 'buero-kundenbeziehungen']) {
  const exam = officeExams.find(item => item.id === id);
  if (exam) Object.assign(exam, { short: true, minutes: 30, summary: 'Kurztraining: ' + exam.summary });
}
officeExams.unshift(bueroItSet, bueroKbpSet);
officeExamStructure.areas.find(area => area.id === 'it-buero').exams.unshift('buero-it-satz');
officeExamStructure.areas.find(area => area.id === 'kbp').exams.unshift('buero-kbp-satz');
occupationExamProfiles.get('kfmfb25').description = 'Prüfungsbereiche nach der Ausbildungsordnung ab August 2025. Die Prüfungssätze haben 100 Punkte und bei jedem Durchgang neue Werte, die Kurztrainings sind kompakte Übungen.';
