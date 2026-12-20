// WiSo question pools: every task of the 100-point WiSo set gets at least one alternative version,
// calculation tasks draw new numbers. Each attempt therefore mixes the versions differently.
const c3 = (...args) => ({ ...choice(...args), points: 3 });
const wisoAlternatives = {
  ausbildung: [
    c3('Wann endet Leas Ausbildungsverhältnis, wenn sie die Abschlussprüfung vor Ablauf der Ausbildungszeit besteht?', ['Mit der Bekanntgabe des Ergebnisses durch den Prüfungsausschuss', 'Am regulären Ende der vereinbarten Ausbildungszeit', 'Mit der Aushändigung des Zeugnisses durch den Betrieb', 'Ein Jahr nach der Prüfung'], 0,
      '§ 21 Abs. 2 BBiG: Bestehen Auszubildende vor Ablauf der Ausbildungszeit die Abschlussprüfung, endet das Ausbildungsverhältnis mit der Bekanntgabe des Ergebnisses.'),
    multiChoice('Welche zwei Pflichten hat Lea als Auszubildende?', ['Am Berufsschulunterricht teilnehmen', 'Den Ausbildungsnachweis ordnungsgemäß führen', 'Überstunden ohne Ausgleich leisten', 'Eigene Werkzeuge mitbringen', 'Die Probezeit verlängern'], [0, 1],
      'Nach § 13 BBiG müssen Auszubildende u. a. am Berufsschulunterricht und an Prüfungen teilnehmen und den schriftlichen oder elektronischen Ausbildungsnachweis führen.', 4),
    c3('Wer kann das Ausbildungsverhältnis während der Probezeit kündigen?', ['Beide Seiten jederzeit ohne Einhalten einer Kündigungsfrist', 'Nur der Betrieb mit vier Wochen Frist', 'Nur die Auszubildende mit Angabe eines Grundes', 'Niemand, erst nach der Probezeit'], 0,
      '§ 22 Abs. 1 BBiG: Während der Probezeit kann das Berufsausbildungsverhältnis jederzeit ohne Einhalten einer Kündigungsfrist gekündigt werden.'),
    orderTask('Bringe die Schritte bis zum Ausbildungsbeginn in die richtige Reihenfolge.', ['Unterzeichnung des Ausbildungsvertrags', 'Bewerbung', 'Erster Ausbildungstag', 'Vorstellungsgespräch', 'Zusage des Betriebs'], [4, 1, 5, 2, 3],
      'Bewerbung, Vorstellungsgespräch, Zusage, Vertrag unterschreiben, erster Ausbildungstag.', 4),
    r => {
      const age = r.int(15, 18);
      const days = { 15: 30, 16: 27, 17: 25, 18: 24 }[age];
      return numberTask(`Ein Auszubildender ist zu Beginn des Kalenderjahres ${age} Jahre alt. Wie viele Werktage Urlaub stehen ihm gesetzlich mindestens zu?`, days, 'Werktage',
        age < 18 ? `§ 19 JArbSchG: noch nicht 16 Jahre 30, noch nicht 17 Jahre 27, noch nicht 18 Jahre 25 Werktage. Bei ${age} Jahren also ${days}.` : 'Volljährige erhalten nach § 3 BUrlG mindestens 24 Werktage (Montag bis Samstag).', 3);
    }
  ],
  arbeitsrecht: [
    c3('Für wie viele Jahre wird der Betriebsrat regelmäßig gewählt?', ['Ein Jahr', 'Zwei Jahre', 'Vier Jahre', 'Sechs Jahre'], 2, '§ 21 BetrVG: Die regelmäßige Amtszeit des Betriebsrats beträgt vier Jahre.'),
    c3('Für wie lange wird die Jugend- und Auszubildendenvertretung gewählt?', ['Ein Jahr', 'Zwei Jahre', 'Vier Jahre', 'Für die Dauer der Ausbildung'], 1, '§ 64 BetrVG: Die regelmäßige Amtszeit der JAV beträgt zwei Jahre.'),
    null,
    c3('Was regelt ein Manteltarifvertrag?', ['Allgemeine Arbeitsbedingungen wie Arbeitszeit, Urlaub und Kündigungsfristen', 'Nur die Höhe der Löhne und Gehälter', 'Die Wahl des Betriebsrats', 'Die Lohnsteuerklassen'], 0,
      'Der Manteltarifvertrag regelt die allgemeinen Arbeitsbedingungen über längere Zeit. Löhne stehen im Lohn- und Gehaltstarifvertrag.'),
    c3('Was versteht man unter Aussperrung?', ['Der Arbeitgeber schließt Beschäftigte im Arbeitskampf von der Arbeit aus und zahlt keinen Lohn', 'Eine fristlose Kündigung wegen Diebstahls', 'Ein Streik der Auszubildenden', 'Ein Hausverbot für Gewerkschaftsmitglieder'], 0,
      'Die Aussperrung ist das Arbeitskampfmittel der Arbeitgeberseite. Für die Dauer der Aussperrung entfällt der Lohnanspruch.'),
    multiChoice('Welche zwei Angaben muss der Arbeitgeber nach dem Nachweisgesetz schriftlich festhalten?', ['Zusammensetzung und Höhe des Arbeitsentgelts', 'Hobbys der Mitarbeiterin', 'Die vereinbarte Arbeitszeit', 'Die Religionszugehörigkeit', 'Die Lieblingsabteilung'], [0, 2],
      '§ 2 NachwG verlangt u. a. Arbeitsentgelt, Arbeitszeit, Urlaub, Kündigungsfristen und Beginn des Arbeitsverhältnisses.', 4),
    r => {
      const [years, months] = r.pick([[3, 1], [6, 2], [9, 3], [11, 4], [13, 5], [17, 6], [22, 7]]);
      return numberTask(`Eine Mitarbeiterin ist seit ${years} Jahren im Betrieb. Wie viele Monate beträgt die gesetzliche Kündigungsfrist für den Arbeitgeber (zum Ende eines Kalendermonats)?`, months, 'Monate',
        `§ 622 Abs. 2 BGB: ab 2 Jahren 1 Monat, 5 Jahren 2, 8 Jahren 3, 10 Jahren 4, 12 Jahren 5, 15 Jahren 6, 20 Jahren 7 Monate. Bei ${years} Jahren also ${months}.`, 3);
    }
  ],
  sozial: [
    null,
    c3('Wie heißt die Einkommensgrenze, bis zu der Beiträge zur Sozialversicherung höchstens berechnet werden?', ['Beitragsbemessungsgrenze', 'Versicherungspflichtgrenze', 'Geringfügigkeitsgrenze', 'Pfändungsfreigrenze'], 0,
      'Oberhalb der Beitragsbemessungsgrenze steigen die Beiträge nicht weiter. Die Versicherungspflichtgrenze entscheidet über den Wechsel in die private Krankenversicherung.'),
    r => {
      const gross = r.step(900, 1450, 10), rate = r.step(19.5, 21.5, 0.1);
      const net = roundTo(gross * (1 - rate / 100), 2);
      return numberTask(`Die Ausbildungsvergütung beträgt ${euro(gross)} brutto. Angenommen, der Arbeitnehmeranteil zur Sozialversicherung beträgt insgesamt ${de(rate, 1)} % und Lohnsteuer fällt nicht an. Wie hoch ist der Nettobetrag in Euro?`, net, '€',
        `${euro(gross)} · (1 − ${de(rate / 100, 3)}) = ${euro(net)}.`, 4, 0.01);
    },
    c3('Lea ist drei Tage krank. Wann muss sie spätestens eine ärztliche Feststellung der Arbeitsunfähigkeit haben, wenn nichts anderes vereinbart ist?', ['Schon am ersten Krankheitstag', 'Wenn die Krankheit länger als drei Kalendertage dauert, am darauffolgenden Arbeitstag', 'Erst nach zwei Wochen', 'Nie, eine Krankmeldung per Telefon genügt immer'], 1,
      '§ 5 EntgFG: Dauert die Arbeitsunfähigkeit länger als drei Kalendertage, muss sie am darauffolgenden Arbeitstag ärztlich festgestellt sein. Der Arbeitgeber kann sie früher verlangen.'),
    c3('Wie lange zahlt der Arbeitgeber bei unverschuldeter Krankheit das Entgelt weiter?', ['Bis zu sechs Wochen', 'Bis zu drei Tage', 'Bis zu einem Jahr', 'Gar nicht, sofort zahlt die Krankenkasse'], 0,
      '§ 3 EntgFG: Entgeltfortzahlung bis zu sechs Wochen, danach zahlt die Krankenkasse Krankengeld.'),
    c3('Welche Steuerklasse hat eine alleinerziehende Arbeitnehmerin mit Kind?', ['I', 'II', 'III', 'V'], 1, 'Alleinerziehende erhalten die Steuerklasse II mit dem Entlastungsbetrag.')
  ],
  unternehmen: [
    null,
    numberTask('Wie hoch ist das gesetzliche Mindestgrundkapital einer Aktiengesellschaft in Euro?', 50000, '€', '§ 7 AktG: Der Mindestnennbetrag des Grundkapitals beträgt 50.000 €.', 3),
    c3('Wie wird die Prokura wirksam erteilt?', ['Ausdrücklich durch den Inhaber, sie wird ins Handelsregister eingetragen', 'Stillschweigend durch Duldung', 'Durch Beschluss des Betriebsrats', 'Automatisch mit dem Arbeitsvertrag'], 0,
      '§ 48 HGB: Die Prokura wird nur vom Inhaber und nur ausdrücklich erteilt. Sie ist zur Eintragung ins Handelsregister anzumelden (§ 53 HGB).'),
    null,
    c3('Ein Lieferant liefert trotz fest vereinbartem Liefertermin nicht. Welche Kaufvertragsstörung liegt vor?', ['Lieferungsverzug', 'Mangelhafte Lieferung', 'Annahmeverzug', 'Zahlungsverzug'], 0,
      'Liefert der Verkäufer schuldhaft nicht rechtzeitig, liegt Lieferungsverzug (Nicht-rechtzeitig-Lieferung) vor.')
  ],
  wirtschaft: [
    c3('Welche Aufgabe hat das Bundeskartellamt?', ['Es schützt den Wettbewerb, etwa gegen Preisabsprachen und marktbeherrschende Stellungen', 'Es legt die Leitzinsen fest', 'Es zieht die Steuern ein', 'Es genehmigt Tarifverträge'], 0,
      'Das Bundeskartellamt setzt das Gesetz gegen Wettbewerbsbeschränkungen (GWB) durch.'),
    r => {
      const db = r.pick([10, 15, 20, 25, 40]), units = r.step(200, 1500, 50), variable = r.step(10, 60, 5);
      return numberTask(`Ein Produkt verursacht ${euro(db * units)} Fixkosten je Monat. Der Verkaufspreis beträgt ${euro(variable + db)} je Stück, die variablen Kosten ${euro(variable)} je Stück. Ab wie vielen Stück im Monat ist die Gewinnschwelle erreicht?`, units, 'Stück',
        `Deckungsbeitrag je Stück ${euro(variable + db)} − ${euro(variable)} = ${euro(db)}. ${euro(db * units)} ÷ ${euro(db)} = ${de(units)} Stück.`, 3);
    },
    c3('Welche Institution ist für die Geldpolitik im Euroraum zuständig?', ['Die Europäische Zentralbank', 'Die Bundesregierung', 'Das Statistische Bundesamt', 'Die Industrie- und Handelskammer'], 0,
      'Die EZB ist für die Geldpolitik zuständig, vorrangig mit dem Ziel der Preisstabilität.'),
    multiChoice('Welche zwei Maßnahmen dienen der ökologischen Nachhaltigkeit im Betrieb?', ['Ökostrom beziehen', 'Mehr auf Papier drucken', 'Geräte länger nutzen und reparieren', 'Alle Geräte nachts eingeschaltet lassen', 'Einwegbecher in der Kantine'], [0, 2],
      'Ökostrom und längere Nutzungsdauer senken Emissionen und Ressourcenverbrauch.', 4),
    null,
    r => {
      const market = r.int(8, 40), share = r.pick([5, 8, 10, 12, 15, 20, 25]);
      return numberTask(`Ein Betrieb macht ${de(market * share / 100)} Mio. € Umsatz in einem Markt mit ${market} Mio. € Gesamtumsatz. Wie hoch ist sein Marktanteil in Prozent?`, share, '%',
        `${de(market * share / 100)} Mio. € ÷ ${market} Mio. € · 100 = ${share} %.`, 3);
    },
    c3('Innerhalb welcher Frist muss ein Unternehmen eine Auskunftsanfrage nach Art. 15 DSGVO grundsätzlich beantworten?', ['Innerhalb eines Monats', 'Innerhalb eines Jahres', 'Innerhalb von 24 Stunden', 'Gar nicht, eine Antwort ist freiwillig'], 0,
      'Art. 12 Abs. 3 DSGVO: unverzüglich, spätestens innerhalb eines Monats. In Ausnahmefällen ist eine Verlängerung um zwei Monate möglich.')
  ]
};

function wisoBuild() {
  return Object.entries(wisoTasks).map(([key, item]) => ({
    ...item,
    tasks: item.tasks.map((task, index) => wisoAlternatives[key]?.[index] ? pool(task, wisoAlternatives[key][index]) : task)
  }));
}
for (const set of [wisoIhkSet, wisoCareerSet, officeExams.find(exam => exam.id === 'buero-wiso-satz')]) {
  if (set) set.build = wisoBuild;
}
