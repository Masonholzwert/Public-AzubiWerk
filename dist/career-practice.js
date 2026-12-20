const careerPracticeGroups = {
  office: {
    firstPrompt: 'Welche Angaben klärst du zuerst, bevor du den Vorgang weiterbearbeitest?',
    followUp: [
      ['Wie machst du deine Entscheidung für eine andere Person nachvollziehbar?', 'Notiere die Vorgangskennung, die verwendeten Unterlagen und die konkrete Abweichung. Halte fest, von wem du die Klärung erwartest.'],
      ['Die Abweichung bleibt bis zur Übergabe offen. Welche Rückmeldung gibst du?', 'Kennzeichne den Vorgang als offen, unterscheide bestätigte Angaben von Rückfragen und vereinbare eine verantwortliche Person für die Rückmeldung.']
    ]
  },
  service: {
    firstPrompt: 'Was klärst du, bevor du eine verbindliche Auskunft gibst?',
    followUp: [
      ['Wie formulierst du die erste Rückmeldung an die betroffene Person?', 'Sag, welche Angabe schon bestätigt ist und was noch geprüft wird. Nenne einen Rückmeldezeitpunkt, den du einhalten kannst.'],
      ['Was hältst du für die nächste Schicht im System fest?', 'Notiere den Vorgangsbezug, die vereinbarte Rückmeldung und die zuständige Person. Erfasse nur Angaben, die für die Bearbeitung nötig sind.']
    ]
  },
  move: {
    firstPrompt: 'Was prüfst du, bevor du eine Route, Zustellung oder Übergabe bestätigst?',
    followUp: [
      ['Welche Auswirkungen prüfst du, falls sich die Angabe tatsächlich ändert?', 'Überprüfe Zeitfenster, betroffene Stationen oder Sendungen und nachfolgende Übergaben. Gleiche die bestätigte Änderung mit dem aktuellen Ablaufplan ab.'],
      ['Wie informierst du Beteiligte über den geänderten Ablauf?', 'Gib den Auftrag und die bestätigte Änderung eindeutig an. Halte fest, wer informiert wurde und welche Übergabe noch geklärt werden muss.']
    ]
  },
  craft: {
    firstPrompt: 'Was vergleichst du, bevor du am Werkstück weiterarbeitest?',
    followUp: [
      ['Was muss im Prüfvermerk stehen, damit eine zweite Person den Befund wiederholen kann?', 'Nenne Werkstück und verglichenes Merkmal. Dokumentiere den Bezugspunkt, die verwendete Vorlage und das tatsächliche Ergebnis.'],
      ['Was tust du, wenn die Abweichung eine Änderung am Werkstück erfordert?', 'Lass die korrigierte Anforderung bestätigen, bevor du das Werkstück änderst. Halte die Freigabe und das Ergebnis der anschließenden Prüfung fest.']
    ]
  },
  tech: {
    firstPrompt: 'Welche Angaben oder Unterlagen klärst du zuerst?',
    followUp: [
      ['Welche Informationen gehören in einen nachvollziehbaren Soll-Ist-Vergleich?', 'Notiere die Kennung, die freigegebene Vorgabe und den beobachteten Istzustand. Verwende bei Messwerten eine eindeutige Einheit und einen nachvollziehbaren Bezugspunkt.'],
      ['Wer entscheidet über den nächsten Schritt und was wird übergeben?', 'Gib den dokumentierten Befund an die zuständige Fachperson. Vor der Weiterarbeit müssen die gültige Vorgabe sowie die Prüf- und Freigabezuständigkeit geklärt sein.']
    ]
  },
  field: {
    firstPrompt: 'Was prüfst du vor der Freigabe der nächsten Arbeit?',
    followUp: [
      ['Wie dokumentierst du die Lage, damit ein anderes Team dieselbe Stelle findet?', 'Nenne Abschnitt, festen Bezugspunkt oder eindeutige Kennung und den benutzten Planstand. Ergänze eine nachvollziehbare Markierung im Plan oder Bericht.'],
      ['Was kommunizierst du, wenn die Arbeiten dadurch verschoben werden?', 'Nenne betroffenen Bereich, offenen Klärpunkt und Auswirkungen auf den Ablauf. Stimme die nächsten Schritte mit der verantwortlichen Stelle ab.']
    ]
  },
  lab: {
    firstPrompt: 'Welche Angaben prüfst du vor der Übernahme in die Auswertung?',
    followUp: [
      ['Wie korrigierst du einen bestätigten Dokumentationsfehler nachvollziehbar?', 'Halte den ursprünglichen Eintrag und den Grund der Korrektur fest. Verknüpfe die korrigierte Angabe mit der Rohquelle, dem Zeitpunkt und der verantwortlichen Person.'],
      ['Was machst du, wenn die Originaldaten keine eindeutige Klärung erlauben?', 'Markiere den betroffenen Datensatz als ungeklärt und ziehe ihn bis zur Klärung für Schlussfolgerungen nicht heran. Stimme eine weitere Prüfung mit der Fachaufsicht ab.']
    ]
  },
  food: {
    firstPrompt: 'Was klärst du, bevor das Produkt ausgegeben oder weiterverarbeitet wird?',
    followUp: [
      ['Was dokumentierst du, damit der Vorgang rückverfolgbar bleibt?', 'Nenne Produkt, betroffene Charge oder Bestellung, die verwendete freigegebene Unterlage und die Art der Abweichung.'],
      ['Wie gehst du mit der Ware um, solange die Abweichung offen ist?', 'Kennzeichne die betroffene Ware intern und lasse sie nach Betriebsablauf bis zur bestätigten Freigabe von der Ausgabe getrennt.']
    ]
  },
  care: {
    firstPrompt: 'Welche Angaben klärst du mit der verantwortlichen Fachperson?',
    followUp: [
      ['Wie dokumentierst du den Vorgang vertraulich?', 'Nutze das vorgesehene geschützte System, verwende die erforderliche Vorgangskennung und halte nur die zur Klärung nötigen Informationen fest.'],
      ['Wie stellst du sicher, dass eine ungeklärte Abweichung nicht versehentlich als freigegeben gilt?', 'Kennzeichne den Vorgang im vorgesehenen System als offen und informiere die verantwortliche Fachperson. Die Freigabe erfolgt nach der dokumentierten Klärung.']
    ]
  },
  design: {
    firstPrompt: 'Welche Vorlage klärst du vor der weiteren Bearbeitung oder Auslieferung?',
    followUp: [
      ['Wie machst du die Abweichung in einer Korrekturansicht sichtbar?', 'Stelle Soll und Ist mit demselben Bezug gegenüber. Markiere die betroffene Stelle und nenne Datei, Version und den für die Entscheidung relevanten Unterschied.'],
      ['Was gehört in die Freigabe einer korrigierten Fassung?', 'Notiere, welche Version freigegeben ist, wo sie liegt und welche Änderung bestätigt wurde. Das Team erhält die eindeutige Referenz zur gültigen Datei.']
    ]
  }
};

