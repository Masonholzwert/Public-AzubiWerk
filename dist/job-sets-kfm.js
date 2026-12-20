// Kaufmännische Berufe: full written exam sets (4 Aufgaben × 25 Punkte) with new values on every attempt.
// Einzelhandel/Verkauf, Industriekaufleute, Groß- und Außenhandel, Bankkaufleute, Lagerlogistik.
const ch = (prompt, options, correct, explanation, points = 3) => ({ ...choice(prompt, options, correct, explanation), points });
const sel = (options, a) => ({ o: options, a });
const money = a => ({ a: roundTo(a, 2), unit: '€' });
const pct = (a, tol = 0.01) => ({ a: roundTo(a, 2), unit: '%', tol });

// Handel ---------------------------------------------------------------------------------------
const retailShops = ['Modehaus Lindner GmbH', 'Sport Krämer KG', 'Elektro Wendt GmbH', 'Feinkost Albers GmbH', 'Wohnwelt Petersen GmbH', 'Buchhandlung Seidel OHG'];
const retailGoods = {
  'Modehaus Lindner GmbH': ['Winterjacke', 'Jeans', 'Strickpullover'],
  'Sport Krämer KG': ['Laufschuh', 'Fahrradhelm', 'Trekkingrucksack'],
  'Elektro Wendt GmbH': ['Kaffeevollautomat', 'Bluetooth-Lautsprecher', 'Akkustaubsauger'],
  'Feinkost Albers GmbH': ['Präsentkorb', 'Olivenöl (Kiste)', 'Espresso (Karton)'],
  'Wohnwelt Petersen GmbH': ['Stehleuchte', 'Bürostuhl', 'Teppich 160 × 230'],
  'Buchhandlung Seidel OHG': ['Bildband', 'Lernkalender', 'Gesellschaftsspiel']
};

function retailCalcRows(r) {
  const list = r.step(40, 380, 0.5), rebate = r.pick([5, 8, 10, 12, 15, 20]), skonto = r.pick([2, 3]), freight = r.step(1, 9, 0.1);
  const hk = r.pick([25, 28, 30, 32, 35, 40]), profit = r.pick([5, 8, 10, 12]);
  const zep = roundTo(list * (1 - rebate / 100)), bep = roundTo(zep * (1 - skonto / 100)), bp = roundTo(bep + freight);
  const sk = roundTo(bp * (1 + hk / 100)), nvp = roundTo(sk * (1 + profit / 100)), bvp = roundTo(nvp * 1.19);
  const zuschlag = roundTo((nvp - bp) / bp * 100), faktor = roundTo(bvp / bp, 4), spanne = roundTo((nvp - bp) / nvp * 100);
  return { list, rebate, skonto, freight, hk, profit, zep, bep, bp, sk, nvp, bvp, zuschlag, faktor, spanne };
}

function handelKalkulation(r, shop) {
  const good = r.pick(retailGoods[shop]);
  const c = retailCalcRows(r);
  const competitor = roundTo(c.bvp * r.pick([0.88, 0.92, 0.95, 1.04]), 2);
  const maxBp = roundTo(competitor / c.faktor, 2);
  return hs('Verkaufspreis kalkulieren', `Die ${shop} nimmt den Artikel „${good}“ neu ins Sortiment. Der Lieferer bietet ihn zu einem Listeneinkaufspreis von ${euro(c.list)} je Stück an, abzüglich ${c.rebate} % Liefererrabatt und ${c.skonto} % Liefererskonto. Die Bezugskosten betragen ${euro(c.freight)} je Stück. Das Unternehmen rechnet mit ${c.hk} % Handlungskosten und ${c.profit} % Gewinn.`, [
    tableTask(10, 'Ermitteln Sie den Bruttoverkaufspreis (Umsatzsteuer 19 %). Runden Sie jeden Schritt auf zwei Nachkommastellen.', ['Kalkulationsschema', 'Betrag'], [
      ['Listeneinkaufspreis', euro(c.list)], [`− ${c.rebate} % Liefererrabatt = Zieleinkaufspreis`, money(c.zep)], [`− ${c.skonto} % Liefererskonto = Bareinkaufspreis`, money(c.bep)],
      ['+ Bezugskosten = Bezugspreis (Einstandspreis)', money(c.bp)], [`+ ${c.hk} % Handlungskosten = Selbstkosten`, money(c.sk)], [`+ ${c.profit} % Gewinn = Nettoverkaufspreis`, money(c.nvp)], ['+ 19 % USt = Bruttoverkaufspreis', money(c.bvp)]
    ], `${euro(c.list)} − ${c.rebate} % = ${euro(c.zep)}; − ${c.skonto} % = ${euro(c.bep)}; + ${euro(c.freight)} = ${euro(c.bp)}; + ${c.hk} % = ${euro(c.sk)}; + ${c.profit} % = ${euro(c.nvp)}; + 19 % = ${euro(c.bvp)}.`),
    calcTask(6, 'Berechnen Sie den Kalkulationszuschlag und die Handelsspanne (bezogen auf den Nettoverkaufspreis).', [{ label: 'Kalkulationszuschlag', ...pct(c.zuschlag, 0.02) }, { label: 'Handelsspanne', ...pct(c.spanne, 0.02) }],
      `Zuschlag: (${euro(c.nvp)} − ${euro(c.bp)}) ÷ ${euro(c.bp)} · 100 ≈ ${de(c.zuschlag, 2)} %. Spanne: (${euro(c.nvp)} − ${euro(c.bp)}) ÷ ${euro(c.nvp)} · 100 ≈ ${de(c.spanne, 2)} %.`),
    calcTask(5, `Ein Mitbewerber bietet den Artikel für ${euro(competitor)} brutto an. Wie hoch darf der Bezugspreis höchstens sein, wenn Sie mit demselben Kalkulationsfaktor (${de(c.faktor, 4)}) den Preis des Mitbewerbers erreichen wollen?`,
      [{ label: 'Höchster Bezugspreis', a: maxBp, unit: '€', tol: 0.05 }], `Rückwärtskalkulation: ${euro(competitor)} ÷ ${de(c.faktor, 4)} ≈ ${euro(maxBp)}.`),
    pool(
      ch('Was versteht man unter einer Mischkalkulation?', ['Einige Artikel werden knapp kalkuliert, andere mit höherem Aufschlag, damit insgesamt der Gewinn stimmt', 'Alle Artikel erhalten denselben Aufschlag', 'Der Preis wird nur nach den Selbstkosten festgelegt', 'Der Hersteller schreibt den Verkaufspreis vor'], 0, 'Mischkalkulation (Ausgleichskalkulation): Lockvogel- und Niedrigpreisartikel werden durch Artikel mit höheren Aufschlägen ausgeglichen.', 4),
      ch('Was bedeutet ein „Schwellenpreis“ wie 19,99 €?', ['Ein Preis knapp unter einer runden Zahl, der günstiger wirkt', 'Der gesetzlich festgelegte Mindestpreis', 'Der Preis ab dem Rabatt gewährt wird', 'Der Preis inklusive Lieferung'], 0, 'Schwellenpreise (gebrochene Preise) liegen knapp unter einer Preisschwelle und werden als deutlich günstiger wahrgenommen.', 4)
    )
  ]);
}

function handelLager(r, shop) {
  const good = r.pick(retailGoods[shop]);
  const ab = r.step(60, 200, 5), q = [0, 1, 2, 3].map(() => r.step(40, 220, 5));
  const avg = roundTo((ab + q.reduce((a, b) => a + b, 0)) / 5, 2);
  const sales = r.step(Math.round(avg * 4), Math.round(avg * 9), 10);
  const uh = roundTo(sales / avg, 2), days = roundTo(360 / uh, 1);
  const daily = r.int(3, 12), lead = r.int(4, 10), min = daily * r.int(2, 4);
  const melde = daily * lead + min;
  const soll = r.int(80, 220), ist = soll - r.int(1, 6), value = r.step(8, 60, 0.5);
  return hs('Lagerbestand und Inventur', `Für den Artikel „${good}“ liegen die Bestände des letzten Jahres vor (Anlage 1). Im Jahr wurden ${sales} Stück verkauft. Der Tagesabsatz liegt bei ${daily} Stück, die Lieferzeit bei ${lead} Verkaufstagen, der Mindestbestand bei ${min} Stück.`, [
    tableTask(9, 'Berechnen Sie die Lagerkennzahlen (Lagerdauer auf eine Nachkommastelle, Jahr = 360 Tage).', ['Kennzahl', 'Ergebnis'], [
      ['Durchschnittlicher Lagerbestand (Stück)', { a: avg, tol: 0.01 }], ['Umschlagshäufigkeit', { a: uh, tol: 0.02 }], ['Durchschnittliche Lagerdauer (Tage)', { a: days, tol: 0.2, unit: 'Tage' }]
    ], `Ø Bestand = (${ab} + ${q.join(' + ')}) ÷ 5 = ${de(avg, 2)} Stück. UH = ${sales} ÷ ${de(avg, 2)} ≈ ${de(uh, 2)}. Lagerdauer = 360 ÷ ${de(uh, 2)} ≈ ${de(days, 1)} Tage.`),
    numberTask('Berechnen Sie den Meldebestand.', melde, 'Stück', `Meldebestand = Tagesabsatz · Lieferzeit + Mindestbestand = ${daily} · ${lead} + ${min} = ${melde} Stück.`, 4, 0),
    { ...choice('Welche Wirkung hat eine höhere Umschlagshäufigkeit?', ['Das Kapital ist kürzer im Lager gebunden, Lagerkosten und Risiko sinken', 'Die Lagerdauer steigt', 'Der Mindestbestand muss erhöht werden', 'Der Wareneinsatz sinkt automatisch'], 0, 'Je öfter das Lager umgeschlagen wird, desto kürzer die Lagerdauer und desto geringer Kapitalbindung, Zinskosten und Risiko (Schwund, Veralten).'), points: 3 },
    calcTask(5, `Bei der Inventur werden ${ist} Stück gezählt, die Warenwirtschaft zeigt ${soll} Stück. Der Bezugspreis beträgt ${euro(value)}. Ermitteln Sie die Inventurdifferenz in Stück und in Euro.`,
      [{ label: 'Differenz (Ist − Soll)', a: ist - soll, unit: 'Stück', tol: 0 }, { label: 'Wert (Ist − Soll)', a: roundTo((ist - soll) * value), unit: '€', tol: 0.02 }],
      `Ist − Soll = ${ist} − ${soll} = ${ist - soll} Stück; ${ist - soll} · ${euro(value)} = ${euro((ist - soll) * value)} (Fehlbestand).`),
    matchTask('Ordnen Sie die Inventurverfahren zu.', ['Stichtagsinventur', 'Permanente Inventur', 'Verlegte Inventur', 'Stichprobeninventur'],
      ['Zählung zeitnah am Abschlussstichtag', 'Bestände laufend fortgeschrieben, Zählung zu beliebigem Zeitpunkt im Jahr', 'Zählung bis 3 Monate vor oder 2 Monate nach dem Stichtag, Wert wird fortgeschrieben', 'Hochrechnung mit mathematisch-statistischen Verfahren'], [0, 1, 2, 3],
      'Stichtagsinventur am Stichtag (±10 Tage); permanente Inventur über die Lagerbuchführung; verlegte Inventur nach § 241 Abs. 3 HGB; Stichprobeninventur nach § 241 Abs. 1 HGB.', 4)
  ], [{ title: 'Bestände (Stück)', body: sheet(['Zeitpunkt', 'Bestand'], [['Jahresanfangsbestand', String(ab)], ...q.map((v, i) => [`Ende ${i + 1}. Quartal`, String(v)])]) }]);
}

