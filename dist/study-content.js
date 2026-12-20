const careerGroupLessons = {
  office: ['Gesamtpreis und Stückpreis', 'Ein Stückpreis hilft beim Vergleich gleicher Mengen. Für eine Bestellung zählen auch einmalige Kosten wie Versand. Rechne den Gesamtbetrag auf die wirklich benötigte Menge um.',
    'Zwölf Stück kosten je 8 €. Dazu kommen einmalig 12 € Versand. Wie hoch sind Gesamtpreis und effektiver Stückpreis?',
    '12 × 8 € + 12 € = 108 €. Auf zwölf Stück verteilt sind das 9 € je Stück.'],
  service: ['Einen Auftrag konkret bestätigen', 'Bestätige die wichtigsten Punkte in eigenen Worten. Dazu gehören die gewünschte Leistung, der Ort oder Termin und der nächste Schritt. So kann die andere Person Missverständnisse früh korrigieren.',
    'Jemand sagt „Bitte wie letztes Mal“. Welche Informationen würdest du vor der Bestätigung erfragen?',
    'Kläre, welcher Auftrag gemeint ist, welche Leistungen wiederholt werden sollen und welcher Termin vereinbart ist. Prüfe bei Bedarf den passenden Vorgang.'],
  move: ['Zeitpuffer im Ablaufplan', 'Ein Zeitfenster beschreibt einen erlaubten Zeitraum. Die geplante Ankunft braucht einen realistischen Puffer, der Weg, Übergaben und mögliche Wartezeit berücksichtigt.',
    'Beginn des nächsten Termins ist 10:30 Uhr. Vom jetzigen Standort brauchst du 35 Minuten Fahrt und 10 Minuten Übergabe. Wann ist die rechnerisch späteste Abfahrt ohne Puffer?',
    '09:45 Uhr. Die 45 Minuten enthalten noch keinen zusätzlichen Puffer.'],
  craft: ['Messen und Toleranz beurteilen', 'Das Sollmaß beschreibt den Zielwert. Die Toleranz legt fest, welche Abweichung zulässig ist. Entscheidend ist die Messung am in der Zeichnung definierten Bezug.',
    'Ein Fertigmaß lautet 25,0 ± 0,3 mm. Liegt ein korrekt ermittelter Messwert von 24,8 mm im Bereich?',
    'Ja. Der erlaubte Bereich reicht von 24,7 bis 25,3 mm.'],
  tech: ['Anforderungen in einen Prüfpunkt übersetzen', 'Ein guter Prüfpunkt enthält Bedingung, Handlung und erwartetes Ergebnis. Er muss eine nachvollziehbare Entscheidung ermöglichen und in die freigegebene Prüfaufgabe passen.',
    'Eine Maschine soll einen Status nach dem vorgesehenen Prüfablauf eindeutig anzeigen. Was gehört in einen konkreten Prüfpunkt?',
    'Notiere Ausgangslage und Handlung nach dem freigegebenen Ablauf, die erwartete Anzeige sowie das beobachtete Ist-Ergebnis.'],
  field: ['Maßstabsrechnung im Geländeplan', 'Der Maßstab verbindet Planlängen mit tatsächlichen Längen. Rechne zuerst in derselben Einheit um und beachte, ob der Ausdruck in Originalgröße vorliegt.',
    'Eine Strecke ist im Plan 4 cm lang. Der Maßstab ist 1:250. Wie lang ist die Strecke?',
    '4 cm × 250 = 1.000 cm, also 10 m.'],
  lab: ['Einheiten und Rundung im Protokoll', 'Werte sind nur vergleichbar, wenn sie sich auf dieselbe Größe und Einheit beziehen. Behalte während der Rechnung ausreichend Stellen und dokumentiere die Rundung erst beim Ergebnis.',
    'Was ist größer, 0,38 g oder 420 mg?',
    '420 mg sind größer, weil 0,38 g genau 380 mg entsprechen.'],
  food: ['Massen und Portionsgrößen', 'Für eine proportionale Mengenrechnung gilt die Menge pro Portion als Zwischenschritt. Prüfe außerdem, ob die Aufgabe eine Netto- oder Rohmenge meint.',
    'Aus 1,8 kg verarbeiteter Ware werden zwölf gleich große Portionen. Welche Nettoportion ist das?',
    '1.800 g ÷ 12 = 150 g.'],
  care: ['Vertraulich dokumentieren', 'Eine Notiz enthält die Informationen, die das zuständige Team braucht. Sie dokumentiert die Beobachtung und die Weitergabe in dem dafür vorgesehenen geschützten System.',
    'Eine Beobachtung muss intern weitergegeben werden. Welche Angaben sind für einen sachlichen Vermerk sinnvoll?',
    'Zugehörige Vorgangskennung, beobachtete Tatsache, Ort oder Zeitpunkt und die übernehmende zuständige Stelle.'],
  design: ['Muster gemeinsam beurteilen', 'Ein Freigabemuster definiert einen Vergleichsstand. Prüfe Motiv, Format und Darstellung unter den Bedingungen des späteren Mediums. Halte die eindeutige Version fest.',
    'Ein Motiv wirkt am Bildschirm passend, ist später aber aus drei Metern Entfernung zu sehen. Was testest du zusätzlich?',
    'Ein Muster in der vorgesehenen Größe und aus der geplanten Entfernung. Prüfe Lesbarkeit, Kontrast und die freigegebene Ausgabeversion.']
};

