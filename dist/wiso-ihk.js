// Wirtschafts- und Sozialkunde in the format of the written IHK exam: 30 gebundene Aufgaben, 60 minutes, 100 points.
// Own tasks. Legal references reflect BBiG, JArbSchG, BetrVG, BGB, HGB, GmbHG and DSGVO as of 2026.
const wisoTasks = {
  ausbildung: examCase('Ausbildungsverhältnis', 'Lea (16) beginnt am 1. August ihre dreijährige Ausbildung in einem mittelständischen Unternehmen mit 140 Beschäftigten. Im Betrieb gibt es einen Betriebsrat und einen Tarifvertrag.', [
    choice('Welche Probezeit ist im Berufsausbildungsvertrag zulässig?', ['Höchstens zwei Wochen', 'Mindestens einen Monat, höchstens vier Monate', 'Genau sechs Monate', 'Mindestens sechs Monate, höchstens ein Jahr'], 1,
      'Nach § 20 BBiG beträgt die Probezeit mindestens einen Monat und höchstens vier Monate.'),
    multiChoice('Welche zwei Pflichten hat der Ausbildungsbetrieb gegenüber Lea?', ['Die Übernahme nach der Ausbildung garantieren', 'Ausbildungsmittel, die für die Ausbildung und Prüfung nötig sind, kostenlos zur Verfügung stellen', 'Lea für den Besuch der Berufsschule freistellen', 'Für Lea ein Urlaubsgeld zahlen', 'Lea nur Aufgaben ihrer Wahl übertragen'], [1, 2],
      'Nach § 14 und § 15 BBiG stellt der Betrieb Ausbildungsmittel kostenlos und stellt für die Berufsschule frei. Übernahme und Urlaubsgeld sind keine gesetzlichen Pflichten.', 4),
    choice('Lea möchte nach der Probezeit in einen ganz anderen Beruf wechseln. Wie kann sie kündigen?', ['Mündlich und fristlos', 'Schriftlich mit einer Frist von vier Wochen und Angabe des Grundes', 'Gar nicht, die Ausbildung muss beendet werden', 'Nur mit Zustimmung der IHK'], 1,
      'Nach § 22 BBiG können Auszubildende mit vier Wochen Frist kündigen, wenn sie die Ausbildung aufgeben oder sich für einen anderen Beruf ausbilden lassen wollen. Die Kündigung muss schriftlich mit Grund erfolgen.'),
    orderTask('Bringe die Stationen von Leas Ausbildung in die richtige zeitliche Reihenfolge.', ['Zulassung zu Teil 2 der Abschlussprüfung', 'Abschluss des Berufsausbildungsvertrags', 'Teil 1 der Abschlussprüfung', 'Ende der Probezeit', 'Bekanntgabe des Bestehens von Teil 2, damit endet das Ausbildungsverhältnis'], [4, 1, 3, 2, 5],
      'Vertrag, Probezeit (höchstens vier Monate), Teil 1 etwa nach der Hälfte der Ausbildung, Zulassung zu Teil 2, Ende mit Bekanntgabe des Ergebnisses (§ 21 BBiG).', 4),
    numberTask('Lea ist zu Beginn des Kalenderjahres 16 Jahre alt. Wie viele Werktage Urlaub stehen ihr nach dem Jugendarbeitsschutzgesetz mindestens zu?', 27, 'Werktage',
      'Nach § 19 JArbSchG erhalten Jugendliche, die zu Beginn des Kalenderjahres noch nicht 17 Jahre alt sind, mindestens 27 Werktage Urlaub.', 3)
  ]),
  arbeitsrecht: examCase('Arbeitsrecht und Mitbestimmung', 'Die Geschäftsleitung plant mehrere Änderungen. Der Betriebsrat und die Jugend- und Auszubildendenvertretung (JAV) wollen wissen, welche Rechte sie haben.', [
    choice('Ab welcher Betriebsgröße können Beschäftigte einen Betriebsrat wählen?', ['Ab 5 ständigen wahlberechtigten Arbeitnehmern, von denen 3 wählbar sind', 'Ab 20 Arbeitnehmern', 'Ab 50 Arbeitnehmern', 'Nur in Aktiengesellschaften'], 0,
      'Nach § 1 BetrVG werden Betriebsräte in Betrieben mit in der Regel mindestens fünf ständigen wahlberechtigten Arbeitnehmern gewählt, von denen drei wählbar sind.'),
    choice('Wer kann in die JAV gewählt werden?', ['Nur Auszubildende im ersten Ausbildungsjahr', 'Alle Beschäftigten, die das 25. Lebensjahr noch nicht vollendet haben', 'Nur Mitglieder des Betriebsrats', 'Nur volljährige Auszubildende'], 1,
      'Nach § 61 BetrVG sind alle Arbeitnehmer wählbar, die das 25. Lebensjahr noch nicht vollendet haben.'),
    matchTask('Ordne die Vorhaben dem Beteiligungsrecht des Betriebsrats zu.', ['Beginn und Ende der täglichen Arbeitszeit werden neu festgelegt', 'Einem Mitarbeiter soll ordentlich gekündigt werden', 'Ein neues Bürogebäude wird geplant', 'Eine Software soll die Leistung der Beschäftigten auswerten'], ['Mitbestimmungsrecht', 'Anhörungs- und Widerspruchsrecht', 'Unterrichtungs- und Beratungsrecht'], [0, 1, 2, 0],
      'Arbeitszeit und technische Überwachung: § 87 BetrVG (Mitbestimmung). Kündigung: § 102 BetrVG (Anhörung, Widerspruch). Bauvorhaben: § 90 BetrVG (Unterrichtung und Beratung).', 4),
    choice('Der Tarifvertrag sieht 30 Urlaubstage vor. Was gilt für einen Arbeitsvertrag mit 28 Tagen bei einem tarifgebundenen Mitarbeiter?', ['Es gelten 28 Tage, weil der Arbeitsvertrag später unterschrieben wurde', 'Es gelten 30 Tage, weil vom Tarifvertrag nur zugunsten der Beschäftigten abgewichen werden darf', 'Es gilt der Durchschnitt von 29 Tagen', 'Es gilt nur der gesetzliche Mindesturlaub'], 1,
      'Günstigkeitsprinzip (§ 4 Abs. 3 TVG): Abweichungen vom Tarifvertrag sind nur zugunsten der Beschäftigten zulässig.'),
    choice('Wann ist ein Streik in Deutschland in der Regel rechtmäßig?', ['Wenn der Betriebsrat ihn beschließt', 'Wenn eine Gewerkschaft ihn nach Ablauf der Friedenspflicht für tariflich regelbare Ziele führt', 'Wenn mehr als die Hälfte der Belegschaft unzufrieden ist', 'Jederzeit während eines laufenden Tarifvertrags'], 1,
      'Streiks müssen von einer Gewerkschaft getragen werden, ein tariflich regelbares Ziel verfolgen und dürfen erst nach Ende der Friedenspflicht beginnen. Der Betriebsrat darf nicht zum Streik aufrufen.'),
    multiChoice('Welche zwei Personengruppen genießen einen besonderen Kündigungsschutz?', ['Mitglieder des Betriebsrats', 'Beschäftigte in Teilzeit', 'Schwangere Arbeitnehmerinnen', 'Beschäftigte in der Probezeit', 'Beschäftigte mit befristetem Vertrag'], [0, 2],
      'Betriebsratsmitglieder sind nach § 15 KSchG, Schwangere nach § 17 MuSchG besonders geschützt.', 4),
    numberTask('Ein Mitarbeiter ist seit sechs Jahren im Betrieb. Wie viele Monate beträgt die gesetzliche Kündigungsfrist für den Arbeitgeber (zum Ende eines Kalendermonats)?', 2, 'Monate',
      'Nach § 622 Abs. 2 BGB beträgt die Frist bei fünf Jahren Betriebszugehörigkeit zwei Monate, erst ab acht Jahren drei Monate.', 3)
  ]),
  sozial: examCase('Sozialversicherung und Entgelt', 'Lea erhält ihre erste Entgeltabrechnung und hat Fragen zu den Abzügen und zur Absicherung.', [
    matchTask('Ordne jedem Zweig der Sozialversicherung seinen Träger zu.', ['Krankenversicherung', 'Unfallversicherung', 'Rentenversicherung', 'Arbeitslosenversicherung'], ['Berufsgenossenschaft', 'Bundesagentur für Arbeit', 'Deutsche Rentenversicherung', 'Krankenkasse'], [3, 0, 2, 1],
      'Träger sind die Krankenkassen, die Berufsgenossenschaften (bzw. Unfallkassen), die Deutsche Rentenversicherung und die Bundesagentur für Arbeit.', 4),
    choice('Wer zahlt die Beiträge zur gesetzlichen Unfallversicherung?', ['Arbeitnehmer allein', 'Arbeitgeber und Arbeitnehmer je zur Hälfte', 'Der Arbeitgeber allein', 'Der Staat aus Steuermitteln'], 2,
      'Die Beiträge zur Berufsgenossenschaft trägt der Arbeitgeber allein.'),
    numberTask('Leas Ausbildungsvergütung beträgt 1.200,00 € brutto. Angenommen, der Arbeitnehmeranteil zur Sozialversicherung beträgt insgesamt 21,0 % und Lohnsteuer fällt nicht an. Wie hoch ist ihr Nettobetrag in Euro?', 948, '€',
      '1.200,00 € × (1 − 0,21) = 948,00 €.', 4),
    choice('Lea stürzt auf dem direkten Weg zur Berufsschule. Welche Versicherung ist zuständig?', ['Ihre private Haftpflichtversicherung', 'Die gesetzliche Unfallversicherung', 'Die Arbeitslosenversicherung', 'Die Pflegeversicherung'], 1,
      'Der direkte Weg zur Berufsschule ist als Wegeunfall über die gesetzliche Unfallversicherung abgesichert.'),
    choice('Wie wird die gesetzliche Rente überwiegend finanziert?', ['Kapitaldeckung: Jeder spart für die eigene Rente', 'Umlageverfahren: Die heutigen Beiträge zahlen die heutigen Renten', 'Ausschließlich aus Steuern', 'Aus den Beiträgen der Berufsgenossenschaften'], 1,
      'Die Rentenversicherung arbeitet im Umlageverfahren (Generationenvertrag), ergänzt durch einen Bundeszuschuss.'),
    choice('Welche Steuerklasse hat eine ledige Arbeitnehmerin ohne Kinder?', ['I', 'II', 'III', 'V'], 0,
      'Ledige ohne Kinder sind in Steuerklasse I. Klasse II gilt für Alleinerziehende.')
  ]),
  unternehmen: examCase('Unternehmen und Verträge', 'Der Ausbildungsbetrieb arbeitet mit vielen Partnern in unterschiedlichen Rechtsformen zusammen und schließt täglich Kaufverträge.', [
    matchTask('Ordne zu, wie die genannten Personen oder Gesellschaften haften.', ['Inhaber eines eingetragenen Kaufmanns (e. K.)', 'GmbH gegenüber ihren Gläubigern', 'Kommanditist einer KG', 'Gesellschafter einer OHG'], ['Nur mit dem Gesellschaftsvermögen', 'Bis zur Höhe der eigenen Einlage', 'Unbeschränkt, auch mit dem Privatvermögen'], [2, 0, 1, 2],
      'Einzelunternehmer und OHG-Gesellschafter haften unbeschränkt. Die GmbH haftet mit ihrem Gesellschaftsvermögen. Kommanditisten haften bis zur Höhe ihrer Einlage.', 4),
    numberTask('Wie hoch ist das gesetzliche Mindeststammkapital einer GmbH in Euro?', 25000, '€',
      '§ 5 GmbHG schreibt mindestens 25.000 € Stammkapital vor.', 3),
    choice('Welches Geschäft darf eine Prokuristin ohne besondere Befugnis nicht abschließen?', ['Einen Arbeitsvertrag', 'Einen Kredit aufnehmen', 'Ein Betriebsgrundstück verkaufen', 'Waren einkaufen'], 2,
      'Für Veräußerung und Belastung von Grundstücken braucht die Prokura nach § 49 Abs. 2 HGB eine besondere Befugnis.'),
    orderTask('Bringe die Schritte eines Beschaffungsvorgangs in die übliche Reihenfolge.', ['Bestellung', 'Lieferung mit Wareneingangsprüfung', 'Anfrage', 'Auftragsbestätigung', 'Angebot'], [3, 5, 1, 4, 2],
      'Anfrage, Angebot, Bestellung, Auftragsbestätigung, Lieferung. Ein Kaufvertrag entsteht durch zwei übereinstimmende Willenserklärungen.', 4),
    choice('Wodurch kommt ein Kaufvertrag zustande?', ['Durch eine Anfrage', 'Durch zwei übereinstimmende Willenserklärungen', 'Erst durch die Bezahlung', 'Erst durch die Eintragung ins Handelsregister'], 1,
      'Antrag und Annahme (§§ 145 ff. BGB) begründen den Vertrag. Zahlung und Lieferung erfüllen ihn.')
  ]),
  wirtschaft: examCase('Wirtschaft, Markt und Nachhaltigkeit', 'Der Betrieb plant ein neues Produkt und prüft dabei Kosten, Markt und Nachhaltigkeitsziele.', [
    choice('Welches Merkmal gehört zur sozialen Marktwirtschaft?', ['Der Staat legt alle Preise fest', 'Freier Wettbewerb, der vom Staat geschützt und sozial abgesichert wird', 'Es gibt kein Privateigentum an Unternehmen', 'Gewerkschaften sind verboten'], 1,
      'Die soziale Marktwirtschaft verbindet Markt und Wettbewerb (geschützt etwa durch das Bundeskartellamt) mit sozialem Ausgleich.'),
    numberTask('Das Produkt verursacht 12.000 € Fixkosten je Monat. Der Verkaufspreis beträgt 50 € je Stück, die variablen Kosten 30 € je Stück. Ab wie vielen Stück im Monat ist die Gewinnschwelle erreicht?', 600, 'Stück',
      'Deckungsbeitrag je Stück 50 € − 30 € = 20 €. 12.000 € ÷ 20 € = 600 Stück.', 3),
    choice('Was bedeutet eine Inflationsrate von 4 % für Beschäftigte mit unverändertem Gehalt?', ['Ihre Kaufkraft steigt', 'Ihre Kaufkraft sinkt', 'Ihr Nettogehalt steigt automatisch um 4 %', 'Die Preise sinken um 4 %'], 1,
      'Bei steigendem Preisniveau kann man mit demselben Geldbetrag weniger kaufen. Der Reallohn sinkt.'),
    multiChoice('Welche zwei Begriffe gehören zu den drei Dimensionen der Nachhaltigkeit?', ['Ökologie', 'Werbung', 'Soziales', 'Rechtsform', 'Digitalisierung'], [0, 2],
      'Nachhaltigkeit umfasst die ökologische, die ökonomische und die soziale Dimension.', 4),
    matchTask('Ordne die Betriebe den Wirtschaftssektoren zu.', ['Forstbetrieb', 'Automobilhersteller', 'Bank', 'IT-Beratung'], ['Primärer Sektor (Urproduktion)', 'Sekundärer Sektor (Verarbeitung)', 'Tertiärer Sektor (Dienstleistung)'], [0, 1, 2, 2],
      'Forstwirtschaft gewinnt Rohstoffe, die Autoindustrie verarbeitet, Banken und Beratung erbringen Dienstleistungen.', 4),
    numberTask('Der Betrieb macht 2,4 Mio. € Umsatz in einem Markt mit 16 Mio. € Gesamtumsatz. Wie hoch ist sein Marktanteil in Prozent?', 15, '%',
      '2,4 Mio. € ÷ 16 Mio. € × 100 = 15 %.', 3),
    choice('Ein Kunde möchte wissen, welche Daten der Betrieb über ihn speichert. Worauf hat er Anspruch?', ['Auf nichts, Kundendaten sind Betriebsgeheimnis', 'Auf Auskunft nach Art. 15 DSGVO', 'Nur auf Auskunft gegen Gebühr nach drei Jahren', 'Nur auf Löschung, nicht auf Auskunft'], 1,
      'Betroffene haben nach Art. 15 DSGVO ein Recht auf Auskunft über ihre gespeicherten personenbezogenen Daten.')
  ])
};
// Single-choice tasks count 3 points in this set, so that the 30 tasks add up to 100 points.
for (const item of Object.values(wisoTasks)) for (const task of item.tasks) if (!task.type) task.points = 3;