function handelWareneingang(r, shop) {
  const good = r.pick(retailGoods[shop]);
  const ordered = r.step(40, 120, 10), delivered = ordered - r.pick([0, 5, 10]), damaged = r.int(1, 4);
  const price = r.step(20, 90, 0.5);
  const ok = delivered - damaged;
  return hs('Wareneingang und Mängelrüge', `Bei der ${shop} trifft eine Lieferung „${good}“ ein. Bestellt wurden ${ordered} Stück zu je ${euro(price)} netto. Laut Lieferschein wurden ${delivered} Stück geliefert, davon sind ${damaged} Stück beschädigt.`, [
    orderTask('Bringen Sie die Schritte der Warenannahme in die richtige Reihenfolge.', ['Ware auspacken und auf Menge und Beschaffenheit prüfen', 'Anschrift und Anzahl der Packstücke mit dem Lieferschein vergleichen', 'Äußerlich erkennbare Schäden in Gegenwart des Fahrers vermerken', 'Wareneingang in der Warenwirtschaft buchen'], [3, 1, 2, 4],
      'Zuerst in Gegenwart des Frachtführers Empfänger, Packstückzahl und Verpackung prüfen und Schäden vermerken, dann unverzüglich auspacken und prüfen, danach buchen.', 4),
    calcTask(6, 'Wie viele Stück sind mangelfrei eingetroffen und welcher Nettobetrag ist für die mangelfreie Ware zu zahlen?', [{ label: 'Mangelfreie Menge', a: ok, unit: 'Stück', tol: 0 }, { label: 'Nettobetrag', ...money(ok * price) }],
      `${delivered} − ${damaged} = ${ok} Stück; ${ok} · ${euro(price)} = ${euro(ok * price)}.`),
    { ...choice('Bis wann muss der Händler beim zweiseitigen Handelskauf einen offenen Mangel rügen?', ['Unverzüglich nach der Untersuchung (§ 377 HGB)', 'Innerhalb von 2 Jahren', 'Innerhalb von 14 Tagen', 'Erst beim Verkauf an den Kunden'], 0, '§ 377 HGB: Ware unverzüglich untersuchen und offene Mängel unverzüglich rügen, sonst gilt die Ware als genehmigt.'), points: 4 },
    matchTask('Ordnen Sie die Mängelarten zu.', ['Statt 100 nur 90 Stück geliefert', 'Statt „Größe M“ wurde „Größe L“ geliefert', 'Das Gerät ist ohne Bedienungsanleitung', 'Die Ware hat Kratzer'], ['Mangel in der Menge (Quantitätsmangel)', 'Falschlieferung (Aliud)', 'Fehlende/mangelhafte Montage- oder Bedienungsanleitung', 'Mangel in der Beschaffenheit (Qualität)'], [0, 1, 2, 3],
      'Mangelarten nach § 434 BGB: Sachmangel (Beschaffenheit), Falsch- und Zuweniglieferung, fehlende Anleitung.', 4),
    linesTask(7, 'Nennen Sie zwei vorrangige Rechte des Käufers bei mangelhafter Lieferung und zwei nachrangige Rechte.', 4,
      [2, 'Vorrangig: Nacherfüllung durch Nachbesserung (Reparatur) …'], [2, '… oder Ersatzlieferung (Neulieferung).'], [3, 'Nachrangig (nach erfolgloser Fristsetzung): Rücktritt, Minderung, Schadensersatz bzw. Ersatz vergeblicher Aufwendungen.'])
  ]);
}

function handelKennzahlen(r, shop) {
  const area = r.step(180, 900, 10), staff = r.step(4, 14, 0.5), sales = r.step(600000, 2400000, 10000);
  const einsatz = roundTo(sales * r.pick([0.55, 0.6, 0.62, 0.65, 0.7]), 0);
  const roh = sales - einsatz, rohq = roundTo(roh / sales * 100);
  const start = r.step(150, 300, 50), cash = r.step(1800, 4800, 0.1), out = r.step(20, 80, 0.5), counted = roundTo(start + cash - out - r.pick([0, 0, 5, 10, 0.5]), 2);
  const soll = roundTo(start + cash - out);
  return hs('Kennzahlen und Kassenabrechnung', `Die ${shop} hat ${de(area)} m² Verkaufsfläche und ${de(staff)} Vollzeitkräfte im Verkauf. Der Nettoumsatz des letzten Jahres betrug ${euro(sales)}, der Wareneinsatz ${euro(einsatz)}.`, [
    tableTask(10, 'Berechnen Sie die Kennzahlen.', ['Kennzahl', 'Ergebnis'], [
      ['Flächenproduktivität (Umsatz je m²)', money(sales / area)], ['Umsatz je Vollzeitkraft', money(sales / staff)], ['Rohgewinn', money(roh)], ['Rohgewinnquote (in % vom Umsatz)', pct(rohq)]
    ], `${euro(sales)} ÷ ${de(area)} m² = ${euro(sales / area)}; ÷ ${de(staff)} = ${euro(sales / staff)}; Rohgewinn ${euro(sales)} − ${euro(einsatz)} = ${euro(roh)}; Quote ${de(rohq, 2)} %.`),
    tableTask(7, `Erstellen Sie die Kassenabrechnung. Wechselgeld am Morgen ${euro(start)}, Bareinnahmen laut Kassenbericht ${euro(cash)}, Barauszahlung für Büromaterial ${euro(out)}. Gezählt werden am Abend ${euro(counted)}.`, ['Position', 'Betrag'], [
      ['Soll-Bestand', money(soll)], ['Ist-Bestand', euro(counted)], ['Kassendifferenz (Ist − Soll)', money(counted - soll)], ['Ergebnis', sel(['Kassenfehlbetrag', 'Kassenüberschuss', 'Kasse stimmt'], counted < soll ? 0 : counted > soll ? 1 : 2)]
    ], `Soll = ${euro(start)} + ${euro(cash)} − ${euro(out)} = ${euro(soll)}. Differenz ${euro(counted - soll)}.`),
    { ...choice('Welche Maßnahme erhöht die Flächenproduktivität?', ['Umschlagschwache Artikel auslisten und die Fläche umsatzstarken Warengruppen geben', 'Die Verkaufsfläche ohne Sortimentsänderung vergrößern', 'Mehr Lagerfläche im Verkaufsraum einrichten', 'Die Öffnungszeiten verkürzen'], 0, 'Mehr Umsatz auf derselben Fläche: Flächen nach Ertrag verteilen (Space Management), Ladenhüter auslisten.'), points: 4 },
    multiChoice('Welche zwei Angaben müssen nach der Kassensicherungsverordnung auf einem Kassenbeleg stehen?', ['Datum und Uhrzeit des Vorgangs', 'Name des Kunden', 'Menge und Art der Waren', 'Die Kontonummer des Händlers', 'Der Einkaufspreis'], [0, 2],
      '§ 6 KassenSichV: u. a. Name und Anschrift des Unternehmens, Datum und Zeit, Menge und Art der Lieferung, Transaktionsnummer, Entgelt und Steuerbetrag, Seriennummer des Aufzeichnungssystems.', 4)
  ]);
}

function verkaufGespraech(r, shop) {
  const good = r.pick(retailGoods[shop]);
  return hs('Verkaufsgespräch führen', `Eine Kundin interessiert sich in der ${shop} für „${good}“. Sie sagt: „Ich schaue mich nur um, aber das sieht interessant aus.“`, [
    orderTask('Bringen Sie die Phasen des Verkaufsgesprächs in die richtige Reihenfolge.', ['Ware vorlegen und Verkaufsargumente nennen', 'Kontakt aufnehmen und begrüßen', 'Kaufentscheidung herbeiführen und Zusatzangebote machen', 'Bedarf ermitteln', 'Verabschieden'], [3, 1, 4, 2, 5],
      'Kontaktaufnahme, Bedarfsermittlung, Warenvorlage mit Argumentation (inkl. Preisnennung und Einwandbehandlung), Kaufabschluss mit Ergänzungsangeboten, Verabschiedung.', 5),
    matchTask('Ordnen Sie die Fragen der richtigen Frageart zu.', ['„Wofür möchten Sie das Produkt verwenden?“', '„Darf es die blaue oder die graue Ausführung sein?“', '„Sie möchten also ein leichtes Modell?“', '„Haben Sie schon einmal so ein Gerät benutzt?“'],
      ['Offene Frage (W-Frage)', 'Alternativfrage', 'Kontrollfrage', 'Geschlossene Frage'], [0, 1, 2, 3], 'Offene Fragen starten mit W-Wort, Alternativfragen bieten zwei Möglichkeiten, Kontrollfragen bestätigen Verstandenes, geschlossene Fragen erlauben nur Ja/Nein.', 4),
    linesTask(6, `Formulieren Sie zu „${good}“ zwei Verkaufsargumente nach dem Schema Produktmerkmal → Kundennutzen („Sie-Stil“).`, 2,
      [3, 'Merkmal genannt und in einen konkreten Nutzen für die Kundin übersetzt („… dadurch haben Sie …“).'], [3, 'Zweites Argument passend zum ermittelten Bedarf, Sie-Stil.']),
    pool(
      ch('Die Kundin sagt: „Das ist mir zu teuer.“ Welche Reaktion entspricht der Ja-aber-Methode?', ['„Ich verstehe, dass der Preis wichtig ist. Dafür hält das Produkt deutlich länger …“', '„Nein, das stimmt nicht.“', '„Dann kaufen Sie eben woanders.“', '„Der Preis ist vom Hersteller festgelegt.“'], 0, 'Ja-aber-Methode: Einwand anerkennen, dann mit einem Nutzenargument entkräften.', 4),
      ch('Welche Methode der Preisnennung ist im Verkaufsgespräch empfehlenswert?', ['Sandwich-Methode: Nutzen – Preis – Nutzen', 'Den Preis zuerst und ohne Erklärung nennen', 'Den Preis möglichst nicht nennen', 'Nur den Preis des teuersten Produkts nennen'], 0, 'Bei der Sandwich-Methode wird der Preis zwischen zwei Nutzenargumente „gepackt“.', 4)
    ),
    multiChoice('Welche zwei Angebote sind sinnvolle Ergänzungsangebote?', ['Passendes Zubehör oder Pflegemittel', 'Ein völlig anderes Produkt aus einer fremden Warengruppe', 'Eine Garantieverlängerung oder Serviceleistung', 'Ein günstigerer Ersatz für das gerade gekaufte Produkt', 'Ein Gutschein für den Mitbewerber'], [0, 2],
      'Ergänzungsangebote passen zum gekauften Artikel und erhöhen den Nutzen für die Kundin (Zubehör, Pflege, Service).', 6)
  ]);
}