const ap1StudyLessons = [
  ['Angebote gewichtet vergleichen', 'Bei einer Nutzwertanalyse bewertest du Angebote mit denselben Kriterien. Multipliziere Punkte mit Gewichtung und addiere die Ergebnisse. Höhere Punktzahl setzt voraus, dass die Bewertungsskala einheitlich ist.',
    'Preis zählt 60 %, Service 40 %. Angebot A erhält 4 Punkte für Preis und 3 für Service. Welche gewichtete Punktzahl hat A?',
    '4 × 0,60 + 3 × 0,40 = 3,60 Punkte. Vergleiche B mit derselben Skala.'],
  ['Softwarelizenz und Beschaffung', 'Eine Lizenz beschreibt, wie Software genutzt werden darf. Vor der Beschaffung klärst du Einsatzort, zugelassene Nutzer oder Geräte, Laufzeit und laufende Kosten.',
    'Ein Betrieb hat zwölf Geräte und acht Mitarbeitende. Was klärst du vor der Bestellung von acht Lizenzen?',
    'Ob die Lizenz pro Nutzer, pro Gerät, pro gleichzeitiger Nutzung oder nach einer anderen Regel abgerechnet wird. Erst dann lässt sich die passende Menge bestimmen.'],
  ['Abnahmetest für den Arbeitsplatz', 'Ein Abnahmetest übersetzt eine Anforderung in einen überprüfbaren Ablauf. Ein Protokoll hält unter anderem Kennung, Startbedingungen, Prüfschritte, Soll- und Ist-Ergebnis fest.',
    'Am Arbeitsplatz sollen beide vorgesehenen Monitore nach einem Neustart weiter funktionieren. Was ist ein überprüfbares Soll-Ergebnis?',
    'Nach dem Neustart werden beide eindeutig zugeordneten Monitore erkannt und zeigen das vereinbarte Bild beziehungsweise die konfigurierte Auflösung.'],
  ['Einweisung und Übergabe', 'Eine Einweisung orientiert sich an den Aufgaben der nutzenden Person. Zeige einen typischen Ablauf, lass ihn selbst ausprobieren und halte offene Punkte mit Zuständigkeiten fest.',
    'Was eignet sich besser als Abschluss einer Einweisung: nur die Funktionen aufzuzählen oder die Person eine vereinbarte Aufgabe selbst ausführen zu lassen?',
    'Die Person sollte eine typische Aufgabe selbst durchführen. Dadurch erkennst du, ob die Nutzung nachvollzogen wurde und wo noch Hilfe nötig ist.']
];

