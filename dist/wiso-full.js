const wisoPracticeMock = {
  ...wisoMock,
  id: 'wiso-pruefungssatz', lessonId: 'ap2-wiso',
  title: 'Wirtschafts- und Sozialkunde – Erweiterter Satz',
  summary: '60 Minuten für Aufgaben zu Ausbildung, Zusammenarbeit, Kosten und wirtschaftlichen Entscheidungen.',
  source: ap2Source,
  cases: [
    ...wisoMock.cases,
    examCase('Zusammenarbeit im Betrieb', 'Ein Unternehmen stellt die Bearbeitung interner IT-Anfragen um. Die Teams erhalten dazu ein gemeinsames Formular und verbindliche Übergaben.', [
      choice('Welche Angabe hilft am besten bei einer vollständigen Übergabe?', ['Die Farbe des Formulars', 'Bearbeitete Schritte, offener Punkt und zuständige Person', 'Die Anzahl aller Mitarbeitenden', 'Nur der Name des ersten Bearbeiters'], 1, 'Ein klarer Bearbeitungsstand und eine Zuständigkeit ermöglichen der nächsten Person den direkten Einstieg.'),
      choice('Welches Ziel lässt sich überprüfen?', ['Die Abteilung wirkt moderner.', 'Alle arbeiten besser.', 'Mindestens 90 % der Anfragen werden bis Monatsende einem Verantwortlichen zugeordnet.', 'Die Arbeitsweise ist optimal.'], 2, 'Zielwert, Messgröße und Zeitpunkt sind angegeben.'),
      choice('Welche Kennzahl passt zur Frage, ob Anfragen zügiger erledigt werden?', ['Mittlere Zeit von Eingang bis Abschluss', 'Zahl der verfügbaren Schreibtische', 'Anteil der Mitarbeitenden mit Fahrrad', 'Preis pro Druckerpatrone'], 0, 'Die Bearbeitungsdauer verbindet die Zeitpunkte, auf die sich das Ziel bezieht.'),
      choice('Was verbessert die Aussagekraft eines Vorher-nachher-Vergleichs?', ['Andere Zeitgrenzen für jede Messung einsetzen', 'Nur abgeschlossene Fälle mit kurzen Zeiten auswählen', 'Im neuen Verfahren Pausen ignorieren', 'Vergleichbare Fallgruppen und dieselben Messregeln verwenden'], 3, 'Vergleichbare Fälle und Regeln reduzieren Verzerrungen.'),
      choice('Welche Reaktion eignet sich bei unklarer Priorität einer Aufgabe?', ['Aufgabe löschen', 'Zuständigkeit und Frist mit der verantwortlichen Person klären', 'Allen Anfragen die höchste Priorität geben', 'Vorgang ohne Rückfrage schließen'], 1, 'Die Rückfrage klärt die betrieblichen Erwartungen und macht die Entscheidung nachvollziehbar.'),
      choice('Was zeigt ein Organigramm üblicherweise?', ['Preisänderungen über Zeit', 'Zugangsdaten zu internen Diensten', 'Organisationseinheiten und ihre Zuordnung', 'Den Bearbeitungsstand einer einzelnen Rechnung'], 2, 'Ein Organigramm beschreibt den Aufbau einer Organisation.')
    ]),
    examCase('Preise und Mengen', 'Ein Dienstleister verkauft ein standardisiertes Einrichtungspaket. Pro Paket fallen 75 € variable Kosten an. Die monatlichen Fixkosten für die Produktlinie betragen 2.400 €. Der Verkaufspreis liegt bei 135 € netto je Paket.', [
      choice('Wie hoch ist der Deckungsbeitrag je Paket?', ['60 €', '75 €', '135 €', '210 €'], 0, '135 € Erlös minus 75 € variable Kosten ergeben 60 €.'),
      choice('Bei wie vielen verkauften Paketen deckt der Dienst die Fixkosten genau?', ['20', '32', '40', '60'], 2, '2.400 € geteilt durch 60 € Deckungsbeitrag ergibt 40 Pakete.'),
      choice('Wie hoch ist das vereinfachte Monatsbetriebsergebnis bei 50 verkauften Paketen?', ['400 € Verlust', '600 € Gewinn', '2.400 € Gewinn', '3.000 € Gewinn'], 1, '50 × 60 € = 3.000 € Deckungsbeitrag, abzüglich 2.400 € Fixkosten bleiben 600 €.'),
      choice('Wie hoch ist der monatliche Nettoerlös bei 50 Paketen?', ['3.000 €', '3.750 €', '6.150 €', '6.750 €'], 3, '50 × 135 € = 6.750 €.'),
      choice('Der Preis sinkt um 10 %. Wie hoch ist der neue Preis pro Paket?', ['121,50 €', '125,00 €', '128,50 €', '148,50 €'], 0, '135 € × 0,90 = 121,50 €.'),
      choice('Welche Größe bleibt im beschriebenen Modell bei einer fallenden Absatzmenge insgesamt gleich?', ['Nettoerlös', 'Variable Gesamtkosten', 'Fixkosten', 'Gesamtdeckungsbeitrag'], 2, 'Fixkosten sind in diesem Modell mengenunabhängig.')
    ]),
    examCase('Einkauf und Zahlungsfähigkeit', 'Ein Betrieb plant die Beschaffung von Ersatzgeräten und muss in demselben Monat Löhne und laufende Rechnungen bezahlen.', [
      choice('Was meint Liquidität in diesem Zusammenhang?', ['Höhe der Lagerbestände', 'Fähigkeit, fällige Zahlungen zu leisten', 'Anteil der Arbeitsstunden im Außendienst', 'Gewicht der bestellten Geräte'], 1, 'Liquidität betrifft die rechtzeitige Zahlungsfähigkeit.'),
      choice('Zwei Angebote unterscheiden sich bei Versand, Garantie und Lieferzeit. Welche Vorgehensweise ist sinnvoll?', ['Nur den Stückpreis lesen', 'Grundsätzlich den bisher bekannten Anbieter wählen', 'Preise und Nebenbedingungen anhand derselben Kriterien vergleichen', 'Versandkosten für beide Anbieter schätzen und Garantien ignorieren'], 2, 'Ein Vergleich berücksichtigt den gesamten Leistungsumfang und die tatsächlich anfallenden Kosten.'),
      choice('Welches Dokument fordert typischerweise die Zahlung eines konkreten Betrags?', ['Rechnung', 'Lieferschein', 'Organigramm', 'Reklamationsnotiz'], 0, 'Eine Rechnung enthält die Abrechnung mit dem zu zahlenden Betrag.'),
      choice('Bei 750 € Rechnungsbetrag werden 2 % Skonto gewährt, wenn die genannte Frist eingehalten wird. Wie viel wird gezahlt?', ['725 €', '730 €', '740 €', '735 €'], 3, '750 € × 0,98 = 735 €.'),
      choice('Welcher Vorgang verbessert bei sonst gleichen Bedingungen unmittelbar den verfügbaren Bankbestand?', ['Eingang einer Kundenzahlung auf dem Konto', 'Versand eines unbezahlten Angebots', 'Erstellen einer internen Bestellung', 'Einlagerung bereits bezahlter Geräte'], 0, 'Erst die Gutschrift der Kundenzahlung erhöht hier den Kontostand.'),
      choice('Warum werden Wareneingang und Rechnung mit der Bestellung abgeglichen?', ['Um Lohnzahlungen automatisch zu erhöhen', 'Um die Lieferzeit nachträglich zu verkürzen', 'Um Abweichungen bei Mengen, Preisen oder Leistungen zu erkennen', 'Um den Lagerbestand schon vor Anlieferung zu erhöhen'], 2, 'Die drei Belege beschreiben, was vereinbart, geliefert und berechnet wurde.')
    ])
  ]
};