function verkaufReklamation(r, shop) {
  const good = r.pick(retailGoods[shop]);
  const price = r.step(49, 499, 1), months = r.pick([3, 8, 14, 20]), share = r.pick([10, 15, 20, 25]);
  const minderung = roundTo(price * share / 100);
  const beweis = months <= 12;
  return hs('Reklamation und Umtausch', `Ein Kunde bringt „${good}“ zurück, den er vor ${months} Monaten für ${euro(price)} in der ${shop} gekauft hat. Ein Teil funktioniert nicht mehr. Der Kunde legt den Kassenbon vor.`, [
    { ...choice('Wie lange beträgt die gesetzliche Gewährleistungsfrist beim Kauf neuer Ware durch Verbraucher?', ['2 Jahre ab Übergabe', '6 Monate', '1 Jahr', '3 Jahre ab Jahresende'], 0, '§ 438 BGB: Mängelansprüche verjähren bei neuen beweglichen Sachen in 2 Jahren ab Ablieferung.'), points: 3 },
    { ...choice(`Der Mangel zeigt sich ${months} Monate nach dem Kauf. Wer muss beweisen, dass der Mangel schon bei Übergabe vorlag?`, ['Der Händler muss beweisen, dass der Mangel nicht vorlag', 'Der Kunde muss beweisen, dass der Mangel schon vorlag'], beweis ? 0 : 1,
      `§ 477 BGB: Zeigt sich der Mangel innerhalb eines Jahres, wird vermutet, dass er schon bei Übergabe vorlag (Beweislastumkehr). ${beweis ? 'Hier liegt der Mangel innerhalb dieser Frist.' : 'Nach einem Jahr muss der Kunde den Mangel bei Übergabe beweisen.'}`), points: 4, keepOrder: true },
    matchTask('Ordnen Sie die Begriffe zu.', ['Gewährleistung', 'Garantie', 'Kulanz', 'Umtausch einwandfreier Ware'], ['Gesetzliche Pflicht des Verkäufers bei Sachmängeln', 'Freiwilliges Versprechen, meist des Herstellers, mit eigenen Bedingungen', 'Entgegenkommen ohne rechtliche Pflicht', 'Nur wenn der Händler es zugesagt hat'], [0, 1, 2, 3],
      'Gewährleistung ist gesetzlich (§§ 437 ff. BGB), Garantie ist vertraglich freiwillig (§ 443 BGB), Kulanz ist freiwillig ohne Anspruch. Ein Umtauschrecht bei einwandfreier Ware gibt es im Laden nur, wenn es vereinbart ist.', 6),
    calcTask(5, `Nach zwei fehlgeschlagenen Reparaturen verlangt der Kunde eine Minderung von ${share} %. Wie hoch ist der Betrag, den der Kunde zurückerhält, und was hat er dann effektiv bezahlt?`,
      [{ label: 'Erstattung', ...money(minderung) }, { label: 'Effektiver Preis', ...money(price - minderung) }], `${euro(price)} · ${share} % = ${euro(minderung)}; ${euro(price)} − ${euro(minderung)} = ${euro(price - minderung)}.`),
    linesTask(7, 'Nennen Sie drei Regeln für ein kundenorientiertes Reklamationsgespräch.', 3,
      [2, 'Ruhig bleiben, aktiv zuhören, Kunden ausreden lassen.'], [2, 'Bedauern ausdrücken und Verständnis zeigen, nicht rechtfertigen.'], [3, 'Lösung anbieten und verbindlich vereinbaren (Reparatur, Ersatz, Termin), Vorgang dokumentieren.'])
  ]);
}

function verkaufWerbung(r, shop) {
  const normal = r.step(18000, 40000, 500), action = roundTo(normal * r.pick([1.12, 1.18, 1.25, 1.32]), 0), cost = r.step(1500, 4500, 100);
  const mehr = action - normal, quote = roundTo(mehr / cost, 2);
  const grams = r.pick([150, 200, 250, 400, 500, 750]), price = r.step(1.29, 6.99, 0.1);
  const grund = roundTo(price / grams * 1000);
  return hs('Werbemaßnahme planen und auswerten', `Die ${shop} plant eine Aktionswoche mit Prospekt und Social-Media-Anzeigen. In einer normalen Woche beträgt der Umsatz ${euro(normal)}. In der Aktionswoche wurden ${euro(action)} umgesetzt. Die Werbekosten betrugen ${euro(cost)}.`, [
    orderTask('Bringen Sie die Stufen der AIDA-Formel in die richtige Reihenfolge.', ['Desire – Kaufwunsch wecken', 'Attention – Aufmerksamkeit erregen', 'Action – zum Kauf auffordern', 'Interest – Interesse wecken'], [3, 1, 4, 2], 'AIDA: Attention, Interest, Desire, Action.', 4),
    calcTask(6, 'Berechnen Sie den Mehrumsatz und die Werbeerfolgskennzahl (Mehrumsatz je Euro Werbekosten).', [{ label: 'Mehrumsatz', ...money(mehr) }, { label: 'Werbeerfolg', a: quote, tol: 0.02 }],
      `${euro(action)} − ${euro(normal)} = ${euro(mehr)}; ${euro(mehr)} ÷ ${euro(cost)} ≈ ${de(quote, 2)}.`),
    numberTask(`Eine Packung mit ${grams} g kostet ${euro(price)}. Welcher Grundpreis je Kilogramm muss nach der Preisangabenverordnung angegeben werden?`, grund, '€/kg', `${euro(price)} ÷ ${grams} g · 1.000 = ${euro(grund)} je kg.`, 4, 0.01),
    multiChoice('Welche zwei Werbeaussagen sind nach dem UWG unzulässig?', ['„Nur heute: alles 50 % günstiger“, obwohl die Aktion schon seit Wochen läuft', '„Unsere Beratung ist kostenlos“', 'Unaufgeforderte Werbe-E-Mail an Verbraucher ohne Einwilligung', '„Neu im Sortiment: Wanderschuhe“', '„Jetzt 10 % Rabatt auf Jacken“ während eines tatsächlichen Aktionszeitraums'], [0, 2],
      'Irreführung über Dauer und Anlass (§ 5 UWG) und unzumutbare Belästigung durch Werbung per E-Mail ohne Einwilligung (§ 7 UWG) sind unzulässig.', 5),
    linesTask(6, 'Nennen Sie drei Angaben, die in einen Werbeplan gehören.', 3, [2, 'Werbeziel und Zielgruppe'], [2, 'Werbemittel und Werbeträger (z. B. Prospekt, Social Media)'], [2, 'Werbezeitraum, Streugebiet und Werbebudget'])
  ]);
}

function verkaufKasse(r, shop) {
  const sales = [r.step(4000, 9000, 10), r.step(6000, 14000, 10)], fees = [0.25, r.pick([0.9, 1.2, 1.5])];
  const cost = sales.map((s, i) => roundTo(s * fees[i] / 100));
  const bill = r.step(12, 95, 0.01), paid = Math.ceil(bill / 10) * 10 + r.pick([0, 10, 50]);
  return hs('Zahlungsarten und Kasse', `Die ${shop} wertet die Kartenzahlungen des Monats aus: ${euro(sales[0])} über girocard (Entgelt ${de(fees[0], 2)} %) und ${euro(sales[1])} über Kreditkarte (Entgelt ${de(fees[1], 2)} %).`, [
    tableTask(6, 'Berechnen Sie die Entgelte für die Kartenzahlungen.', ['Zahlungsart', 'Entgelt'], [['girocard', money(cost[0])], ['Kreditkarte', money(cost[1])], ['Summe', money(cost[0] + cost[1])]],
      `${euro(sales[0])} · ${de(fees[0], 2)} % = ${euro(cost[0])}; ${euro(sales[1])} · ${de(fees[1], 2)} % = ${euro(cost[1])}.`),
    numberTask(`Ein Kunde zahlt einen Betrag von ${euro(bill)} mit ${euro(paid)} bar. Wie viel Wechselgeld erhält er?`, roundTo(paid - bill), '€', `${euro(paid)} − ${euro(bill)} = ${euro(paid - bill)}.`, 3, 0.001),
    matchTask('Ordnen Sie die Zahlungsarten ihrem Merkmal zu.', ['girocard mit PIN', 'Kreditkarte', 'Mobile Payment (Smartphone)', 'Rechnungskauf'], ['Betrag wird zeitnah vom Girokonto abgebucht, Zahlung garantiert', 'Umsätze werden gesammelt und später abgerechnet', 'Karte digital im Wallet, Zahlung kontaktlos per Smartphone', 'Ware vorab, Zahlung später: Risiko des Zahlungsausfalls für den Händler'], [0, 1, 2, 3],
      'girocard: Debitkarte mit Zahlungsgarantie bei PIN; Kreditkarte: Sammelabrechnung; Mobile Payment: digitale Karte; Rechnungskauf: Ausfallrisiko.', 4),
    ch('Ein Kunde möchte mit einem 500-€-Schein einen Artikel für 4,50 € bezahlen. Was gilt?', ['Der Händler darf die Annahme ablehnen, wenn das vorher erkennbar war oder unverhältnismäßig ist', 'Der Händler muss jeden Schein annehmen', 'Der Kunde muss mit Karte zahlen', 'Der Händler muss die Ware verschenken'], 0, 'Euro-Banknoten sind gesetzliches Zahlungsmittel, der Händler darf aber unverhältnismäßig große Scheine ablehnen, wenn er z. B. per Aushang darauf hinweist (Vertragsfreiheit).', 4),
    linesTask(8, 'Nennen Sie vier Maßnahmen, um Falschgeld und Kassendifferenzen zu vermeiden.', 4, [2, 'Fühlen – Sehen – Kippen bei Banknoten, ggf. Prüfgerät'], [2, 'Gegebenen Schein erst nach dem Herausgeben des Wechselgeldes in die Kasse legen'], [2, 'Wechselgeld vorzählen'], [2, 'Kasse nie unbeaufsichtigt, regelmäßige Abschöpfung'])
  ]);
}

