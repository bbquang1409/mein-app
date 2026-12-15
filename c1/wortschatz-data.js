// Wortschatz-Kartendeck (Leitner-System) — ausgelagert für schnelleres Parsen der index.html
  var DECK = [
    {
      id: "rw001", type: "redewendung", lemma: "einen Vogel haben",
      stilebene: "ugs.", box: 1,
      bildhinweis: "Vogel im Kopf",
      beispiel: "Du hast wohl einen Vogel, bei diesem Wetter joggen zu gehen!",
      stufe1: {
        frage: "Welche Bedeutung hat die Redewendung?",
        optionen: ["sehr müde sein", "völlig frei sein wollen", "verrückt sein", "gerne früh aufstehen"],
        korrekt: 2
      },
      stufe2: { satz: "Du hast wohl einen ___, hier ohne Jacke rauszugehen bei dem Wetter!", loesung: "vogel" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „einen Vogel haben“ über eine Situation aus Ihrem Alltag." }
    },
    {
      id: "wt001", type: "wort", lemma: "sagen → C1",
      stilebene: "neutral", box: 1,
      leiter: { B1: "sagen", B2: "äußern, betonen", C1: "zum Ausdruck bringen, sich dahingehend äußern" },
      beispiel: "Der Minister äußerte sich dahingehend, dass eine Reform notwendig sei.",
      stufe1: {
        frage: "Welche C1-Variante passt am besten zu „sagen“ in einem formellen Kontext?",
        optionen: ["zum Ausdruck bringen", "quatschen", "erzählen", "reden"],
        korrekt: 0
      },
      stufe2: { satz: "Die Studie ___ zum Ausdruck, dass sich die Lage verschlechtert hat.", loesung: "bringt" },
      stufe3: { prompt: "Formulieren Sie einen Satz, in dem Sie „zum Ausdruck bringen“ statt „sagen“ verwenden." }
    },
    {
      id: "fv001", type: "funktionsverb", lemma: "Rücksicht nehmen auf",
      stilebene: "geh.", box: 1,
      beispiel: "Man sollte im Straßenverkehr stets Rücksicht auf ältere Menschen nehmen.",
      stufe1: {
        frage: "„Rücksicht nehmen auf“ bedeutet am ehesten:",
        optionen: ["etwas ignorieren", "etwas berücksichtigen", "etwas ablehnen", "etwas beschleunigen"],
        korrekt: 1
      },
      stufe2: { satz: "Bei der Planung wurde keine ___ auf die Anwohner genommen.", loesung: "rücksicht" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „Rücksicht nehmen auf“ zum Thema Arbeit oder Familie." }
    },
    {
      id: "wt002", type: "wort", lemma: "groß → C1",
      stilebene: "neutral", box: 1,
      leiter: { B1: "groß", B2: "beträchtlich", C1: "immens, gravierend" },
      beispiel: "Die Auswirkungen des Klimawandels sind bereits jetzt gravierend.",
      stufe1: {
        frage: "Welches Wort passt für „groß“ in einem sehr formellen/akademischen Text?",
        optionen: ["riesig", "gravierend", "mega", "dick"],
        korrekt: 1
      },
      stufe2: { satz: "Die Folgen dieser Entscheidung sind ___, das heißt sehr gravierend.", loesung: "immens" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „gravierend“ über ein gesellschaftliches Thema." }
    },
    {
      id: "rw002", type: "redewendung", lemma: "die Kirche im Dorf lassen",
      stilebene: "ugs.", box: 1,
      bildhinweis: "eine Kirche bleibt im Dorf stehen, nichts wird übertrieben",
      beispiel: "Ein Fehler, ja — aber lass uns die Kirche im Dorf lassen, so schlimm war es nicht.",
      stufe1: {
        frage: "Welche Bedeutung hat die Redewendung?",
        optionen: ["etwas übertreiben", "realistisch/maßvoll bleiben", "religiös sein", "sich verstecken"],
        korrekt: 1
      },
      stufe2: { satz: "Lass uns die ___ im Dorf lassen, das Problem ist nicht so groß.", loesung: "kirche" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „die Kirche im Dorf lassen“ in einer Diskussion." }
    },
    {
      id: "fv002", type: "funktionsverb", lemma: "in Gang setzen",
      stilebene: "geh.", box: 1,
      beispiel: "Die Regierung hat ein umfangreiches Reformprogramm in Gang gesetzt.",
      stufe1: {
        frage: "„in Gang setzen“ bedeutet am ehesten:",
        optionen: ["etwas beenden", "etwas starten/einleiten", "etwas verlangsamen", "etwas verbieten"],
        korrekt: 1
      },
      stufe2: { satz: "Die neue Direktorin hat sofort mehrere Veränderungen in Gang ___.", loesung: "gesetzt" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „in Gang setzen“ über ein Projekt oder eine Reform." }
    },
    {
      id: "fv003", type: "funktionsverb", lemma: "zur Verfügung stellen",
      stilebene: "geh.", box: 1,
      beispiel: "Die Universität stellt allen Studierenden kostenloses WLAN zur Verfügung.",
      stufe1: {
        frage: "„jemandem etwas zur Verfügung stellen“ bedeutet:",
        optionen: ["etwas wegnehmen", "etwas anbieten/bereitstellen", "etwas verstecken", "etwas verkaufen"],
        korrekt: 1
      },
      stufe2: { satz: "Der Arbeitgeber stellt allen Mitarbeitenden einen Laptop zur ___.", loesung: "verfügung" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „zur Verfügung stellen“ zum Thema Arbeit oder Bildung." }
    },
    {
      id: "fv004", type: "funktionsverb", lemma: "in Frage stellen",
      stilebene: "geh.", box: 1,
      beispiel: "Viele Experten stellen die Wirksamkeit dieser Maßnahme in Frage.",
      stufe1: {
        frage: "„etwas in Frage stellen“ bedeutet:",
        optionen: ["etwas bezweifeln/kritisch hinterfragen", "etwas bestätigen", "etwas ignorieren", "etwas loben"],
        korrekt: 0
      },
      stufe2: { satz: "Die Studie stellt die bisherige Annahme grundlegend in ___.", loesung: "frage" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „in Frage stellen“ über ein aktuelles Thema." }
    },
    {
      id: "fv005", type: "funktionsverb", lemma: "Einfluss nehmen auf",
      stilebene: "geh.", box: 1,
      beispiel: "Soziale Medien nehmen zunehmend Einfluss auf die politische Meinungsbildung.",
      stufe1: {
        frage: "„Einfluss nehmen auf“ bedeutet:",
        optionen: ["etwas beeinflussen", "etwas ignorieren", "etwas zerstören", "etwas kopieren"],
        korrekt: 0
      },
      stufe2: { satz: "Eltern nehmen großen ___ auf die Entwicklung ihrer Kinder.", loesung: "einfluss" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „Einfluss nehmen auf“ zum Thema Erziehung oder Medien." }
    },
    {
      id: "fv006", type: "funktionsverb", lemma: "Wert legen auf",
      stilebene: "geh.", box: 1,
      beispiel: "Unser Unternehmen legt großen Wert auf Nachhaltigkeit.",
      stufe1: {
        frage: "„Wert legen auf etwas“ bedeutet:",
        optionen: ["etwas nicht mögen", "etwas wichtig finden", "etwas verkaufen", "etwas messen"],
        korrekt: 1
      },
      stufe2: { satz: "Die Firma legt viel ___ auf eine ausgewogene Work-Life-Balance.", loesung: "wert" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „Wert legen auf“ über Ihre eigenen Prioritäten." }
    },
    {
      id: "fv007", type: "funktionsverb", lemma: "in Anspruch nehmen",
      stilebene: "geh.", box: 1,
      beispiel: "Viele Familien nehmen staatliche Unterstützung in Anspruch.",
      stufe1: {
        frage: "„etwas in Anspruch nehmen“ bedeutet:",
        optionen: ["etwas ablehnen", "etwas nutzen/beanspruchen", "etwas verschenken", "etwas bezahlen"],
        korrekt: 1
      },
      stufe2: { satz: "Sie hat ihren gesetzlichen Urlaubsanspruch vollständig in ___ genommen.", loesung: "anspruch" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „in Anspruch nehmen“ über eine Dienstleistung." }
    },
    {
      id: "fv008", type: "funktionsverb", lemma: "Bezug nehmen auf",
      stilebene: "geh.", box: 1,
      beispiel: "In seiner Rede nahm der Minister Bezug auf die aktuelle Wirtschaftslage.",
      stufe1: {
        frage: "„Bezug nehmen auf“ bedeutet:",
        optionen: ["sich auf etwas beziehen/erwähnen", "etwas ignorieren", "etwas kritisieren", "etwas beweisen"],
        korrekt: 0
      },
      stufe2: { satz: "Der Artikel nimmt direkt ___ auf die neue Studie.", loesung: "bezug" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „Bezug nehmen auf“ in einer formellen E-Mail." }
    },
    {
      id: "fv009", type: "funktionsverb", lemma: "in Kraft treten",
      stilebene: "geh.", box: 1,
      beispiel: "Das neue Gesetz tritt am 1. Januar in Kraft.",
      stufe1: {
        frage: "„in Kraft treten“ bedeutet:",
        optionen: ["gültig werden", "abgeschafft werden", "diskutiert werden", "verschoben werden"],
        korrekt: 0
      },
      stufe2: { satz: "Die Regelung ist bereits seit letztem Monat in ___ getreten.", loesung: "kraft" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „in Kraft treten“ über eine Regel oder ein Gesetz." }
    },
    {
      id: "fv010", type: "funktionsverb", lemma: "zum Ausdruck bringen",
      stilebene: "geh.", box: 1,
      beispiel: "Mit dieser Geste wollte sie ihre Dankbarkeit zum Ausdruck bringen.",
      stufe1: {
        frage: "„etwas zum Ausdruck bringen“ bedeutet:",
        optionen: ["etwas verstecken", "etwas ausdrücken/zeigen", "etwas vergessen", "etwas messen"],
        korrekt: 1
      },
      stufe2: { satz: "Die Umfrage bringt deutlich zum ___, dass viele unzufrieden sind.", loesung: "ausdruck" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „zum Ausdruck bringen“ über eine Meinung oder ein Gefühl." }
    },
    {
      id: "fv011", type: "funktionsverb", lemma: "Rücksicht nehmen auf",
      stilebene: "geh.", box: 1,
      beispiel: "Man sollte beim Feiern auch Rücksicht auf die Nachbarn nehmen.",
      stufe1: {
        frage: "„Rücksicht nehmen auf“ bedeutet:",
        optionen: ["etwas berücksichtigen/rücksichtsvoll sein", "etwas ignorieren", "etwas fordern", "etwas kritisieren"],
        korrekt: 0
      },
      stufe2: { satz: "Er nimmt bei seinen Entscheidungen selten ___ auf andere.", loesung: "rücksicht" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „Rücksicht nehmen auf“ zum Thema Zusammenleben." }
    },
    {
      id: "fv012", type: "funktionsverb", lemma: "zur Sprache bringen",
      stilebene: "geh.", box: 1,
      beispiel: "In der Sitzung wurde das Problem endlich zur Sprache gebracht.",
      stufe1: {
        frage: "„etwas zur Sprache bringen“ bedeutet:",
        optionen: ["etwas verschweigen", "etwas ansprechen/thematisieren", "etwas übersetzen", "etwas beenden"],
        korrekt: 1
      },
      stufe2: { satz: "Der Vorsitzende brachte das Thema Gehaltserhöhung zur ___.", loesung: "sprache" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „zur Sprache bringen“ über ein Thema in einer Besprechung." }
    },
    {
      id: "fv013", type: "funktionsverb", lemma: "in Betracht ziehen",
      stilebene: "geh.", box: 1,
      beispiel: "Die Firma zieht in Betracht, neue Standorte zu eröffnen.",
      stufe1: {
        frage: "„etwas in Betracht ziehen“ bedeutet:",
        optionen: ["etwas ablehnen", "etwas erwägen/überlegen", "etwas bezahlen", "etwas vergessen"],
        korrekt: 1
      },
      stufe2: { satz: "Wir sollten alle Möglichkeiten in ___ ziehen, bevor wir entscheiden.", loesung: "betracht" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „in Betracht ziehen“ über eine Entscheidung." }
    },
    {
      id: "fv014", type: "funktionsverb", lemma: "Stellung nehmen zu",
      stilebene: "geh.", box: 1,
      beispiel: "Der Politiker wollte zu den Vorwürfen keine Stellung nehmen.",
      stufe1: {
        frage: "„zu etwas Stellung nehmen“ bedeutet:",
        optionen: ["etwas verstecken", "seine Meinung dazu äußern", "etwas bezahlen", "etwas messen"],
        korrekt: 1
      },
      stufe2: { satz: "In ihrem Brief nimmt sie ausführlich ___ zu der Kritik.", loesung: "stellung" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „Stellung nehmen zu“ über ein kontroverses Thema." }
    },
    {
      id: "fv015", type: "funktionsverb", lemma: "Kritik üben an",
      stilebene: "geh.", box: 1,
      beispiel: "Umweltverbände üben scharfe Kritik an der Regierungspolitik.",
      stufe1: {
        frage: "„Kritik üben an etwas“ bedeutet:",
        optionen: ["etwas loben", "etwas kritisieren", "etwas erklären", "etwas unterstützen"],
        korrekt: 1
      },
      stufe2: { satz: "Der Bericht übt deutliche ___ an den bisherigen Maßnahmen.", loesung: "kritik" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „Kritik üben an“ über ein gesellschaftliches Thema." }
    },
    {
      id: "fv016", type: "funktionsverb", lemma: "zur Verantwortung ziehen",
      stilebene: "geh.", box: 1,
      beispiel: "Die Verantwortlichen sollen für den Skandal zur Verantwortung gezogen werden.",
      stufe1: {
        frage: "„jemanden zur Verantwortung ziehen“ bedeutet:",
        optionen: ["jemanden belohnen", "jemanden zur Rechenschaft ziehen", "jemanden entlassen", "jemanden ignorieren"],
        korrekt: 1
      },
      stufe2: { satz: "Der Konzern wurde für den Umweltschaden zur ___ gezogen.", loesung: "verantwortung" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „zur Verantwortung ziehen“ über einen Skandal oder Fehler." }
    },
    {
      id: "fv017", type: "funktionsverb", lemma: "unter Beweis stellen",
      stilebene: "geh.", box: 1,
      beispiel: "Mit dem Projekt stellte das Team seine Kompetenz unter Beweis.",
      stufe1: {
        frage: "„etwas unter Beweis stellen“ bedeutet:",
        optionen: ["etwas beweisen/zeigen", "etwas verstecken", "etwas anzweifeln", "etwas vergessen"],
        korrekt: 0
      },
      stufe2: { satz: "Sie stellte ihre Fähigkeiten mehrfach unter ___.", loesung: "beweis" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „unter Beweis stellen“ über eine Leistung." }
    },
    {
      id: "fv018", type: "funktionsverb", lemma: "Maßnahmen ergreifen",
      stilebene: "geh.", box: 1,
      beispiel: "Die Regierung hat wichtige Maßnahmen ergriffen, um die Krise zu bewältigen.",
      stufe1: {
        frage: "„Maßnahmen ergreifen“ bedeutet:",
        optionen: ["handeln/etwas tun", "abwarten", "diskutieren", "ablehnen"],
        korrekt: 0
      },
      stufe2: { satz: "Die Schule ergriff sofort ___ gegen das Mobbing.", loesung: "maßnahmen" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „Maßnahmen ergreifen“ über ein Problem und seine Lösung." }
    },
    {
      id: "fv019", type: "funktionsverb", lemma: "zum Abschluss bringen",
      stilebene: "geh.", box: 1,
      beispiel: "Nach drei Jahren konnte sie ihr Studium erfolgreich zum Abschluss bringen.",
      stufe1: {
        frage: "„etwas zum Abschluss bringen“ bedeutet:",
        optionen: ["etwas beginnen", "etwas beenden/abschließen", "etwas unterbrechen", "etwas wiederholen"],
        korrekt: 1
      },
      stufe2: { satz: "Das Team konnte das Projekt pünktlich zum ___ bringen.", loesung: "abschluss" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „zum Abschluss bringen“ über ein Projekt oder eine Ausbildung." }
    },
    {
      id: "fv020", type: "funktionsverb", lemma: "Druck ausüben auf",
      stilebene: "geh.", box: 1,
      beispiel: "Die Opposition übt zunehmend Druck auf die Regierung aus.",
      stufe1: {
        frage: "„Druck ausüben auf jemanden“ bedeutet:",
        optionen: ["jemanden unterstützen", "jemanden unter Druck setzen", "jemanden loben", "jemanden ignorieren"],
        korrekt: 1
      },
      stufe2: { satz: "Die Eltern üben oft unbewusst ___ auf ihre Kinder aus.", loesung: "druck" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „Druck ausüben auf“ über Familie oder Arbeit." }
    },
    {
      id: "fv021", type: "funktionsverb", lemma: "Gebrauch machen von",
      stilebene: "geh.", box: 1,
      beispiel: "Nur wenige Bürger machen von ihrem Wahlrecht Gebrauch.",
      stufe1: {
        frage: "„von etwas Gebrauch machen“ bedeutet:",
        optionen: ["etwas nutzen", "etwas verkaufen", "etwas verbieten", "etwas vergessen"],
        korrekt: 0
      },
      stufe2: { satz: "Sie machte von ihrem Recht auf Widerspruch ___.", loesung: "gebrauch" },
      stufe3: { prompt: "Schreiben Sie einen Satz mit „Gebrauch machen von“ über ein Recht oder eine Möglichkeit." }
    }
  ];

