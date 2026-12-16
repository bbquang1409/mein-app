window.METHODIK_PILOTS_DE = {
  0: {
    kind: "pilot-diagnose",
    badge: "Praxiseinheit · Fehlerdiagnose",
    sourceNote: "Thema: Wechselpräpositionen (A2). Diagnoseablauf für die Unterrichtspraxis.",
    situation: "Eine lernende Person zeigt auf den Weg von draußen durch das Tor in den Park, sagt aber: „Ich laufe im Park.“",
    prompt: "Was fragst du ZUERST, bevor du korrigierst?",
    options: [
      {
        key: "A",
        text: "Möchtest du sagen, wo du läufst, oder wohin du läufst?",
        quality: "good",
        feedback: "Zuerst die Sprechabsicht klären. Vielleicht sieht die Person zwar den ganzen Weg, meint aber nur den Lauf innerhalb des Parks.",
        next: "Erst wenn wirklich das Hineinlaufen gemeint ist, folgen Kasus- und Artikelwahl."
      },
      {
        key: "B",
        text: "Wenn wir den Akkusativ brauchen, nimmst du dann „dem“ oder „den“?",
        quality: "warn",
        feedback: "Damit prüfst du nur die Deklination bei bereits vorgegebenem Akkusativ — nicht, ob das Ziel selbst erkannt wurde.",
        next: "Prüfe die Unterscheidung noch einmal an einer Szene ohne Kasus-Hinweis."
      },
      {
        key: "C",
        text: "Kannst du den Satz noch einmal langsam wiederholen?",
        quality: "warn",
        feedback: "Hilft bei Flüchtigkeitsfehlern, zeigt aber noch nicht zuverlässig, ob die Ursache im Bildverständnis oder im Artikel liegt.",
        next: "Lass genau den gemeinten Wegabschnitt zeigen."
      }
    ],
    reasoning: "Ist der Lauf innerhalb des Parks gemeint → „im Park“ passt zur Absicht. Ist das Hineinlaufen gemeint, aber es wird Dativ gewählt → Raumbeziehung und Kasus klären. Wird Akkusativ erkannt, aber „den“ nicht gefunden → Genus und Artikel üben. Gelingt es nur langsam → bei normalem Sprechtempo erneut prüfen.",
    limitNote: "Grenze des Bildes: Das Parktor veranschaulicht „im Park / in den Park“, taugt aber nicht als Universalregel für alle Präpositionen (z. B. geht es bei „legen/liegen“ um Handlung vs. Zustand; „Ich gehe zum Bahnhof“ verlangt trotz Richtung den Dativ nach „zu“).",
    classifyTitle: "Schnellzuordnung mit Option „Noch nicht eindeutig“",
    classifyGroups: ["Szene / Absicht verwechselt", "Formfehler (Kasus / Artikel)", "Noch nicht eindeutig (nachfragen)"],
    classifyItems: [
      ["Die Person zeigt den Weg durch das Tor, sagt aber „im Park“ (noch keine Rückfrage gestellt).", 2],
      ["Die Person bestätigt die Richtung nach innen, wählt Akkusativ, schreibt aber „in dem Park“.", 1],
      ["Die Person erklärt: „Laufen ist eine Bewegung, also steht immer Akkusativ.“", 0],
      ["Die Person korrigiert sich nach einem Hinweis zum Sprechtempo selbst zu „in den Park“.", 2]
    ],
    classifyFeedback: "Nach nur einer fehlerhaften Äußerung ohne Rückfrage zur Absicht oder Chance zur Selbstkorrektur gilt immer: „Noch nicht eindeutig“.",
    outputPrompt: "Wähle 2 Fragen für deine Karte in Woche 1 (sie werden in Einheit 05 wieder aufgegriffen):",
    intentQs: [
      "Zeig mir bitte den Weg. Was möchtest du genau erzählen?",
      "Zeig mir Start und Ziel: Läufst du drinnen im Park oder kommst du von draußen herein?"
    ],
    formQs: [
      "Wenn es nach innen geht (Wohin), wie ändert sich „der Park“ im Akkusativ?",
      "Die Richtung stimmt genau — welchen Artikel braucht „der Park“ jetzt im Akkusativ?"
    ]
  },

  4: {
    kind: "pilot-rehearse",
    badge: "Praxiseinheit · Microteaching (2 Durchgänge)",
    sourceNote: "Kurze Lehrprobe mit gezielter Anpassung nach dem ersten Durchgang.",
    compareTitle: "Schritt 1 · Zwei Arbeitsanweisungen vergleichen",
    comparePrompt: "Du möchtest herausfinden, ob die Szene oder der Artikel das Problem ist. Welche Arbeitsanweisung eignet sich besser?",
    compareOpts: [
      {
        key: "A",
        text: "„Nimm den Akkusativ, weil du hineingehst — sag den Satz bitte noch einmal mit ‚den‘.“",
        quality: "bad",
        feedback: "Die Lösung (Akkusativ + den) wird vorweggenommen. Eine richtige Wiederholung zeigt nicht, ob die Szene selbst gedeutet wurde."
      },
      {
        key: "B",
        text: "„Zeig mir bitte den Weg. Was möchtest du erzählen?“",
        quality: "good",
        feedback: "Erst Diagnose, dann Korrektur: Die lernende Person zeigt den Weg und klärt ihre Absicht, bevor über den Artikel gesprochen wird."
      }
    ],
    round1: {
      title: "Schritt 2 · Durchgang 1 (90 Sekunden)",
      studentReply: "Reaktion im Kurs: „Ich weiß, dass es von draußen nach drinnen geht, aber ich vergesse immer, ob ‚der‘ zu ‚den‘ oder ‚dem‘ wird.“",
      prompt: "Wie reagierst du direkt in diesem Moment?",
      opts: [
        { key: "A", text: "Bestätigen, dass die Richtung stimmt, und gezielt einen Schritt weiterfragen: Was wird aus „der“ im Akkusativ?", quality: "good", feedback: "Treffsicher: Bereits Verstandenes nicht erneut erklären, sondern genau an der Artikelform ansetzen." },
        { key: "B", text: "Den Unterschied zwischen Wo und Wohin noch einmal fünf Minuten lang von vorn erklären.", quality: "bad", feedback: "Am Problem vorbei: Die Richtung ist bereits klar; erneutes Erklären kostet Zeit und verwirrt." }
      ]
    },
    round2: {
      title: "Schritt 3 · Ein Detail ändern & Durchgang 2",
      studentReply: "Du kürzt die Arbeitsanweisung auf einen Satz. Diesmal kommt die Antwort: „Ach nein, ich meine nur meine Laufrunde drinnen im Park.“",
      prompt: "Wie gehst du im zweiten Durchgang damit um?",
      opts: [
        { key: "A", text: "Bestätigen, dass „im Park“ genau zur Absicht passt, und danach als Kontrast die Szene durch das Tor ansprechen.", quality: "good", feedback: "Richtig: Der Satz passt zur Sprechabsicht — keine unnötige Korrektur gegen die gemeinte Aussage." },
        { key: "B", text: "Trotzdem zu „in den Park“ korrigieren, weil heute der Akkusativ auf dem Plan steht.", quality: "bad", feedback: "Gegen die echte Sprechabsicht zu korrigieren untergräbt das Vertrauen in die Logik der Sprache." }
      ]
    },
    transfer: {
      title: "Schritt 4 · Unabhängiger Transfer am Beispiel Schulhof (Hof)",
      prompt: "Neuer Kontext ohne Parktor. Welche Aufgabe prüft, ob die Raumbeziehung selbstständig erkannt wird?",
      opts: [
        { key: "A", text: "Zwei Bilder ohne Text (im Hof spielen vs. von draußen in den Hof laufen) und die Frage: „Welches Bild passt zu: Die Kinder laufen in den Hof?“", quality: "good", feedback: "Prüft genau die Verknüpfung von Satz und Raumbeziehung im neuen Kontext ohne Farbhilfe." },
        { key: "B", text: "Lückensatz „Die Kinder laufen in ___ Hof (Wohin)“ zum Einsetzen von „den“.", quality: "bad", feedback: "Der Hinweis „(Wohin)“ nimmt die eigentliche Denkleistung ab — geprüft wird nur noch die Artikelform." }
      ]
    }
  },

  111: {
    kind: "pilot-phonetik",
    badge: "Praxiseinheit · 5-Minuten-Phonetik",
    sourceNote: "Schwerpunkte der Phonetik für vietnamesische Lernende (Vokallänge, Auslautcluster, Satzmelodie).",
    targets: [
      { id: "vokal", label: "Vokallänge: Staat (lang/gespannt) vs. Stadt (kurz/ungespannt)", cue: "Mit zwei Fingern eine lange Bewegung ziehen (lang) vs. einmal kurz klatschen (kurz)" },
      { id: "cluster", label: "Auslautcluster -st: kommst / arbeitest / sprichst", cue: "Rückwärtsaufbau vom Wortende her: -t → -st → kommst" },
      { id: "melodie", label: "Satzmelodie: Wo wohnst du? (↘) vs. Wohnst du hier? (↗)", cue: "Melodiebogen mit der Hand in der Luft mitzeichnen" }
    ],
    slots: [
      { min: "Minute 1", correct: "Hören ohne Schriftbild (Hören vor Sprechen), um den Kontrast wahrzunehmen", distractors: ["Ausspracheregeln zuerst an die Tafel schreiben", "Einzelne sofort laut vorlesen lassen"] },
      { min: "Minute 2", correct: "Gehörtes durch Handzeichen oder Karte A/B zuordnen", distractors: ["Jedes Wort sofort ins Vietnamesische übersetzen", "Eine Konjugationsübung schriftlich lösen"] },
      { min: "Minute 3", correct: "Mit Handgeste nachsprechen und gemeinsam im Chorsprechen üben", distractors: ["Unsichere Lernende einzeln vor der Klasse abfragen", "Einen 200-Wörter-Lesetext öffnen"] },
      { min: "Minute 4", correct: "In kurzen, sinnvollen Wendungen in Partnerarbeit sprechen", distractors: ["Isolierte Einzelsilben ohne Bedeutung lesen", "Ein Diktat mit zehn Sätzen schreiben"] },
      { min: "Minute 5", correct: "Ein neues, ungeübtes Minimalpaar hören und sprechen (Transfer)", distractors: ["Eine Regelbeschreibung benoten", "Dasselbe alte Wort zehnmal wiederholen"] }
    ],
    fixPrompt: "In Minute 4 klingt „Staat“ immer noch kurz wie „Stadt“. Welcher Korrekturschritt passt am besten?",
    fixOpts: [
      { key: "A", text: "Zurück zum Minimalpaar (Staat – Stadt) mit ruhiger Ziehbewegung für den langen Vokal, kurz im Chorsprechen sichern, dann zurück in die Wendung.", quality: "good", feedback: "Genau richtig: Erst den Kontrast wieder hör- und spürbar machen, dann stressfrei über Chorsprechen festigen." },
      { key: "B", text: "Nur sagen „Bitte etwas länger sprechen“ und das Thema mit einer Regelerklärung abhaken.", quality: "bad", feedback: "Ein allgemeiner Hinweis verändert die Artikulation kaum, und Regelwissen ersetzt kein Hör- und Sprechtraining." }
    ],
    audioFallbackNote: "Hinweis: Steht keine Musteraufnahme bereit, spricht die Lehrkraft im Probedurchgang selbst langsam und kontrastreich vor."
  },

  125: {
    kind: "pilot-capstone",
    badge: "Praxiseinheit · Planung & 60-Minuten-Kürzung",
    sourceNote: "Zielorientierte Unterrichtsplanung und flexible Anpassung bei Zeitknappheit.",
    samplePlan: {
      topic: "Termin verschieben (A1)",
      goal: "Die Lernenden können telefonisch einen Termin verschieben und ein neues Datum vereinbaren.",
      phases: [
        { id: "p1", name: "Einstieg (10′)", desc: "Kalenderblatt mit durchgestrichenem Montag zeigen → Gesprächsthema erraten.", keepIn60: true },
        { id: "p2", name: "Erarbeitung (15′)", desc: "Kurzes Telefonat hören und die 3 Kollokationen vereinbaren / verschieben / absagen sichern.", keepIn60: true },
        { id: "p3a", name: "Übung 1 (30′)", desc: "8 Lückensätze im Buch ausfüllen und im Plenum gemeinsam vergleichen (Wiederholungsübung).", keepIn60: false },
        { id: "p3b", name: "Übung 2 (15′)", desc: "Kurze Partnerarbeit mit Hilfekarte für langsamere Lernende.", keepIn60: true },
        { id: "p4", name: "Transfer (15′)", desc: "Rollenspiel am Telefon mit Information Gap (erster Vorschlag passt nicht, neuen Termin finden).", keepIn60: true },
        { id: "p5", name: "Sicherung (5′)", desc: "Zwei typische Fehler kurz klären und Wiederholung nach 3 Einheiten planen.", keepIn60: true }
      ]
    },
    constraintPrompt: "Praxisfall: Statt 90 Minuten bleiben heute nur 60 Minuten, und im Kurs gibt es zwei sehr unterschiedliche Lerntempi. Was kürzt du ZUERST, damit das Lernziel erhalten bleibt?",
    cutOpts: [
      { key: "A", text: "Die wiederholende Lückenübung (Übung 1) streichen und die Sicherung straffen; Übung 2 mit Hilfekarte und den Transfer im Rollenspiel unbedingt behalten.", quality: "good", feedback: "Saubere Zielorientierung: Redundante Formübung kürzen, aber Binnendifferenzierung und Transfer als Zielnachweis schützen." },
      { key: "B", text: "Die 8 Lückensätze vollständig bearbeiten und stattdessen am Ende das Rollenspiel (Transfer) streichen.", quality: "bad", feedback: "Ohne Transfer fehlt der Nachweis, ob die Lernenden tatsächlich selbst telefonieren können." }
    ],
    checkQuestions: [
      "Passt das Verb im Transfer genau zur formulierten Kann-Beschreibung?",
      "Macht das Bewertungsraster für Sprechen/Schreiben genau diese Handlung sichtbar?",
      "Auf welches konkrete Merkmal achte ich bei der nächsten 10-Minuten-Selbstaufnahme?"
    ],
    portfolioItems: [
      { id: "pf_plan", label: "Lehrskizze (90′ + gekürzte 60′-Variante)" },
      { id: "pf_diag", label: "Diagnosebogen & Rückfragen (Woche 1)" },
      { id: "pf_phon", label: "5-Minuten-Phonetik-Aufwärmübung (Woche 16)" },
      { id: "pf_rubric", label: "Kriterienraster für Sprechen / Schreiben" },
      { id: "pf_obs", label: "Plan für die 10-Minuten-Selbstbeobachtung" }
    ],
    statuses: ["Offen", "Entworfen", "Geprobt", "Im Kurs erprobt", "Überarbeiten"]
  }
};