function gpPersonal(r, shop) {
  const hours = r.pick([38, 39, 40]), open = r.pick([60, 66, 72]), staffPerHour = r.pick([3, 4, 5]);
  const need = roundTo(open * staffPerHour / hours, 2), fte = Math.ceil(need);
  const wage = r.step(2400, 3400, 10), bonus = r.step(0, 200, 25), total = wage + bonus;
  const sv = roundTo(total * 0.2085, 2);
  return hs('Personaleinsatz planen', `Die ${shop} hat ${open} Stunden pro Woche geöffnet. Während der Öffnungszeit sollen durchgehend ${staffPerHour} Verkaufskräfte im Laden sein. Eine Vollzeitkraft arbeitet ${hours} Stunden pro Woche.`, [
    calcTask(6, 'Berechnen Sie den Personalbedarf in Vollzeitkräften (zwei Nachkommastellen) und die Anzahl Vollzeitstellen, die mindestens besetzt sein müssen.', [{ label: 'Personalbedarf', a: need, tol: 0.02 }, { label: 'Stellen (aufgerundet)', a: fte, tol: 0 }],
      `${open} h · ${staffPerHour} ÷ ${hours} h = ${de(need, 2)} → ${fte} Vollzeitstellen (ohne Urlaub/Krankheit).`),
    { ...choice('Wie viele Stunden darf ein Arbeitnehmer nach dem Arbeitszeitgesetz werktäglich höchstens arbeiten?', ['8 Stunden, verlängerbar auf 10 Stunden mit Ausgleich', '6 Stunden', '12 Stunden ohne Ausgleich', 'Es gibt keine Grenze'], 0, '§ 3 ArbZG: 8 Stunden werktäglich, bis 10 Stunden, wenn innerhalb von 6 Monaten im Schnitt 8 Stunden nicht überschritten werden.'), points: 3 },
    { ...choice('Welche Pause steht bei 7 Stunden Arbeitszeit mindestens zu?', ['30 Minuten', '15 Minuten', '45 Minuten', '60 Minuten'], 0, '§ 4 ArbZG: mehr als 6 bis 9 Stunden mindestens 30 Minuten, mehr als 9 Stunden 45 Minuten.'), points: 3 },
    tableTask(7, `Eine Verkäuferin erhält ${euro(wage)} Grundgehalt und ${euro(bonus)} Umsatzprämie. Berechnen Sie das Bruttoentgelt und den Arbeitgeberanteil zur Sozialversicherung (vereinfacht 20,85 %).`, ['Position', 'Betrag'], [['Bruttoentgelt', money(total)], ['Arbeitgeberanteil SV', money(sv)], ['Personalkosten gesamt', money(total + sv)]],
      `${euro(wage)} + ${euro(bonus)} = ${euro(total)}; · 20,85 % = ${euro(sv)}; Summe ${euro(total + sv)}.`),
    linesTask(6, 'Nennen Sie drei Inhalte, die in einem Arbeitsvertrag nach dem Nachweisgesetz schriftlich festgehalten werden müssen.', 3, [2, 'Beginn (und ggf. Dauer) des Arbeitsverhältnisses, Arbeitsort'], [2, 'Tätigkeit, Arbeitszeit und Urlaub'], [2, 'Zusammensetzung und Höhe des Entgelts, Kündigungsfristen'])
  ]);
}

function gpBuchung(r, shop) {
  const net = r.step(1200, 8000, 10), vat = roundTo(net * 0.19), sale = r.step(9000, 30000, 10), saleVat = roundTo(sale * 0.19);
  const accounts = ['Wareneingang', 'Vorsteuer', 'Verbindlichkeiten aus L. u. L.', 'Kasse', 'Umsatzerlöse für Waren', 'Umsatzsteuer', 'Bank'];
  return hs('Belege buchen und Zahllast ermitteln', `In der Buchhaltung der ${shop} liegen eine Eingangsrechnung über Waren (netto ${euro(net)} zzgl. 19 % USt) und der Kassenbericht der Woche (Barverkäufe netto ${euro(sale)} zzgl. 19 % USt) vor.`, [
    tableTask(8, 'Bilden Sie den Buchungssatz für die Eingangsrechnung.', ['Soll / Haben', 'Konto', 'Betrag'], [
      ['Soll', sel(accounts, 0), money(net)], ['Soll', sel(accounts, 1), money(vat)], ['an (Haben)', sel(accounts, 2), money(net + vat)]
    ], `Wareneingang ${euro(net)} und Vorsteuer ${euro(vat)} an Verbindlichkeiten ${euro(net + vat)}.`),
    tableTask(8, 'Bilden Sie den Buchungssatz für die Barverkäufe.', ['Soll / Haben', 'Konto', 'Betrag'], [
      ['Soll', sel(accounts, 3), money(sale + saleVat)], ['an (Haben)', sel(accounts, 4), money(sale)], ['an (Haben)', sel(accounts, 5), money(saleVat)]
    ], `Kasse ${euro(sale + saleVat)} an Umsatzerlöse ${euro(sale)} und Umsatzsteuer ${euro(saleVat)}.`),
    numberTask('Berechnen Sie die Zahllast aus beiden Vorgängen.', roundTo(saleVat - vat), '€', `Umsatzsteuer ${euro(saleVat)} − Vorsteuer ${euro(vat)} = ${euro(saleVat - vat)}.`, 4, 0.01),
    { ...choice('Bis wann muss die Umsatzsteuer-Voranmeldung in der Regel beim Finanzamt sein?', ['Am 10. Tag nach Ablauf des Voranmeldungszeitraums', 'Am Monatsende', 'Einmal jährlich am 31. Mai', 'Nur auf Anforderung'], 0, '§ 18 UStG: bis zum 10. Tag nach Ablauf des Voranmeldungszeitraums (Dauerfristverlängerung möglich).'), points: 5 }
  ]);
}

function gpWarengruppen(r, shop) {
  const groups = retailGoods[shop].map(name => {
    const sales = r.step(40000, 180000, 1000), einsatz = roundTo(sales * r.pick([0.5, 0.58, 0.65, 0.72, 0.8]), 0), direct = r.step(5000, 25000, 500);
    return { name, sales, einsatz, db: sales - einsatz - direct, direct };
  });
  const worst = groups.reduce((a, b, i, all) => all[a].db <= b.db ? a : i, 0);
  return hs('Warengruppen auswerten', `Die ${shop} vergleicht drei Warengruppen (Anlage 1). Dem Sortiment sind außerdem Fixkosten von ${euro(r.step(40000, 90000, 1000))} zuzurechnen, die nicht auf die Warengruppen verteilt werden.`, [
    tableTask(9, 'Berechnen Sie den Deckungsbeitrag je Warengruppe (Umsatz − Wareneinsatz − direkt zurechenbare Kosten).', ['Warengruppe', 'Deckungsbeitrag'], groups.map(g => [g.name, money(g.db)]),
      groups.map(g => `${g.name}: ${euro(g.sales)} − ${euro(g.einsatz)} − ${euro(g.direct)} = ${euro(g.db)}`).join('. ') + '.'),
    { ...choice('Welche Warengruppe trägt am wenigsten zur Deckung der Fixkosten bei?', groups.map(g => g.name), worst, `Den niedrigsten Deckungsbeitrag hat ${groups[worst].name}.`), points: 3, keepOrder: true },
    linesTask(7, 'Nennen Sie zwei Gründe, eine Warengruppe trotz niedrigem Deckungsbeitrag im Sortiment zu behalten, und eine Maßnahme zur Verbesserung.', 3,
      [2, 'Sortimentsverbund / Kundenerwartung: Kunden kaufen dort auch andere Artikel.'], [2, 'Image, Frequenzbringer oder Wettbewerbsgründe.'], [3, 'Maßnahme: Einkaufskonditionen verbessern, Sortiment straffen, Preise anpassen, Fläche verkleinern.']),
    multiChoice('Welche zwei Aussagen zum Deckungsbeitrag sind richtig?', ['Ein positiver Deckungsbeitrag trägt zur Deckung der Fixkosten bei', 'Der Deckungsbeitrag ist immer gleich dem Gewinn', 'Bei negativem Deckungsbeitrag deckt die Warengruppe nicht einmal ihre variablen bzw. direkten Kosten', 'Fixkosten werden vom Umsatz einer einzelnen Warengruppe abgezogen', 'Der Deckungsbeitrag steigt, wenn der Wareneinsatz steigt'], [0, 2],
      'DB = Umsatz − variable (direkte) Kosten. Er deckt zuerst die Fixkosten, der Rest ist Gewinn.', 6)
  ], [{ title: 'Warengruppen', body: sheet(['Warengruppe', 'Umsatz netto', 'Wareneinsatz', 'Direkte Kosten'], groups.map(g => [g.name, euro(g.sales), euro(g.einsatz), euro(g.direct)])) }]);
}

