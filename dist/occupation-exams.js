const officeExamSource = 'https://www.ihk.de/kassel-marburg/hauptnavigation/ausbildung-und-weiterbildung/berufsorientierung/erlaeuterungen-pv-kaufmann-fuer-bueromanagement-7217886';

const officeExams = [
  {
    id: 'buero-informationstechnik', stage: 'Teil 1', minutes: 120, occupationId: 'kfmfb25',
    title: 'Informationstechnisches Büromanagement',
    summary: 'Bearbeite einen Beschaffungsvorgang mit Tabellenkalkulation und Textverarbeitung.',
    instructions: 'Bearbeite die Aufgaben in deinem Tabellen- und Textprogramm. Halte die Ergebnisse im Antwortfeld fest.',
    attachment: ['buero-angebotsdaten.csv', 'Angebotsdaten (CSV) herunterladen'],
    source: officeExamSource,
    cases: [
      examCase('Beschaffungsbedarf und Angebote', 'Die Bürokoordination benötigt 20 Schreibtischleuchten, 10 Monitorarme und 15 Fußstützen. Die Angebote stehen in der CSV-Datei. Alle Preise sind netto. Die Versandkosten pro Bestellung betragen für A 45 €, für B 25 € und für C 35 €. A liefert binnen 8 Arbeitstagen, B binnen 4 und C binnen 7. Der Bedarf soll innerhalb von 6 Arbeitstagen gedeckt werden.', [
        written('Erstelle eine Vergleichstabelle. Berechne die rabattierten Positionswerte sowie Netto- und Bruttosummen je Anbieter, einschließlich Versand und 19 % Umsatzsteuer.',
          'Korrekte Berechnung je Position: Menge × Stückpreis × (1 − Rabattsatz).',
          'Nettosummen A 1.457,00 €, B 1.440,00 €, C 1.416,00 €. Bruttosummen A 1.733,83 €, B 1.713,60 €, C 1.685,04 €.',
          'Versand je Anbieter einmal hinzufügen, Bruttosumme aus dem Nettogesamtbetrag berechnen und auf Cent runden.'),
        written('Formuliere eine kurze Beschaffungsempfehlung. Verwende Preis und Lieferfrist und erkläre, was vor Auftragserteilung noch zu klären ist.',
          'B erfüllt als einziger die Lieferfrist. C wäre netto 24 € günstiger, liefert aber einen Arbeitstag zu spät.',
          'Nenne mindestens einen plausiblen offenen Punkt, etwa verbindlichen Liefertermin, Lieferanschrift oder Zahlungsbedingungen.'),
        written('Entwirf eine Bestellung mit Betreff, Mengen, Preisgrundlage und Lieferwunsch. Verwende bei fehlender Anschrift Platzhalter.',
          'Empfänger B, eindeutige Mengen und Artikel, Preisbezug zum Angebot sowie Lieferwunsch sind erkennbar.',
          'Bitte um Auftragsbestätigung. Keine Anschrift, Ansprechperson oder Angebotsnummer erfinden.')
      ]),
      examCase('Verzögerung und interne Abstimmung', 'Der Lieferant meldet nach Auftragseingang, dass die 10 Monitorarme erst zwei Arbeitstage später eintreffen. Die Leuchten und Fußstützen sind pünktlich lieferbar. Sechs Arbeitsplätze müssen unbedingt am ursprünglichen Termin vollständig eingerichtet sein.', [
        written('Entwirf eine Nachricht an den Lieferanten. Frage nach einer Lösung und setze einen Rückmeldetermin.',
          'Beschreibe die Abweichung sachlich und frage nach einer rechtzeitigen Teillieferung von mindestens sechs Monitorarmen oder einem passenden Ersatz.',
          'Setze eine klare Rückmeldefrist und fordere eine verbindliche Bestätigung.'),
        written('Erstelle eine kleine interne Maßnahmenliste und einen Vorschlag für die Ablage.',
          'Benenne mindestens zwei Schritte mit Zuständigkeit und Termin, etwa Rückmeldung prüfen und Ausstattung für sechs Plätze reservieren.',
          'Angebot, Bestellung, Bestätigung und Abweichung sind nachvollziehbar dem gleichen Vorgang zugeordnet.')
      ])
    ]
  },
  {
    id: 'buero-kundenbeziehungen', stage: 'Teil 2', minutes: 150, occupationId: 'kfmfb25',
    title: 'Kundenbeziehungsprozesse',
    summary: 'Bearbeite einen Kundenauftrag vom Angebot bis zur Reklamation und Auswertung.',
    source: officeExamSource,
    cases: [
      examCase('Angebot und Auftrag', 'Ein Kunde bestellt 30 Sets zu je 42 €. Vereinbart sind 5 % Mengenrabatt, 36 € Versand und 19 % Umsatzsteuer. Für die Abwicklung stehen zwei Mitarbeitende zur Verfügung. Einer davon arbeitet am Liefertag im Außendienst.', [
        written('Berechne Nettowarenwert vor Rabatt, Rabattbetrag, Rechnungsnetto und Rechnungsbrutto.',
          'Warenwert 1.260 €, Rabatt 63 €, Rechnungsnetto 1.233 € einschließlich Versand.', 'Rechnungsbrutto 1.467,27 €.'),
        written('Entwirf eine Auftragsbestätigung und plane zwei Schritte zur termingerechten Abwicklung.',
          'Anzahl, Preis, Rabatt, Versand und vereinbarte Lieferung werden eindeutig bestätigt.',
          'Verteile konkrete Aufgaben für Vorbereitung und Liefertag und sichere die Vertretung ab.')
      ]),
      examCase('Reklamation', 'Der Kunde meldet fünf fehlerhafte Sets. Er braucht kommende Woche Ersatz und möchte wissen, wie die betroffenen Sets zurückgesendet werden.', [
        written('Verfasse eine kundenorientierte Antwort und benenne die nächsten internen Schritte.',
          'Bestätige die Meldung, konkretisiere den Zeitpunkt der Rückmeldung und kläre Ersatz und Rücksendung.',
          'Dokumentiere betroffene Positionen und Übergabe an die zuständige Stelle. Prüfe Bestände und Lieferfähigkeit vor einer verbindlichen Zusage.'),
        written('Wie ändert sich der Rechnungsbetrag, wenn die fünf Sets stattdessen zum ursprünglichen rabattierten Stückpreis gutgeschrieben werden und der Versand unverändert bleibt?',
          '42 € × 0,95 × 5 = 199,50 € netto.', '199,50 € × 1,19 = 237,41 € brutto bei Cent-Rundung.')
      ]),
      examCase('Kontrolle und Verbesserung', 'In einem Monat gingen bei 120 Aufträgen 9 Reklamationen ein. Im Folgemonat waren es 8 bei 160 Aufträgen.', [
        written('Berechne beide Reklamationsquoten und interpretiere die Veränderung.',
          '9 ÷ 120 = 7,5 % und 8 ÷ 160 = 5,0 %.', 'Die Quote sinkt um 2,5 Prozentpunkte. Daraus allein folgt keine gesicherte Ursache.'),
        written('Schlage eine Maßnahme vor und erkläre, woran du ihren Erfolg erkennen würdest.',
          'Maßnahme passt zur vermuteten Fehlerquelle, etwa eine dokumentierte Stichprobe vor dem Versand.',
          'Vergleiche vorab definierte Messwerte unter ähnlichen Bedingungen und prüfe Auswirkungen auf Durchlaufzeit oder Kosten.')
      ])
    ]
  },
  {
    ...wisoPracticeMock,
    id: 'buero-wiso', lessonId: '', stage: 'Teil 2', occupationId: 'kfmfb25',
    summary: 'Übe wirtschaftliche und gesellschaftliche Fragen rund um Ausbildung und Arbeitswelt.',
    source: officeExamSource
  },
  {
    id: 'buero-fachgespraech', stage: 'Teil 2', minutes: 20, occupationId: 'kfmfb25',
    title: 'Fallbezogenes Fachgespräch',
    summary: 'Übe ein Gespräch am Beispiel der Wahlqualifikation Einkauf und Logistik.',
    instructions: 'Nutze diesen Übungsfall oder eine Fachaufgabe aus deiner eigenen Wahlqualifikation. Halte deine Antworten laut und notiere Stichpunkte zur Auswertung.',
    source: officeExamSource,
    cases: [
      examCase('Ausgangslage und Entscheidung', 'Eine wiederkehrende Bestellung ist ausgefallen. Du hast Angebote eingeholt, die Folgen für den Betrieb bewertet und eine abgestimmte Ersatzbeschaffung organisiert.', [
        written('Stelle deine Fachaufgabe vor. Warum hast du dich für diese Lösung entschieden?', 'Erkläre Ausgangslage, Auftrag, Alternativen, Kriterien und deinen eigenen Beitrag.'),
        written('Wie hast du Termin und Qualität abgesichert? Wo lagen deine Entscheidungsspielräume?', 'Benenne Kontrollen, Freigaben, Abstimmungen und eine Alternative bei Terminverzug.'),
        written('Wie hast du das Ergebnis bewertet? Was würdest du beim nächsten Mal anders machen?', 'Benenne überprüfbare Ergebnisse und eine Folgemaßnahme, etwa Bestellbestand, Datenpflege oder Verantwortlichkeiten.')
      ])
    ]
  }
];

