const projectExamTopics = {
  anwendungsentwicklung: {
    brief: 'Ein Serviceteam verwaltet Rückfragen in einer gemeinsamen Tabelle. Eine interne Webanwendung soll Fälle mit Status, Verantwortlichen und Fristen erfassen.',
    prompts: [
      ['Warum ist deine Lösung für dieses Team geeigneter als eine Erweiterung der Tabelle oder ein Standardprodukt?', 'Vergleiche beispielsweise Einführungsaufwand, laufende Kosten, Rollenmodell und Pflege. Begründe die Entscheidung anhand derselben Kriterien für alle Optionen.'],
      ['Wie weist du nach, dass unbefugte Personen keine fremden Fälle bearbeiten können?', 'Beschreibe mindestens einen positiven Test für die zuständige Rolle und einen negativen Test mit fremdem Benutzerkonto. Prüfe die Rechte serverseitig.']
    ]
  },
  systemintegration: {
    brief: 'Die Anmeldung mehrerer Abteilungen soll auf einen zentral verwalteten Dienst umgestellt werden. Die Arbeitsplätze müssen nach dem geplanten Wartungsfenster wieder nutzbar sein.',
    prompts: [
      ['Wie stufst du das Migrationsrisiko ein, und wann wechselst du zur Rückfalloption?', 'Lege messbare Abbruchkriterien fest, etwa eine fehlgeschlagene Pilotanmeldung, und erkläre, wer den Rückfall entscheidet und überprüft.'],
      ['Wie prüfst du den Erfolg aus Sicht unterschiedlicher Abteilungen?', 'Teste mit typischen Rollen, ihren tatsächlich benötigten Diensten und einem Fehlerszenario. Vereinbare Abnahmekriterien vor der Umstellung.']
    ]
  },
  datenprozess: {
    brief: 'Die Auftragsabwicklung meldet verspätete Lieferungen. Eine Analyse soll zeigen, in welchem Prozessschritt die Verzögerungen überwiegend entstehen.',
    prompts: [
      ['Wie gehst du mit fehlenden Zeitstempeln und abgebrochenen Aufträgen um?', 'Definiere Regeln vor der Auswertung, prüfe den Anteil fehlender Werte und erkläre mögliche Verzerrungen.'],
      ['Wie überprüfst du, ob eine gefundene Verzögerung vom Prozessschritt oder von der Zusammensetzung der Aufträge abhängt?', 'Vergleiche vergleichbare Gruppen, nenne mögliche Störfaktoren und unterscheide einen beobachteten Zusammenhang von einer nachgewiesenen Ursache.']
    ]
  },
  digitalevernetzung: {
    brief: 'Eine Fertigung möchte Statusdaten einer neuen Station in einer separaten Anzeige zusammenführen. Der Betrieb der vorhandenen Stationen soll während der Einführung weiterlaufen.',
    prompts: [
      ['Welche Schnittstellen und Datenmerkmale würdest du vor der Umsetzung klären?', 'Nenne Datenformat, Einheiten, Zeitstempel, Aktualisierungsbedarf und Zuständigkeiten. Lege fest, wann ein Wert als veraltet gilt.'],
      ['Wie zeigt deine Abnahme, dass fehlende Statusdaten erkennbar bleiben?', 'Beschreibe einen kontrollierten Test in der Testumgebung. Die Anzeige soll fehlende oder alte Werte kennzeichnen und nach Wiederanbindung wieder aktuelle Werte zeigen.']
    ]
  },
  systemelektronik: {
    brief: 'In einem Schulungsbereich sollen zusätzliche IT-Arbeitsplätze eingerichtet und ins Inventar aufgenommen werden. Zuständigkeiten für Stromversorgung und Freigabe müssen vor Beginn geklärt sein.',
    prompts: [
      ['Wie grenzt du deine Arbeit von den Prüfungen und Freigaben der zuständigen Elektrofachkräfte ab?', 'Benenne Verantwortlichkeiten, notwendige Freigaben und die Bedingungen für die Übergabe. Dokumentiere offene Punkte und melde sie an die zuständige Stelle.'],
      ['Welche Nachweise braucht der Auftraggeber bei der Abnahme der IT-Arbeitsplätze?', 'Verknüpfe Inventarliste, Funktionsprüfung, vereinbarte Anforderungen und dokumentierte Restpunkte mit den tatsächlich übergebenen Geräten.']
    ]
  },
  digitalisierungsmanagement: {
    brief: 'Ein Betrieb erfasst interne Freigaben per E-Mail. Ein digitaler Ablauf soll die Bearbeitungszeit senken und den Status eines Antrags sichtbar machen.',
    prompts: [
      ['Wie zeigst du, ob sich die Bearbeitungszeit verbessert hat?', 'Definiere Start und Ende messbar, erhebe einen Ausgangswert und vergleiche Vorher und Nachher für vergleichbare Fälle.'],
      ['Welche organisatorischen Folgen hat die Einführung, und wie gehst du damit um?', 'Kläre neue Zuständigkeiten, Berechtigungen, Schulung und einen Rückmeldeweg. Lege fest, wie offene Anträge übernommen werden.']
    ]
  },
  itsystemmanagement: {
    brief: 'Ein Kunde möchte mehrere Standorte mit einem einheitlichen IT-Service betreuen lassen. Er erwartet transparente Kosten, klare Reaktionszeiten und eine nachvollziehbare Übergabe.',
    prompts: [
      ['Wie vergleichst du zwei Angebote mit unterschiedlichen einmaligen und monatlichen Preisen?', 'Verwende einen einheitlichen Zeitraum und Leistungsumfang. Weise Annahmen, Gesamtkosten und Abweichungen separat aus.'],
      ['Welche Vereinbarung macht die Serviceleistung später überprüfbar?', 'Definiere Kontakte, Servicezeiten, Prioritäten und messbare Reaktions- oder Wiederherstellungsziele. Kläre, wie die Werte erfasst werden.']
    ]
  }
};

const projectExams = Object.fromEntries(Object.entries(projectExamTopics).map(([track, { brief, prompts }]) => {
  const preparationHours = track === 'anwendungsentwicklung' ? 80 : 40;
  return [track, {
    id: 'it-projekt-' + track,
    stage: 'AP2',
    track,
    minutes: 30,
    title: 'Projektpräsentation und Fachgespräch',
    summary: 'Übe mit deinem eigenen Projekt oder einem Fall für deine Fachrichtung. ' +
      'Für die Präsentation sind höchstens 15 der 30 Minuten vorgesehen.',
    instructions: 'Die betriebliche Projektarbeit und Dokumentation haben einen eigenen Zeitrahmen von bis zu ' +
      preparationHours + ' Stunden. Der Timer hier gilt nur für die Präsentation und das Fachgespräch.',
    source: ap2Source,
    cases: [
      examCase('Präsentation', brief + ' Halte deine Präsentation laut. Den Wechsel zum Fachgespräch steuerst du selbst.',
        [written('Skizziere Ausgangslage, Ziel, Lösungswahl, Umsetzung und Ergebnis. Halte anschließend deine Präsentation.',
          'Erkläre Ausgangslage und ein messbares Projektziel.', 'Begründe eine Entscheidung mit einer konkreten Alternative.',
          'Zeige einen überprüfbaren Nachweis zum Ergebnis und benenne eine Grenze oder einen offenen Punkt.')]),
      examCase('Fachgespräch', 'Bitte eine zweite Person, die Fragen vorzulesen, oder beantworte sie selbst laut. Notiere Stichpunkte für die Auswertung.',
        prompts.map(([prompt, criterion]) => written(prompt, criterion)))
    ]
  }];
}));