function gpBeschaffung(r, shop) {
  const good = r.pick(retailGoods[shop]), qty = r.step(20, 80, 5);
  const offers = ['A', 'B'].map(name => ({ name, price: r.step(30, 90, 0.5), rebate: r.pick([0, 5, 10]), skonto: r.pick([0, 2, 3]), freight: r.pick([0, 25, 49]) }));
  const calc = o => {
    const zep = roundTo(qty * o.price * (1 - o.rebate / 100)), bep = roundTo(zep * (1 - o.skonto / 100));
    return { zep, bep, bp: roundTo(bep + o.freight) };
  };
  const res = offers.map(calc), best = res[0].bp <= res[1].bp ? 0 : 1;
  return hs('Beschaffung und Kaufvertrag', `Die ${shop} bestellt ${qty} Stück „${good}“. Zwei Angebote liegen vor (Anlage 1).`, [
    tableTask(10, 'Führen Sie den quantitativen Angebotsvergleich durch (Bezugspreis der gesamten Menge).', ['Rechenschritt', 'Anbieter A', 'Anbieter B'], [
      ['Zieleinkaufspreis', ...res.map(x => money(x.zep))], ['Bareinkaufspreis', ...res.map(x => money(x.bep))], ['Bezugspreis', ...res.map(x => money(x.bp))]
    ], offers.map((o, i) => `${o.name}: ${qty} · ${euro(o.price)} − ${o.rebate} % = ${euro(res[i].zep)}; − ${o.skonto} % = ${euro(res[i].bep)}; + ${euro(o.freight)} = ${euro(res[i].bp)}`).join('. ') + '.'),
    { ...choice('Welches Angebot ist günstiger?', ['Anbieter A', 'Anbieter B'], best, `Bezugspreis A ${euro(res[0].bp)}, B ${euro(res[1].bp)}.`), points: 2, keepOrder: true },
    linesTask(6, 'Nennen Sie drei qualitative Kriterien für die Lieferantenauswahl.', 3, [2, 'Qualität, Zuverlässigkeit, Liefertreue'], [2, 'Lieferzeit und Flexibilität'], [2, 'Service, Umweltstandards, Nachhaltigkeit, Standort'])
    ,
    orderTask('Wie kommt ein Kaufvertrag zustande, wenn der Lieferer ein unverbindliches Angebot (freibleibend) geschickt hat? Bringen Sie die Schritte in die Reihenfolge.', ['Bestellung des Händlers (Antrag)', 'Anfrage des Händlers', 'Bestellungsannahme/Auftragsbestätigung des Lieferers', 'Freibleibendes Angebot des Lieferers'], [2, 1, 4, 3],
      'Anfrage → freibleibendes Angebot (keine Bindung) → Bestellung als Antrag → Auftragsbestätigung als Annahme.', 4),
    { ...choice('Wer trägt nach HGB beim Versendungskauf zwischen Kaufleuten die Gefahr ab Übergabe an das Transportunternehmen?', ['Der Käufer', 'Der Verkäufer', 'Das Transportunternehmen allein', 'Der Hersteller'], 0, '§ 447 BGB: Beim Versendungskauf geht die Gefahr mit Übergabe an die Transportperson auf den Käufer über (nicht beim Verbrauchsgüterkauf).'), points: 3 }
  ], [{ title: 'Angebote', body: sheet(['', 'Anbieter A', 'Anbieter B'], [['Preis je Stück', ...offers.map(o => euro(o.price))], ['Rabatt', ...offers.map(o => o.rebate + ' %')], ['Skonto', ...offers.map(o => o.skonto + ' %')], ['Fracht pauschal', ...offers.map(o => euro(o.freight))]]) }]);
}

const handelSource = 'https://www.gesetze-im-internet.de/verkehkflausbv/';
const handelWwkSet = {
  id: 'handel-wwk-satz', stage: 'Abschlussprüfung', minutes: 60, occupationId: 'handel',
  title: 'Warenwirtschaft und Kalkulation – Prüfungssatz',
  summary: 'Vier Aufgaben zu je 25 Punkten: Kalkulation, Lagerkennzahlen und Inventur, Wareneingang, Kennzahlen und Kasse. Bei jedem Durchgang neue Werte.',
  realistic: 'Wie im Prüfungsbereich „Warenwirtschaft und Kalkulation“: ein Unternehmen, Rechenaufgaben mit Einzelschritten und gebundene Fachfragen, 60 Minuten.',
  source: handelSource,
  build: r => { const shop = r.pick(retailShops); return [handelKalkulation(r, shop), handelLager(r, shop), handelWareneingang(r, shop), handelKennzahlen(r, shop)]; }
};
const handelVerkaufSet = {
  id: 'handel-verkauf-satz', stage: 'Abschlussprüfung', minutes: 90, occupationId: 'handel',
  title: 'Verkauf und Werbemaßnahmen – Prüfungssatz',
  summary: 'Vier Aufgaben zu je 25 Punkten: Verkaufsgespräch, Reklamation, Werbung, Zahlungsarten und Kasse.',
  realistic: 'Wie im Prüfungsbereich „Verkauf und Werbemaßnahmen“: praxisbezogene Fälle mit gebundenen und offenen Aufgaben, 90 Minuten.',
  source: handelSource,
  build: r => { const shop = r.pick(retailShops); return [verkaufGespraech(r, shop), verkaufReklamation(r, shop), verkaufWerbung(r, shop), verkaufKasse(r, shop)]; }
};
const handelGpSet = {
  id: 'handel-gp-satz', stage: 'Teil 2', minutes: 120, occupationId: 'handel',
  title: 'Geschäftsprozesse im Einzelhandel – Prüfungssatz',
  summary: 'Vier Aufgaben zu je 25 Punkten: Beschaffung, Personaleinsatz, Buchungen und Zahllast, Warengruppen-Controlling.',
  realistic: 'Wie im Prüfungsbereich „Geschäftsprozesse im Einzelhandel“: ein Unternehmen, mehrere Geschäftsprozesse, 120 Minuten.',
  source: handelSource,
  build: r => { const shop = r.pick(retailShops); return [gpBeschaffung(r, shop), gpPersonal(r, shop), gpBuchung(r, shop), gpWarengruppen(r, shop)]; }
};

// Industriekaufleute Teil 1 ------------------------------------------------------------------------
const industryFirms = ['Metallwerk Brenner GmbH', 'Holzform Schuster KG', 'Kunststofftechnik Vogt GmbH', 'Fahrradbau Lehmann AG', 'Möbelwerk Ostermann GmbH'];
const ikrAccounts = ['6000 Aufwendungen für Rohstoffe', '2600 Vorsteuer', '4400 Verbindlichkeiten a. L. u. L.', '2400 Forderungen a. L. u. L.', '5000 Umsatzerlöse für eigene Erzeugnisse', '4800 Umsatzsteuer', '2800 Bank', '6520 Abschreibungen auf Sachanlagen', '0700 Technische Anlagen und Maschinen'];

function indBeschaffung(r, firm) {
  const need = r.step(6000, 24000, 500), order = r.step(40, 120, 5), price = r.step(4, 25, 0.5), rate = r.pick([10, 12, 15, 20]);
  const opt = Math.round(Math.sqrt(200 * need * order / (price * rate)));
  const daily = Math.round(need / 250), lead = r.int(5, 12), safety = daily * r.int(3, 6);
  return hs('Material beschaffen', `Die ${firm} benötigt jährlich ${de(need)} Stück eines Kaufteils zum Einstandspreis von ${euro(price)}. Die bestellfixen Kosten betragen ${euro(order)} je Bestellung, der Lagerhaltungskostensatz ${rate} %. Es wird an 250 Tagen produziert. Die Wiederbeschaffungszeit beträgt ${lead} Tage, der Sicherheitsbestand ${safety} Stück.`, [
    numberTask('Berechnen Sie die optimale Bestellmenge nach der Andler-Formel (ganze Stück).', opt, 'Stück', `x_opt = √(200 · ${need} · ${de(order, 2)} ÷ (${de(price, 2)} · ${rate})) ≈ ${opt} Stück.`, 6, 1),
    calcTask(6, 'Berechnen Sie den Tagesverbrauch und den Meldebestand.', [{ label: 'Tagesverbrauch', a: daily, unit: 'Stück', tol: 0 }, { label: 'Meldebestand', a: daily * lead + safety, unit: 'Stück', tol: 0 }],
      `${need} ÷ 250 = ${daily} Stück; ${daily} · ${lead} + ${safety} = ${daily * lead + safety} Stück.`),
    matchTask('Ordnen Sie die Bereitstellungsverfahren zu.', ['Just-in-time', 'Vorratshaltung', 'Einzelbeschaffung im Bedarfsfall'], ['Anlieferung genau zum Verbrauchszeitpunkt, kaum Lager', 'Material wird auf Lager gelegt und bei Bedarf entnommen', 'Beschaffung erst bei Auftragseingang, etwa für Sonderanfertigungen'], [0, 1, 2],
      'JIT spart Lagerkosten, ist aber störanfällig; Vorratshaltung sichert die Produktion; Einzelbeschaffung bei Kundenaufträgen.', 4),
    multiChoice('Welche zwei Risiken bestehen bei Just-in-time-Belieferung?', ['Produktionsstillstand bei Lieferverzug', 'Hohe Kapitalbindung im Lager', 'Abhängigkeit von wenigen Lieferanten', 'Großer Platzbedarf im Lager', 'Veralten großer Lagerbestände'], [0, 2], 'JIT senkt Lagerbestände, macht aber abhängig von pünktlicher Lieferung und wenigen Partnern.', 4),
    { ...choice('Welche Aussage zur ABC-Analyse ist richtig?', ['A-Güter haben einen geringen Mengenanteil, aber einen hohen Wertanteil', 'A-Güter haben den höchsten Mengenanteil', 'C-Güter werden besonders aufwendig disponiert', 'Die ABC-Analyse ordnet Güter nach dem Gewicht'], 0, 'A-Güter: etwa 10–20 % der Menge, 70–80 % des Wertes. Sie werden genau geplant.'), points: 5 }
  ]);
}

function indProduktion(r, firm) {
  const fix = r.step(60000, 240000, 1000), varc = r.step(12, 60, 0.5), price = roundTo(varc * r.pick([1.4, 1.6, 1.8, 2]), 2), cap = r.step(8000, 20000, 500), made = Math.round(cap * r.pick([0.7, 0.75, 0.8, 0.85, 0.9]));
  const bep = Math.ceil(fix / (price - varc)), usage = roundTo(made / cap * 100), unit = roundTo(fix / made + varc);
  const profit = roundTo(made * (price - varc) - fix);
  return hs('Leistungserstellung und Kosten', `Die ${firm} fertigt ein Produkt in Serienfertigung. Die fixen Kosten betragen ${euro(fix)} im Jahr, die variablen Stückkosten ${euro(varc)}, der Verkaufspreis ${euro(price)} netto. Die Kapazität liegt bei ${de(cap)} Stück, gefertigt und verkauft werden ${de(made)} Stück.`, [
    tableTask(10, 'Berechnen Sie die Kennzahlen.', ['Kennzahl', 'Ergebnis'], [
      ['Kapazitätsauslastung', pct(usage)], ['Stückkosten bei aktueller Menge', money(unit)], ['Gewinnschwelle (Stück, aufgerundet)', { a: bep, tol: 0 }], ['Betriebsergebnis', money(profit)]
    ], `${made} ÷ ${cap} = ${de(usage, 2)} %. ${euro(fix)} ÷ ${made} + ${euro(varc)} = ${euro(unit)}. ${euro(fix)} ÷ (${euro(price)} − ${euro(varc)}) → ${bep} Stück. ${made} · ${euro(price - varc)} − ${euro(fix)} = ${euro(profit)}.`),
    { ...choice('Was geschieht mit den Stückkosten, wenn die Produktionsmenge steigt (bei gleichen Fixkosten)?', ['Sie sinken, weil sich die Fixkosten auf mehr Stück verteilen (Fixkostendegression)', 'Sie steigen proportional', 'Sie bleiben gleich', 'Sie werden negativ'], 0, 'Fixkostendegression: Fixkosten je Stück sinken mit steigender Menge.'), points: 4 },
    matchTask('Ordnen Sie die Fertigungsarten zu.', ['Einzelfertigung', 'Serienfertigung', 'Massenfertigung', 'Sortenfertigung'], ['Ein Produkt nach Kundenwunsch, etwa Sondermaschine', 'Begrenzte Stückzahl gleicher Produkte, dann Umrüstung', 'Unbegrenzte Menge eines einheitlichen Produkts', 'Varianten aus demselben Grundmaterial, etwa Bleche verschiedener Stärke'], [0, 1, 2, 3],
      'Fertigungsarten nach Menge: Einzel-, Serien-, Sorten- und Massenfertigung.', 4),
    linesTask(7, 'Nennen Sie zwei Maßnahmen zur Steigerung der Kapazitätsauslastung und erläutern Sie einen Vorteil einer höheren Auslastung.', 3,
      [2, 'Zusatzaufträge annehmen, etwa zu Preisen über den variablen Kosten.'], [2, 'Neue Märkte oder Produktvarianten, Lohnfertigung für andere.'], [3, 'Vorteil: sinkende Stückkosten durch Fixkostendegression.'])
  ]);
}

