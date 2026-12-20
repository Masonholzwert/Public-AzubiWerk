const modules = [
  {
    id: 'wiso', title: 'Wirtschaft & Soziales', category: 'WiSo', icon: 'case', tone: 'lilac',
    description: 'Verstehe das duale System und wirtschaftliche Grundlagen.',
    lessons: [
      {
        id: 'duale-ausbildung', title: 'Die duale Ausbildung', minutes: 5,
        intro: 'Deine Ausbildung verbindet den Arbeitsalltag mit dem Unterricht in der Berufsschule.',
        notes: [
          ['Im Betrieb', 'Du lernst berufliche Abläufe an konkreten Aufgaben, etwa wie ein Auftrag vorbereitet, ausgeführt und kontrolliert wird.'],
          ['In der Berufsschule', 'Du vertiefst berufliche Grundlagen und allgemeinbildende Inhalte. Im Unterricht kannst du Zusammenhänge hinter den Arbeitsschritten aus dem Betrieb nachvollziehen.'],
          ['Weitere Praxis', 'Je nach Ausbildungsberuf können überbetriebliche Bildungsstätten die Ausbildung ergänzen, etwa wenn besondere Maschinen oder Verfahren im eigenen Betrieb fehlen.']
        ],
        source: ['BIBB – Die überbetriebliche Bildungsstätte als Lernort', 'https://www.bibb.de/de/224035.php'],
        questions: [
          ['Welche Lernorte sind typisch für die duale Ausbildung?', ['Betrieb und Berufsschule', 'Universität und Betrieb', 'Berufsschule und Arbeitsagentur'], 0, 'Betrieb und Berufsschule verbinden berufliche Praxis mit schulischem Lernen.'],
          ['Was ist ein Beispiel für Lernen im Betrieb?', ['Einen Schulstundenplan erstellen', 'Einen Kundenauftrag unter Anleitung bearbeiten', 'Sich an einer Hochschule einschreiben'], 1, 'Bei einem echten Kundenauftrag kannst du berufliche Abläufe unter Anleitung üben.'],
          ['Wann kann eine überbetriebliche Bildungsstätte helfen?', ['Wenn der Unterricht grundsätzlich entfallen soll', 'Wenn Azubis ausschließlich zu Hause lernen', 'Wenn der eigene Betrieb bestimmte Verfahren nicht vermitteln kann'], 2, 'Eine überbetriebliche Bildungsstätte kann Ausbildungsinhalte vermitteln, die der Betrieb allein nicht abdeckt.']
        ]
      },
      {
        id: 'markt', title: 'Angebot und Nachfrage', minutes: 5,
        intro: 'Preise ändern sich häufig, wenn sich das Angebot oder die Nachfrage verändert.',
        notes: [
          ['Angebot', 'Das Angebot beschreibt, welche Mengen Verkäufer zu verschiedenen Preisen anbieten wollen.'],
          ['Nachfrage', 'Die Nachfrage beschreibt, welche Mengen Käufer zu verschiedenen Preisen kaufen wollen.'],
          ['Ein Beispiel', 'Wenn mehr Leute ein Fahrrad kaufen möchten und die angebotene Menge gleich bleibt, kann der Preis steigen. Ist Ware reichlich verfügbar und das Interesse gering, können Anbieter die Preise senken.']
        ],
        questions: [
          ['Wer bestimmt die Nachfrage nach einem Produkt?', ['Die Hersteller allein', 'Die Käuferinnen und Käufer', 'Die Lieferwagenfahrer'], 1, 'Nachfrage entsteht durch die Kaufentscheidungen der Kundinnen und Kunden.'],
          ['Was kann bei steigender Nachfrage und unverändertem Angebot passieren?', ['Der Preis steigt', 'Der Preis fällt zwangsläufig', 'Das Angebot verdoppelt sich automatisch'], 0, 'Wenn mehr Menschen dieselbe Menge kaufen wollen, kann der Preis steigen.'],
          ['Was ist ein Beispiel für ein Angebot?', ['Ein Kunde möchte zwei Brötchen kaufen', 'Ein Kunde vergleicht Preise', 'Eine Bäckerei bietet 50 Brötchen zum Verkauf an'], 2, 'Die von der Bäckerei zum Verkauf angebotene Menge gehört zum Angebot.']
        ]
      }
    ]
  },
  {
    id: 'rechnen', title: 'Fachrechnen', category: 'Mathe', icon: 'calculator', tone: 'peach',
    description: 'Übe Prozentrechnung und Dreisatz mit Beispielen aus dem Betrieb.',
    lessons: [
      {
        id: 'prozente', title: 'Prozentrechnung im Betrieb', minutes: 5,
        intro: 'Mit Prozenten vergleichst du einen Teil mit dem Ganzen. 100 % entspricht dem Grundwert.',
        notes: [
          ['Prozentwert berechnen', 'Multipliziere den Grundwert mit dem Prozentsatz und teile durch 100. Bei 80 € und 25 % sind das 80 € × 25 ÷ 100 = 20 €.'],
          ['Rabatt abziehen', 'Ziehe den Prozentwert vom Ausgangspreis ab. Bei 25 % Rabatt auf 80 € zahlst du 80 € − 20 € = 60 €.'],
          ['Grundwert beachten', 'Bei zwei aufeinanderfolgenden Rabatten bezieht sich der zweite Rabatt auf den bereits reduzierten Preis.']
        ],
        questions: [
          ['Wie viel sind 15 % von 200 €?', ['15 €', '20 €', '30 €'], 2, '200 € × 15 ÷ 100 = 30 €.'],
          ['Ein Werkzeug kostet 80 €. Was zahlst du bei 25 % Rabatt?', ['55 €', '60 €', '65 €'], 1, '25 % von 80 € sind 20 €. Ziehe 20 € vom Ausgangspreis ab.'],
          ['100 € werden zweimal nacheinander um 10 % reduziert. Was ist der Endpreis?', ['81 €', '80 €', '90 €'], 0, 'Nach dem ersten Rabatt bleiben 90 €. Davon ziehst du nochmals 9 € ab.']
        ]
      },
      {
        id: 'dreisatz', title: 'Dreisatz im Alltag', minutes: 5,
        intro: 'Mit dem proportionalen Dreisatz rechnest du zwischen Mengen um, wenn der Wert pro Einheit gleich bleibt.',
        notes: [
          ['Auf eine Einheit rechnen', 'Teile den bekannten Gesamtwert durch die bekannte Menge. Kosten 4 Packungen zusammen 12 €, kostet eine Packung 3 €.'],
          ['Auf die Zielmenge rechnen', 'Multipliziere den Wert einer Einheit mit der gesuchten Menge. 7 Packungen kosten 7 × 3 € = 21 €.'],
          ['Voraussetzung prüfen', 'Bei einem festen Stückpreis ist der Gesamtpreis proportional zur Stückzahl. Versandkosten oder Mengenrabatte können diesen Zusammenhang verändern.']
        ],
        questions: [
          ['Vier gleich teure Packungen kosten 12 €. Was kostet eine?', ['4 €', '3 €', '8 €'], 1, '12 € geteilt durch vier ergibt 3 € je Packung.'],
          ['Für 2 m Stoff zahlst du 18 €. Was kosten 5 m zum selben Meterpreis?', ['36 €', '40 €', '45 €'], 2, 'Ein Meter kostet 9 €. Fünf Meter kosten daher 45 €.'],
          ['Wann ist der Gesamtpreis proportional zur Stückzahl?', ['Bei festem Stückpreis ohne Zusatzkosten', 'Bei einem einmaligen Versandzuschlag', 'Wenn jede zusätzliche Einheit billiger wird'], 0, 'Bei festem Stückpreis ohne Zusatzkosten führt die doppelte Menge zum doppelten Preis.']
        ]
      }
    ]
  },
  {
    id: 'alltag', title: 'Ausbildungsalltag', category: 'Praxis', icon: 'clipboard', tone: 'mint',
    description: 'Gib Feedback und halte fest, was du im Betrieb gelernt hast.',
    lessons: [
      {
        id: 'feedback', title: 'Feedback im Betrieb', minutes: 4,
        intro: 'Konstruktives Feedback hilft dir, gute Arbeit zu wiederholen und Fehler gezielt zu korrigieren.',
        notes: [
          ['Situation benennen', 'Nenne den konkreten Arbeitsschritt, um den es geht. So bleibt das Gespräch bei einer beobachtbaren Situation.'],
          ['Wirkung beschreiben', 'Erkläre, was das Verhalten ausgelöst hat. Beispiel: „Bei der Übergabe fehlte die Bestellnummer. Deshalb musste ich den Auftrag suchen.“'],
          ['Nächsten Schritt vereinbaren', 'Formuliere, was ihr beim nächsten Mal anders machen könnt. Wenn du Feedback erhältst, kannst du nach einem Beispiel fragen.']
        ],
        questions: [
          ['Welcher Einstieg benennt eine konkrete Beobachtung?', ['„Bei der Übergabe fehlte die Bestellnummer.“', '„Du bist total unorganisiert.“', '„Bei dir geht immer alles schief.“'], 0, 'Die Bestellnummer und die Übergabe machen die Beobachtung konkret.'],
          ['Was hilft, wenn dir das Feedback zu allgemein ist?', ['Das Thema wechseln', 'Nach einem konkreten Beispiel fragen', 'Sofort eine andere Person verantwortlich machen'], 1, 'Ein Beispiel zeigt, welche Situation gemeint ist und woran du arbeiten kannst.'],
          ['Was ist ein konkreter nächster Schritt?', ['„Alles muss besser werden.“', '„Darüber sprechen wir nie wieder.“', '„Ich trage die Bestellnummer künftig vor der Übergabe ein.“'], 2, 'Die Aussage benennt eine überprüfbare Änderung für künftige Übergaben.']
        ]
      },
      {
        id: 'berichtsheft', title: 'Das Berichtsheft im Alltag', minutes: 4,
        intro: 'Dein Berichtsheft hilft dir, Tätigkeiten und Lernfortschritte festzuhalten.',
        notes: [
          ['Konkret beschreiben', 'Schreibe auf, welche Aufgaben du durchgeführt hast. „Wareneingang anhand des Lieferscheins geprüft“ ist aussagekräftiger als „im Lager geholfen“.'],
          ['Lernschritte ergänzen', 'Halte fest, was neu für dich war. So findest du später schnell Beispiele für dein nächstes Ausbildungsgespräch.'],
          ['Regelmäßig schreiben', 'Reserviere einen festen Zeitpunkt für deine Einträge und kläre mit deiner Ausbilderin oder deinem Ausbilder, welche Vorlage und welchen Ablauf ihr nutzt.']
        ],
        questions: [
          ['Welcher Eintrag ist am aussagekräftigsten?', ['„Gearbeitet“', '„Wareneingang anhand des Lieferscheins geprüft“', '„Alles wie immer“'], 1, 'Der Eintrag beschreibt die Aufgabe und das verwendete Dokument.'],
          ['Was kannst du zusätzlich zu deinen Aufgaben festhalten?', ['Was du bei der Aufgabe neu gelernt hast', 'Private Daten anderer Azubis', 'Gerüchte aus dem Betrieb'], 0, 'Ein kurzer Lernschritt zeigt, welche Erfahrung du aus der Aufgabe mitgenommen hast.'],
          ['Wie findest du heraus, welche Vorlage du verwenden sollst?', ['Du übernimmst irgendeine Vorlage ungeprüft', 'Du lässt alle Einträge offen', 'Du fragst im Ausbildungsbetrieb nach'], 2, 'Deine Ausbilderin oder dein Ausbilder kann dir den verwendeten Ablauf und die Vorlage zeigen.']
        ]
      }
    ]
  }
];