const occupationExamProfiles = new Map([
  ['kfmfb25', {
    description: 'Prüfungsbereiche nach der Ausbildungsordnung ab August 2025. Die Aufgaben sind kompakte Übungssätze.',
    source: officeExamSource,
    exams: officeExams
  }]
]);

function calculatorCard() {
  return `<article class="module-card exam-card">
    <div class="module-top"><span class="category">Ergebnisrechner</span></div>
    <h3 class="exam-card-title">Bestehe ich die Prüfung?</h3><p>Rechne mit den Gewichtungen deiner Ausbildungsordnung aus, welche Note du erreichst und ob du bestehst.</p>
    <div class="action-row">${button('Rechner öffnen', '#rechner', 'outline')}</div>
  </article>`;
}

function occupationExamSection(name) {
  const profile = occupationExamProfiles.get(nonItProfileIds.get(name));
  if (!profile) {
    return `<section class="study-section" aria-labelledby="occupation-exams-heading">
      <div class="section-head"><div><h2 id="occupation-exams-heading">Prüfungstraining</h2>
        <p>Deine Abschluss- oder Gesellenprüfung besteht aus mehreren Prüfungsbereichen. Welche das sind, wie lange sie dauern und wie sie gewichtet werden, steht in deiner Ausbildungsordnung. Den gemeinsamen Bereich Wirtschafts- und Sozialkunde kannst du hier schon wie in der echten Prüfung üben.</p></div></div>
      <div class="exam-grid">${examCard(wisoCareerSet, true)}${calculatorCard()}</div>
      <p class="small-note study-crosslink"><a href="${textHTML(occupationProfileUrl(name))}" target="_blank" rel="noopener noreferrer">Ausbildungsordnung und Prüfungsbereiche beim BIBB</a></p>
    </section>`;
  }
  return `<section class="study-section" aria-labelledby="occupation-exams-heading">
    <div class="section-head"><div><h2 id="occupation-exams-heading">Prüfungstraining</h2><p>${profile.description}</p></div></div>
    ${profile.structure && typeof jobStructureTable === 'function' ? jobStructureTable(jobStructureFor(name)) : ''}
    <div class="exam-grid">${profile.exams.map(exam => examCard(exam, true)).join('')}${calculatorCard()}</div>
    <p class="small-note study-crosslink"><a href="${textHTML(profile.source || occupationProfileUrl(name))}" target="_blank" rel="noopener noreferrer">${profile.structure ? 'Ausbildungsordnung mit den Prüfungsbereichen' : 'Prüfungsvorgaben der IHK'}</a></p>
  </section>`;
}