function careerPracticeFor(name) {
  const id = nonItProfileIds.get(name);
  const entry = careerCases.get(id);
  if (!entry) return null;
  const [group, scenario, originalAnswer] = entry;
  const { firstPrompt, followUp } = careerPracticeGroups[group];
  const questions = [[firstPrompt, originalAnswer], ...followUp].map(([prompt, modelAnswer]) => ({ prompt, modelAnswer }));
  const lessons = [careerStudyLessons.get(id), careerGroupLessons[group]];
  return { name, scenario, questions, lessons, profileUrl: occupationProfileUrl(name) };
}

function careerPracticeScreen(lessonsFirst = false) {
  const practice = careerPracticeFor(currentOccupation());
  if (!practice) {
    return `<div class="reading"><div class="page-head"><h1>Berufsübung</h1>
      <p>Wähle auf der Startseite einen Ausbildungsberuf, um die passende Berufsübung zu öffnen.</p></div>
      ${button('Zur Startseite', '#uebersicht', 'primary')}</div>`;
  }
  const examSection = occupationExamSection(practice.name);
  return `<div class="reading exam-page">
    <a class="back" href="#uebersicht">Zur Startseite</a>
    <div class="page-head"><h1>Berufsübung</h1><p>${textHTML(practice.name)}</p></div>
    ${lessonsFirst ? '' : examSection}
    ${studyLessonSection(practice.lessons)}
    <section class="study-section panel exam-case">
      <h2>Praxisfall</h2><p class="case-scenario">${textHTML(practice.scenario)}</p>
      ${practice.questions.map((task, index) => `<div class="exam-task">
        <h3>${index + 1}. ${textHTML(task.prompt)}</h3>
        <details><summary aria-label="Beispiellösung zu Aufgabe ${index + 1} ansehen">Beispiellösung ansehen</summary><div class="exam-explanation"><p>${textHTML(task.modelAnswer)}</p></div></details>
      </div>`).join('')}
    </section>
    ${lessonsFirst ? examSection : ''}
    <p class="small-note">Eigene Übungsaufgaben zum Berufsalltag. Prüfungsvorgaben findest du über das verlinkte BIBB-Berufsprofil.</p>
    <div class="action-row">${button('Grundlagen üben', '#module', 'outline')}
      <a class="button quiet" href="${textHTML(practice.profileUrl)}" target="_blank" rel="noopener noreferrer">Berufsprofil beim BIBB</a></div>
  </div>`;
}