function indBuchung(r, firm) {
  const raw = r.step(4000, 20000, 10), sale = r.step(10000, 40000, 10), machine = r.step(60000, 180000, 1000), years = r.pick([8, 10, 12]);
  const afa = roundTo(machine / years), months = r.int(3, 10), firstYear = roundTo(afa * (12 - months + 1) / 12);
  return hs('Geschäftsfälle buchen', `In der Finanzbuchhaltung der ${firm} (Industriekontenrahmen) sind Belege zu buchen. Die Umsatzsteuer beträgt 19 %.`, [
    tableTask(7, `Einkauf von Rohstoffen auf Ziel, netto ${euro(raw)}.`, ['Soll / Haben', 'Konto', 'Betrag'], [
      ['Soll', sel(ikrAccounts, 0), money(raw)], ['Soll', sel(ikrAccounts, 1), money(raw * 0.19)], ['an (Haben)', sel(ikrAccounts, 2), money(raw * 1.19)]
    ], `6000 ${euro(raw)}, 2600 ${euro(raw * 0.19)} an 4400 ${euro(raw * 1.19)}.`),
    tableTask(7, `Verkauf eigener Erzeugnisse auf Ziel, netto ${euro(sale)}.`, ['Soll / Haben', 'Konto', 'Betrag'], [
      ['Soll', sel(ikrAccounts, 3), money(sale * 1.19)], ['an (Haben)', sel(ikrAccounts, 4), money(sale)], ['an (Haben)', sel(ikrAccounts, 5), money(sale * 0.19)]
    ], `2400 ${euro(sale * 1.19)} an 5000 ${euro(sale)} und 4800 ${euro(sale * 0.19)}.`),
    calcTask(7, `Eine Maschine wurde im ${['', 'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'][months]} für ${euro(machine)} netto angeschafft (Nutzungsdauer ${years} Jahre). Berechnen Sie die jährliche lineare AfA und die AfA im Anschaffungsjahr (monatsgenau).`,
      [{ label: 'Jährliche AfA', ...money(afa) }, { label: 'AfA im Anschaffungsjahr', a: firstYear, unit: '€', tol: 0.05 }], `${euro(machine)} ÷ ${years} = ${euro(afa)}; ${12 - months + 1} Monate: ${euro(afa)} · ${12 - months + 1} ÷ 12 = ${euro(firstYear)}.`),
    { ...choice('Wie lautet der Buchungssatz für die Abschreibung?', ['6520 Abschreibungen auf Sachanlagen an 0700 Technische Anlagen und Maschinen', '0700 an 6520', '6520 an 2800 Bank', '2800 an 0700'], 0, 'Direkte Abschreibung: Aufwandskonto 6520 im Soll, Anlagekonto 0700 im Haben.'), points: 4, keepOrder: true }
  ]);
}

function indLogistik(r, firm) {
  const parts = ['Teil 1', 'Teil 2', 'Teil 3', 'Teil 4', 'Teil 5', 'Teil 6'].map(name => ({ name, qty: r.step(100, 5000, 50), price: r.step(0.5, 120, 0.5) }));
  parts.forEach(p => { p.value = roundTo(p.qty * p.price); });
  const total = parts.reduce((s, p) => s + p.value, 0);
  const sorted = [...parts].sort((a, b) => b.value - a.value);
  let cum = 0;
  sorted.forEach(p => { p.share = roundTo(p.value / total * 100); cum += p.value; p.cum = roundTo(cum / total * 100); p.cls = p.cum - p.share < 70 ? 0 : p.cum - p.share < 90 ? 1 : 2; });
  return hs('Lager und Logistik', `Die ${firm} untersucht sechs Kaufteile (Anlage 1) mit einer ABC-Analyse. A-Güter: bis 70 % kumulierter Wertanteil, B-Güter: bis 90 %, Rest C. Ein Teil zählt zu der Klasse, in der sein kumulierter Anteil beginnt.`, [
    tableTask(12, 'Vervollständigen Sie die ABC-Analyse (nach Verbrauchswert absteigend sortiert).', ['Teil', 'Verbrauchswert', 'Wertanteil %', 'kumuliert %', 'Klasse'],
      sorted.map(p => [p.name, money(p.value), pct(p.share, 0.02), pct(p.cum, 0.05), sel(['A', 'B', 'C'], p.cls)]),
      `Gesamtwert ${euro(total)}. ` + sorted.map(p => `${p.name}: ${de(p.share, 2)} %, kumuliert ${de(p.cum, 2)} % (${'ABC'[p.cls]})`).join('; ') + '.'),
    matchTask('Ordnen Sie die Lagerplatzvergabe zu.', ['Feste Lagerplatzvergabe', 'Chaotische (freie) Lagerplatzvergabe'], ['Jeder Artikel hat immer denselben Platz', 'Freier Platz wird per Lagerverwaltungssystem zugewiesen, bessere Raumnutzung'], [0, 1], 'Festplatz: einfach, aber Platz bleibt reserviert. Freie Vergabe: bessere Auslastung, braucht EDV.', 3),
    orderTask('Bringen Sie die Schritte des Materialflusses in die richtige Reihenfolge.', ['Einlagerung', 'Wareneingangsprüfung', 'Bereitstellung für die Fertigung', 'Lagerung'], [2, 1, 4, 3], 'Wareneingang, Einlagerung, Lagerung, Bereitstellung.', 4),
    linesTask(6, 'Nennen Sie zwei Aufgaben des Lagers und eine Maßnahme zur Senkung der Lagerkosten.', 3, [2, 'Sicherung der Produktionsbereitschaft (Pufferfunktion)'], [2, 'Ausnutzen von Preisvorteilen/Mengenrabatten, Veredelung, Sortimentsbildung'], [2, 'Bestände senken (ABC-Analyse, JIT), Umschlag erhöhen'])
  ], [{ title: 'Kaufteile', body: sheet(['Teil', 'Jahresmenge', 'Preis je Stück'], parts.map(p => [p.name, de(p.qty), euro(p.price)])) }]);
}

const indSource = 'https://www.gesetze-im-internet.de/indkflausbv/';
const indT1Set = {
  id: 'indkfm-t1-satz', stage: 'Teil 1', minutes: 90, occupationId: 'indust24',
  title: 'Leistungserstellung, Logistik, Beschaffung und Buchhaltung – Prüfungssatz',
  summary: 'Vier Aufgaben zu je 25 Punkten: Materialbeschaffung, Produktion und Kosten, Buchungen und AfA, ABC-Analyse und Lager.',
  realistic: 'Wie in Teil 1 der Abschlussprüfung: ein Industrieunternehmen, Rechen- und Buchungsaufgaben, 90 Minuten.',
  source: indSource,
  build: r => { const firm = r.pick(industryFirms); return [indBeschaffung(r, firm), indProduktion(r, firm), indBuchung(r, firm), indLogistik(r, firm)]; }
};

// Groß- und Außenhandel Teil 1 -----------------------------------------------------------------------
function gahTransport(r, firm) {
  const pallets = r.int(6, 26), weight = r.step(300, 800, 10), rate = r.step(0.06, 0.14, 0.005), km = r.step(120, 600, 10);
  const total = pallets * weight, cost = roundTo(total / 100 * rate * km / 10);
  const L = 120, B = 80, l = r.pick([30, 40, 60]), b = r.pick([20, 40]), layers = r.int(3, 6);
  const perLayer = Math.floor(L / l) * Math.floor(B / b), perPallet = perLayer * layers;
  return hs('Transport und Incoterms', `Die ${firm} liefert ${pallets} Europaletten mit je ${weight} kg an einen Kunden in ${km} km Entfernung.`, [
    calcTask(6, `Ein Spediteur berechnet ${de(rate, 3)} € je 100 kg und je 10 km. Ermitteln Sie das Gesamtgewicht und die Frachtkosten.`, [{ label: 'Gesamtgewicht', a: total, unit: 'kg', tol: 0 }, { label: 'Frachtkosten', ...money(cost) }],
      `${pallets} · ${weight} kg = ${de(total)} kg; ${de(total)} ÷ 100 · ${de(rate, 3)} € · ${km} ÷ 10 = ${euro(cost)}.`),
    calcTask(6, `Kartons mit ${l} × ${b} cm Grundfläche werden auf eine Europalette (120 × 80 cm) gestellt, Kartons nicht drehen, ${layers} Lagen. Wie viele Kartons passen auf eine Lage und auf eine Palette?`,
      [{ label: 'je Lage', a: perLayer, unit: 'Kartons', tol: 0 }, { label: 'je Palette', a: perPallet, unit: 'Kartons', tol: 0 }], `(${L} ÷ ${l}) · (${B} ÷ ${b}) = ${perLayer}; · ${layers} = ${perPallet}.`),
    matchTask('Ordnen Sie die Incoterms® 2020 zu.', ['EXW', 'FCA', 'CIF', 'DDP'], ['Käufer holt die Ware beim Verkäufer ab und trägt alle Kosten und Risiken', 'Übergabe an den Frachtführer des Käufers am benannten Ort', 'Verkäufer zahlt Fracht und Versicherung bis zum Bestimmungshafen, Gefahr geht bei Verladung an Bord über', 'Verkäufer liefert verzollt an den Bestimmungsort'], [0, 1, 2, 3],
      'EXW ab Werk, FCA frei Frachtführer, CIF Kosten, Versicherung, Fracht (Seefracht), DDP geliefert verzollt.', 6),
    multiChoice('Welche zwei Dokumente begleiten typischerweise eine Lieferung per Lkw im Inland?', ['Lieferschein', 'Konnossement', 'Frachtbrief (CMR/Inlandsfrachtbrief)', 'Ursprungszeugnis', 'Akkreditiv'], [0, 2], 'Im Lkw-Verkehr: Lieferschein und Frachtbrief. Konnossement gehört zur Seefracht, Akkreditiv ist ein Zahlungsinstrument.', 4),
    ch('Was regelt ein Incoterm nicht?', ['Den Eigentumsübergang an der Ware', 'Den Gefahrübergang', 'Die Kostenverteilung', 'Die Pflichten zur Zollabfertigung'], 0, 'Incoterms regeln Kosten, Gefahr und Pflichten, aber nicht den Eigentumsübergang und nicht den Preis.', 3)
  ]);
}