const ap2StudyLessons = {
  'ae-software': ['Akzeptanzkriterien aus Anforderungen ableiten', 'Ein Akzeptanzkriterium beschreibt einen prüfbaren Zustand. Definiere die Startbedingung, die Aktion und das erwartete Ergebnis aus Sicht des Nutzers.',
    'Aus „Einträge sollen auffindbar sein“ soll ein testbares Kriterium werden. Wie könnte es aussehen?',
    'Zu einem vorhandenen Eintrag mit einem eindeutigen Schlagwort liefert die Suche genau diesen Treffer, wenn das Schlagwort eingegeben und die Suche gestartet wird.'],
  'ae-algorithmen': ['Laufzeit verschachtelter Schleifen', 'Zwei nacheinander ausgeführte Schleifen über jeweils n Elemente ergeben ungefähr 2n Schritte. Eine Schleife innerhalb der anderen kann dagegen n × n Durchläufe haben.',
    'Was passiert näherungsweise mit n² Durchläufen, wenn n sich verdoppelt?',
    'Die Anzahl vervierfacht sich, denn (2n)² = 4n².'],
  'si-administration': ['RTO und RPO unterscheiden', 'RTO beschreibt die angestrebte maximale Dauer bis zur Wiederherstellung. RPO beschreibt, wie weit der wiederhergestellte Datenstand zeitlich zurückliegen darf.',
    'Ein Dienst soll binnen drei Stunden wieder laufen, höchstens 15 Minuten Datenverlust sind erlaubt. Welche Ziele sind das?',
    'RTO 3 Stunden und RPO 15 Minuten. Beides muss anhand passender Sicherungs- und Wiederherstellungstests geprüft werden.'],
  'si-netze': ['IPv4-Subnetze planen', 'Bei einem IPv4-Netz mit /27 bleiben fünf Bits für Hostadressen. Das ergibt 32 Adressen im Block. Bei üblichen LAN-Subnetzen sind Netz- und Broadcast-Adresse reserviert.',
    'Wie viele gewöhnlich nutzbare Hostadressen hat ein /27-Subnetz?',
    '30, weil 2⁵ = 32 und zwei Adressen reserviert sind.'],
  'dp-prozess': ['Durchlaufzeit und Bearbeitungszeit', 'Die Durchlaufzeit misst die gesamte Zeit zwischen Anfang und Ende eines Vorgangs. Bearbeitungszeit ist der Anteil, in dem tatsächlich daran gearbeitet wird.',
    'Ein Vorgang wartet 18 Minuten und wird 7 Minuten bearbeitet. Wie hoch ist seine Durchlaufzeit?',
    '25 Minuten. Die Bearbeitungszeit beträgt nur 7 Minuten.'],
  'dp-daten': ['Vollständigkeit und Eindeutigkeit', 'Vollständigkeit prüft, ob erforderliche Werte vorhanden sind. Eindeutigkeit prüft, ob ein als eindeutig definierter Schlüssel mehrfach vorkommt.',
    'Eine Liste hat 100 Zeilen. Fünf Pflichtfelder sind leer, und drei IDs kommen doppelt vor. Welche Qualitätsdimensionen sind betroffen?',
    'Die leeren Pflichtfelder betreffen Vollständigkeit. Doppelte IDs verletzen Eindeutigkeit, wenn jede ID genau einmal vorkommen soll.'],
  'dv-diagnose': ['Fehlerquelle durch Gegenprobe eingrenzen', 'Ändere in einem kontrollierten Test nur eine Bedingung und notiere das Ergebnis. Wenn sich der Fehler mit einer Komponente mitbewegt, ist das ein Hinweis, den du mit einer weiteren Prüfung absicherst.',
    'Was lernst du weniger gut, wenn du gleichzeitig Kabel, Anschluss und Gerät wechselst?',
    'Du kannst aus einer Verbesserung nicht eindeutig ableiten, welche der drei Änderungen entscheidend war.'],
  'dv-betrieb': ['Messintervall und Datenmenge planen', 'Für eine Schätzung multiplizierst du Messwerte pro Zeit mit Bytes je Datensatz. Protokoll-, Speicher- und Wiederholungsaufwand werden getrennt berücksichtigt.',
    'Ein Sensor sendet pro Minute einen Datensatz mit 200 Byte. Wie viele Nutzdaten entstehen in einer Stunde?',
    '60 × 200 Byte = 12.000 Byte, also 12 kB bei dezimaler Angabe, ohne zusätzlichen Aufwand.'],
  'itse-service': ['Fehlerbefund für den Service erfassen', 'Ein reproduzierbarer Befund enthält Gerät, Ausgangslage, erwartetes Verhalten und tatsächliche Beobachtung. Nutze das freigegebene Prüfverfahren und halte Versionsstände fest.',
    'Was fehlt in einem Serviceeintrag, der nur „Verbindung fällt aus“ sagt?',
    'Die betroffene Geräte- oder Streckenkennung, Bedingungen für das Auftreten, der Sollzustand und das beobachtete Ergebnis.'],
  'itse-strom': ['Leistung und Energie auseinanderhalten', 'Leistung beschreibt Energie pro Zeit. Bei konstanter Leistung berechnest du die Energie für eine Betriebsdauer mit Leistung mal Zeit. Das ist eine Verbrauchsrechnung, keine Freigabe zur Installation.',
    'Ein Gerät wird im Rechenbeispiel 5 Stunden mit konstant 0,4 kW betrieben. Welche Energie ergibt sich?',
    '0,4 kW × 5 h = 2 kWh.'],
  'dm-geschaeftsmodell': ['Kundennutzen als Testhypothese', 'Eine Geschäftsidee wird überprüfbar, wenn Zielgruppe, gewünschtes Ergebnis und messbares Kriterium klar sind. Ein Pilot liefert Hinweise, die du mit vorher festgelegten Zielen vergleichst.',
    'Aus „Das neue Buchungsportal ist besser“ soll eine messbare Hypothese werden. Formuliere ein Beispiel.',
    'Mindestens 8 von 10 Testpersonen können einen passenden freien Termin ohne Unterstützung innerhalb von zwei Minuten buchen.'],
  'dm-unterstuetzung': ['Einmalige und laufende Kosten vergleichen', 'Für einen Kostenvergleich betrachtest du Anschaffung, Einführung, Betrieb und sonstige Kosten im selben Zeitraum. Lege offen, wenn Effekte wie Abzinsung im Beispiel unberücksichtigt bleiben.',
    'A kostet 600 € einmalig und 20 € monatlich. B kostet 120 € einmalig und 50 € monatlich. Wie hoch sind die einfachen Gesamtkosten nach einem Jahr?',
    'A: 600 + 12 × 20 = 840 €. B: 120 + 12 × 50 = 720 €.'],
  'ism-systemloesung': ['SLA und messbare Serviceziele', 'Ein SLA beschreibt vereinbarte Serviceleistungen und Messgrößen. Eine Reaktionszeit ist nicht dasselbe wie die Zeit bis zur Wiederherstellung.',
    'Ein Service soll innerhalb von zwei Stunden reagieren und innerhalb von acht Stunden wieder verfügbar sein. Welche Zahl beschreibt die Wiederherstellung?',
    'Acht Stunden. Zwei Stunden beziehen sich auf die Reaktion.'],
  'ism-unterstuetzung': ['Angebote mit Nebenkosten vergleichen', 'Vergleiche bei Angeboten den gleichen Leistungsumfang. Neben Stückpreisen können Versand, Wartung oder einmalige Einrichtung zu berücksichtigen sein.',
    'Zehn Geräte zu je 150 € plus 90 € Einrichtung und 30 € Versand ergeben welchen Gesamtpreis?',
    '10 × 150 + 90 + 30 = 1.620 €.'],
  'ap2-wiso': ['Fixe und variable Kosten', 'Fixkosten bleiben im vereinfachten Bereich unabhängig von der produzierten Stückzahl. Variable Kosten ändern sich mit der Menge.',
    'Eine Werkstatt zahlt 900 € Miete und 12 € Material pro Auftrag. Welche Modellkosten fallen bei 20 Aufträgen an?',
    '900 € fixe Kosten plus 240 € variable Kosten ergeben 1.140 €.']
};

function studyLessonSection(lessons) {
  return `<section class="study-section" aria-labelledby="study-lessons-heading">
    <div class="section-head"><h2 id="study-lessons-heading">Kurzlektionen</h2></div>
    <div class="study-lesson-list">${lessons.map(([title, explanation, question, answer]) => `<details class="panel study-lesson">
      <summary>${textHTML(title)}</summary>
      <p>${textHTML(explanation)}</p>
      <div class="exam-task"><h3>Wissenscheck</h3><p>${textHTML(question)}</p>
        <details><summary>Lösung ansehen</summary><div class="exam-explanation"><p>${textHTML(answer)}</p></div></details>
      </div>
    </details>`).join('')}</div>
  </section>`;
}