const wisoIhkSet = {
  id: 'wiso-ihk-satz', lessonId: 'ap2-wiso', stage: 'AP2', minutes: 60,
  title: 'Wirtschafts- und Sozialkunde – Prüfungssatz mit 100 Punkten',
  summary: '30 gebundene Aufgaben wie in der IHK-Prüfung: Einfach- und Mehrfachauswahl, Zuordnung, Reihenfolge und Rechenaufgaben.',
  realistic: 'Wie in der echten Prüfung werden alle Aufgaben maschinell ausgewertet und nur vollständig richtige Lösungen bekommen Punkte. Rechne Ergebnisse ohne Einheit ein, auf zwei Nachkommastellen gerundet.',
  source: ap2Source,
  cases: Object.values(wisoTasks)
};
wisoMock.short = true;
const wisoCareerSet = {
  ...wisoIhkSet, id: 'wiso-beruf', stage: 'Abschlussprüfung', occupationId: '*', lessonId: '',
  summary: 'Fast jeder Ausbildungsberuf hat einen Prüfungsbereich Wirtschafts- und Sozialkunde: meist 60 Minuten mit gebundenen Aufgaben.'
};
officeExams.splice(officeExams.findIndex(exam => exam.id === 'buero-wiso'), 0, {
  ...wisoIhkSet, id: 'buero-wiso-satz', stage: 'Teil 2', occupationId: 'kfmfb25', lessonId: '', source: officeExamSource
});