const gahSource = 'https://www.gesetze-im-internet.de/guamkflausbv/';
const gahT1Set = {
  id: 'gah-t1-satz', stage: 'Teil 1', minutes: 90, occupationId: '87930',
  title: 'Organisieren des Warensortiments und von Dienstleistungen – Prüfungssatz',
  summary: 'Vier Aufgaben zu je 25 Punkten: Beschaffung und Kaufvertrag, Lager und Inventur, Transport und Incoterms, Wareneingang und Mängelrüge.',
  realistic: 'Wie in Teil 1 der Abschlussprüfung im Groß- und Außenhandel: ein Großhandelsunternehmen, Rechen- und Fachaufgaben, 90 Minuten.',
  source: gahSource,
  build: r => {
    const firm = r.pick(['Großhandel Behrens GmbH', 'Techno-Trade Köhler KG', 'Agrarhandel Nordheide eG', 'Sanitär-Großhandel Busch GmbH']);
    const asShop = r.pick(retailShops);
    const rename = c => ({ ...c, scenario: c.scenario.replace(asShop, firm) });
    return [rename(gpBeschaffung(r, asShop)), rename(handelLager(r, asShop)), gahTransport(r, firm), rename(handelWareneingang(r, asShop))];
  }
};

// Bankkaufleute Teil 1 ----------------------------------------------------------------------------
function bankKonto(r) {
  const age = r.pick([8, 12, 15, 17]), customer = r.pick(['Lena', 'Tom', 'Mia', 'Noah']);
  return hs('Konto eröffnen', `${customer} (${age} Jahre) möchte mit den Eltern ein Girokonto bei der Volksbank Mittelland eG eröffnen.`, [
    { ...choice(`Wie ist ${customer} geschäftsfähig?`, ['Geschäftsunfähig', 'Beschränkt geschäftsfähig', 'Voll geschäftsfähig'], age < 7 ? 0 : age < 18 ? 1 : 2, '§§ 104, 106 BGB: unter 7 geschäftsunfähig, 7 bis 17 beschränkt geschäftsfähig, ab 18 voll geschäftsfähig.'), points: 3, keepOrder: true },
    multiChoice('Welche zwei Voraussetzungen gelten für die Kontoeröffnung?', ['Zustimmung beider sorgeberechtigter Elternteile', 'Ein Mindesteinkommen', 'Identifizierung nach dem Geldwäschegesetz mit amtlichem Ausweis', 'Eine Bürgschaft der Großeltern', 'Ein Arbeitsvertrag'], [0, 2], 'Gesetzliche Vertreter (in der Regel beide Eltern) müssen zustimmen; nach §§ 11, 12 GwG ist eine Identifizierung Pflicht.', 4),
    { ...choice('Darf das Konto eines Minderjährigen überzogen werden?', ['Nein, eine Kreditaufnahme braucht die Genehmigung des Familiengerichts', 'Ja, bis 500 €', 'Ja, wenn der Minderjährige zustimmt', 'Ja, ohne Grenze'], 0, '§ 1854 BGB (früher § 1822 Nr. 8): Kreditaufnahme durch Minderjährige erfordert eine familiengerichtliche Genehmigung, daher keine Überziehung.'), points: 4 },
    matchTask('Ordnen Sie die Kontoarten zu.', ['Einzelkonto', 'Gemeinschaftskonto mit Einzelverfügung (Oder-Konto)', 'Gemeinschaftskonto mit gemeinsamer Verfügung (Und-Konto)', 'Pfändungsschutzkonto'], ['Ein Kontoinhaber', 'Jeder Inhaber darf allein verfügen', 'Nur alle Inhaber gemeinsam dürfen verfügen', 'Grundfreibetrag ist vor Pfändung geschützt'], [0, 1, 2, 3],
      'Einzel-, Oder-, Und-Konto und P-Konto (§ 850k ZPO).', 6),
    linesTask(8, 'Nennen Sie vier Leistungen eines Girokontos für den Zahlungsverkehr.', 4, [2, 'Überweisungen und Echtzeitüberweisungen'], [2, 'Lastschriften'], [2, 'Daueraufträge'], [2, 'Debitkarte, Online-Banking, Bargeldversorgung'])
  ]);
}

function bankZahlung(r) {
  const amount = r.step(40, 900, 0.01);
  const weeks = r.pick([3, 6, 10]);
  return hs('Zahlungsverkehr', `Ein Kunde der Volksbank Mittelland eG stellt fest, dass ein Fitnessstudio vor ${weeks} Wochen ${euro(amount)} per SEPA-Basislastschrift von seinem Konto eingezogen hat.`, [
    { ...choice('Kann der Kunde die autorisierte Lastschrift ohne Angabe von Gründen zurückgeben lassen?', ['Ja, innerhalb von 8 Wochen nach Belastung', 'Nein, nach 8 Wochen ist das bei einem erteilten Mandat nicht mehr möglich'], weeks <= 8 ? 0 : 1,
      `Bei autorisierten SEPA-Basislastschriften kann der Zahler innerhalb von 8 Wochen ohne Begründung Erstattung verlangen (§ 675x BGB). ${weeks <= 8 ? 'Hier ist die Frist noch offen.' : 'Ohne Mandat (unautorisiert) gelten 13 Monate.'}`), points: 4, keepOrder: true },
    matchTask('Ordnen Sie die Zahlungsverkehrsinstrumente zu.', ['SEPA-Überweisung', 'SEPA-Echtzeitüberweisung', 'SEPA-Basislastschrift', 'SEPA-Firmenlastschrift'], ['Gutschrift spätestens am nächsten Geschäftstag', 'Gutschrift innerhalb von Sekunden, rund um die Uhr', 'Zahlungsempfänger zieht ein, Rückgabe binnen 8 Wochen möglich', 'Nur zwischen Unternehmen, keine Erstattung nach Belastung'], [0, 1, 2, 3],
      'Überweisung D+1, Echtzeit 10 Sekunden, Basislastschrift mit Erstattungsrecht, Firmenlastschrift ohne Erstattungsrecht.', 6),
    tableTask(8, 'Prüfen Sie, welche Angaben für eine SEPA-Überweisung im Inland erforderlich sind.', ['Angabe', 'Erforderlich?'], [
      ['IBAN des Empfängers', sel(['ja', 'nein'], 0)], ['BIC des Empfängers', sel(['ja', 'nein'], 1)], ['Name des Empfängers', sel(['ja', 'nein'], 0)], ['Betrag', sel(['ja', 'nein'], 0)]
    ], 'IBAN, Name und Betrag sind Pflicht, der BIC ist im SEPA-Raum nicht mehr erforderlich. Der Verwendungszweck ist optional.'),
    linesTask(7, 'Nennen Sie drei Sicherheitsregeln für das Online-Banking, die Sie dem Kunden erklären.', 3, [2, 'Zugangsdaten und TAN nie weitergeben, Bank fragt nie per E-Mail danach'], [2, 'Adresse der Bank direkt eingeben, keine Links in E-Mails nutzen'], [3, 'Geräte aktuell halten, Freigaben in der App genau prüfen, Kontobewegungen regelmäßig kontrollieren'])
  ]);
}

function bankKredit(r) {
  const k = r.step(5000, 25000, 500), p = r.pick([4.9, 5.9, 6.5, 7.9, 8.5]), n = r.pick([24, 36, 48, 60]);
  const i = p / 100 / 12, rate = roundTo(k * i / (1 - (1 + i) ** -n)), interest = roundTo(rate * n - k);
  return hs('Anschaffung finanzieren', `Ein Kunde möchte ein Auto für ${euro(k)} mit einem Ratenkredit finanzieren. Die Bank bietet einen Sollzinssatz von ${de(p, 2)} % p. a. bei ${n} gleichbleibenden Monatsraten (Annuität) an.`, [
    calcTask(8, 'Berechnen Sie die Monatsrate und die Zinsen über die gesamte Laufzeit.', [{ label: 'Monatsrate', a: rate, unit: '€', tol: 0.02 }, { label: 'Zinsen gesamt', a: interest, unit: '€', tol: 1 }],
      `i = ${de(p, 2)} % ÷ 12; Rate = K · i ÷ (1 − (1 + i)^−${n}) ≈ ${euro(rate)}. Zinsen = ${n} · ${euro(rate)} − ${euro(k)} ≈ ${euro(interest)}.`),
    multiChoice('Welche zwei Unterlagen prüft die Bank für die Kreditwürdigkeit?', ['Gehaltsabrechnungen', 'Lieblingsautomarke', 'SCHUFA-Auskunft', 'Mitgliedschaft im Sportverein', 'Führerschein'], [0, 2], 'Persönliche und wirtschaftliche Kreditwürdigkeit: Einkommen, Ausgaben, Auskunfteien.', 4),
    { ...choice('Wie lange hat ein Verbraucher bei einem Verbraucherdarlehen ein Widerrufsrecht?', ['14 Tage nach Vertragsschluss und Erhalt der Pflichtangaben', '7 Tage', '1 Monat', 'Kein Widerrufsrecht'], 0, '§§ 495, 355 BGB: 14 Tage Widerrufsfrist.'), points: 4 },
    matchTask('Ordnen Sie die Kreditsicherheiten zu.', ['Sicherungsübereignung des Autos', 'Bürgschaft', 'Abtretung von Gehaltsansprüchen'], ['Bank wird Eigentümerin, Kunde bleibt Besitzer', 'Dritter haftet für die Schuld', 'Gehaltsforderung an den Arbeitgeber geht auf die Bank über'], [0, 1, 2],
      'Sicherungsübereignung (§ 930 BGB), Bürgschaft (§ 765 BGB), Zession (§ 398 BGB).', 5),
    linesTask(4, 'Erklären Sie dem Kunden den Unterschied zwischen Sollzinssatz und effektivem Jahreszins.', 2, [2, 'Sollzins: reiner Zins auf das Darlehen.'], [2, 'Effektiver Jahreszins enthält alle Kosten (z. B. Gebühren) und dient dem Vergleich.'])
  ]);
}

function bankDispo(r) {
  const limit = r.step(1000, 5000, 500), over = r.step(300, limit, 10), days = r.int(10, 60), p = r.pick([9.5, 10.75, 11.9, 12.5]);
  const zins = roundTo(over * p / 100 * days / 360);
  const exceed = r.step(100, 600, 10), pe = p + r.pick([2, 3, 5]), zins2 = roundTo(exceed * pe / 100 * days / 360);
  return hs('Dispositionskredit und Überziehung', `Eine Kundin hat einen Dispositionskredit von ${euro(limit)} (${de(p, 2)} % p. a.). Ihr Konto war ${days} Tage lang mit ${euro(over)} im Soll. Die Bank rechnet mit 30/360.`, [
    numberTask('Berechnen Sie die Zinsen für die Inanspruchnahme des Dispositionskredits.', zins, '€', `${euro(over)} · ${de(p, 2)} % · ${days} ÷ 360 = ${euro(zins)}.`, 6, 0.01),
    numberTask(`Im nächsten Monat überschreitet die Kundin ihr Limit um ${euro(exceed)} für ${days} Tage. Für die geduldete Überziehung gelten ${de(pe, 2)} % p. a. Berechnen Sie die Zinsen auf den Überziehungsbetrag.`, zins2, '€', `${euro(exceed)} · ${de(pe, 2)} % · ${days} ÷ 360 = ${euro(zins2)}.`, 6, 0.01),
    ch('Was muss die Bank tun, wenn ein Kunde den Dispo länger als sechs Monate ununterbrochen und im Durchschnitt zu mehr als 75 % nutzt?', ['Eine Beratung über kostengünstigere Alternativen anbieten', 'Das Konto sofort kündigen', 'Den Zinssatz verdoppeln', 'Nichts'], 0, '§ 504a BGB: Beratungsangebot zu Alternativen.', 4),
    multiChoice('Welche zwei Aussagen zur Einlagensicherung sind richtig?', ['Einlagen sind gesetzlich bis 100.000 € je Kunde und Bank geschützt', 'Aktien im Depot sind über die Einlagensicherung geschützt', 'Bei Volksbanken gilt zusätzlich die Institutssicherung', 'Es gibt keine gesetzliche Sicherung', 'Nur Firmenkunden sind geschützt'], [0, 2], 'EinSiG: 100.000 €; Genossenschaftsbanken und Sparkassen sichern zusätzlich die Institute selbst. Wertpapiere sind Sondervermögen und nicht Teil der Einlagensicherung.', 5),
    linesTask(4, 'Nennen Sie zwei Möglichkeiten, die Zinskosten der Kundin zu senken.', 2, [2, 'Umschuldung in einen günstigeren Ratenkredit'], [2, 'Ausgaben planen, Rücklagen bilden, Dispo zurückführen'])
  ]);
}

const bankSource = 'https://www.gesetze-im-internet.de/bankkflausbv/';
const bankT1Set = {
  id: 'bank-t1-satz', stage: 'Teil 1', minutes: 90, occupationId: '006989',
  title: 'Konten führen und Anschaffungen finanzieren – Prüfungssatz',
  summary: 'Vier Aufgaben zu je 25 Punkten: Kontoeröffnung, Zahlungsverkehr, Ratenkredit, Dispositionskredit und Einlagensicherung.',
  realistic: 'Wie in Teil 1 der Abschlussprüfung für Bankkaufleute: Kundenfälle mit gebundenen Aufgaben und Rechnungen, 90 Minuten.',
  source: bankSource,
  build: r => [bankKonto(r), bankZahlung(r), bankKredit(r), bankDispo(r)]
};

// Lagerlogistik -------------------------------------------------------------------------------------
function lagerKommission(r, firm) {
  const orders = r.int(120, 400), lines = r.step(2.5, 6, 0.1), hours = r.step(6, 7.5, 0.5), staff = r.int(4, 9);
  const totalLines = Math.round(orders * lines), perHour = roundTo(totalLines / (staff * hours), 2);
  const errors = r.int(2, 18), quote = roundTo(errors / totalLines * 100, 2);
  return hs('Kommissionieren', `Im Lager der ${firm} wurden an einem Tag ${orders} Aufträge mit durchschnittlich ${de(lines, 1)} Positionen von ${staff} Mitarbeitenden in je ${de(hours, 1)} Stunden kommissioniert. Es gab ${errors} Fehlpicks.`, [
    tableTask(9, 'Berechnen Sie die Kennzahlen.', ['Kennzahl', 'Ergebnis'], [['Positionen gesamt', { a: totalLines, tol: 1 }], ['Positionen je Mitarbeiterstunde', { a: perHour, tol: 0.05 }], ['Fehlerquote in %', pct(quote, 0.02)]],
      `${orders} · ${de(lines, 1)} ≈ ${totalLines}; ${totalLines} ÷ (${staff} · ${de(hours, 1)}) ≈ ${de(perHour, 2)}; ${errors} ÷ ${totalLines} · 100 ≈ ${de(quote, 2)} %.`),
    matchTask('Ordnen Sie die Kommissionierverfahren zu.', ['Mann-zur-Ware', 'Ware-zum-Mann', 'Pick-by-Voice', 'Pick-by-Light'], ['Kommissionierer geht zum Lagerplatz', 'Lagerplatz/Behälter wird zum Kommissionierplatz gebracht', 'Anweisungen per Sprache über Headset', 'Leuchtanzeige am Fach zeigt Platz und Menge'], [0, 1, 2, 3],
      'Statische und dynamische Bereitstellung, beleglose Verfahren per Sprache und Licht.', 6),
    { ...choice('Was versteht man unter auftragsorientierter, serieller Kommissionierung?', ['Ein Auftrag wird von einer Person vollständig nacheinander zusammengestellt', 'Mehrere Aufträge werden gleichzeitig gesammelt und danach aufgeteilt', 'Ein Auftrag wird parallel in mehreren Zonen bearbeitet', 'Die Ware wird ohne Auftrag bereitgestellt'], 0, 'Einstufig, auftragsweise und seriell: ein Kommissionierer, ein Auftrag, Position für Position.'), points: 4 },
    linesTask(6, 'Nennen Sie drei Maßnahmen, um Kommissionierfehler zu verringern.', 3, [2, 'Barcode- oder RFID-Scan beim Pick'], [2, 'Eindeutige Lagerplatzkennzeichnung, ähnliche Artikel trennen'], [2, 'Kontrollwiegen, Vier-Augen-Prinzip, Schulung'])
  ]);
}

function lagerGefahrgut(r, firm) {
  const weight = r.step(600, 1800, 50), mu = r.pick([0.2, 0.3, 0.4, 0.6]);
  const front = roundTo(weight * 9.81 * (0.8 - mu) / 1000, 2), side = roundTo(weight * 9.81 * Math.max(0, 0.5 - mu) / 1000, 2);
  return hs('Versand, Ladungssicherung und Gefahrgut', `Die ${firm} verlädt eine Palette mit ${weight} kg auf einen Lkw. Der Gleitreibbeiwert zwischen Palette und Ladefläche beträgt μ = ${de(mu, 1)}. Es soll niedergezurrt bzw. formschlüssig gesichert werden.`, [
    calcTask(8, 'Berechnen Sie die erforderliche Sicherungskraft nach vorne (0,8 g) und zur Seite (0,5 g) in kN (g = 9,81 m/s²). Formel: F = m · g · (c − μ).',
      [{ label: 'nach vorne', a: front, unit: 'kN', tol: 0.02 }, { label: 'zur Seite', a: side, unit: 'kN', tol: 0.02 }],
      `Vorne: ${weight} · 9,81 · (0,8 − ${de(mu, 1)}) ÷ 1000 ≈ ${de(front, 2)} kN. Seite: ${weight} · 9,81 · (0,5 − ${de(mu, 1)}) ÷ 1000 ≈ ${de(side, 2)} kN${side === 0 ? ' (Reibung reicht aus)' : ''}.`),
    matchTask('Ordnen Sie die Gefahrzettel ihrer Klasse zu.', ['Flamme auf rotem Grund', 'Totenkopf', 'Ätzwirkung auf Hand und Metall', 'Explodierende Bombe'], ['Klasse 3: Entzündbare flüssige Stoffe', 'Klasse 6.1: Giftige Stoffe', 'Klasse 8: Ätzende Stoffe', 'Klasse 1: Explosive Stoffe'], [0, 1, 2, 3],
      'ADR-Gefahrzettel nach Klassen.', 6),
    { ...choice('Wofür steht die UN-Nummer auf einem Gefahrgutversandstück?', ['Vierstellige Nummer, die den Stoff weltweit kennzeichnet', 'Nummer des Lagerplatzes', 'Kundennummer des Empfängers', 'Gewicht in Kilogramm'], 0, 'Die UN-Nummer kennzeichnet den Stoff, etwa UN 1203 für Benzin.'), points: 4 },
    multiChoice('Welche zwei Hilfsmittel dienen der formschlüssigen Ladungssicherung?', ['Lückenlose Beladung bis zur Stirnwand', 'Antirutschmatten', 'Sperrstangen bzw. Sperrbalken', 'Niederzurren mit Gurten', 'Folie um die Palette'], [0, 2], 'Formschluss: Ladung liegt an Stirnwand, Bordwand oder Sperrelementen an. Antirutschmatten und Niederzurren erhöhen die Reibung (kraftschlüssig).', 7)
  ]);
}

const lagerSource = 'https://www.gesetze-im-internet.de/lwlogausbv/';
const lagerSet = {
  id: 'lager-prozesse-satz', stage: 'Abschlussprüfung', minutes: 150, occupationId: '89787i6u',
  title: 'Prozesse der Lagerlogistik – Prüfungssatz',
  summary: 'Vier Aufgaben zu je 25 Punkten: Wareneingang, Lagerkennzahlen, Kommissionierung, Ladungssicherung und Gefahrgut.',
  realistic: 'Wie im Prüfungsbereich „Prozesse der Lagerlogistik“: Fälle aus einem Lager mit Rechnungen, Zuordnungen und offenen Fragen.',
  source: lagerSource,
  build: r => {
    const firm = r.pick(['Logistikzentrum Hansa GmbH', 'Distribution Süd GmbH', 'Ersatzteillager Reuter KG']);
    const shop = r.pick(retailShops);
    const rename = c => ({ ...c, scenario: c.scenario.replace(shop, firm) });
    return [rename(handelWareneingang(r, shop)), rename(handelLager(r, shop)), lagerKommission(r, firm), lagerGefahrgut(r, firm)];
  }
};
