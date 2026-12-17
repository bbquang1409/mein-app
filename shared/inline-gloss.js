(function () {
  const DAF_GLOSS = {
    "Akkusativ": { term: "der Akkusativ", badge: "Grammatik", de: "4. Fall im Deutschen (Wen oder was? / Wohin? bei Wechselpräpositionen).", vi: "cách 4 (tân ngữ trực tiếp / chỉ hướng đi)" },
    "Dativ": { term: "der Dativ", badge: "Grammatik", de: "3. Fall im Deutschen (Wem? / Wo? bei Wechselpräpositionen).", vi: "cách 3 (tân ngữ gián tiếp / chỉ vị trí)" },
    "Genitiv": { term: "der Genitiv", badge: "Grammatik", de: "2. Fall im Deutschen (Wessen? — Zugehörigkeit und gehobene Präpositionen).", vi: "cách 2 (sở hữu cách / giới từ C1)" },
    "Nominativ": { term: "der Nominativ", badge: "Grammatik", de: "1. Fall im Deutschen (Wer oder was? — Subjekt des Satzes).", vi: "cách 1 (chủ ngữ)" },
    "Kasus": { term: "der Kasus (-)", badge: "Grammatik", de: "Grammatischer Fall eines Nomens (Nominativ, Genitiv, Dativ, Akkusativ).", vi: "cách ngữ pháp (Nominativ, Akkusativ, Dativ, Genitiv)" },
    "Genus": { term: "das Genus (Genera)", badge: "Grammatik", de: "Grammatisches Geschlecht eines Nomens (maskulin, feminin, neutrum).", vi: "giống ngữ pháp của danh từ (der/die/das)" },
    "Deklination": { term: "die Deklination (-en)", badge: "Grammatik", de: "Beugung von Artikeln, Nomen, Pronomen und Adjektiven nach Kasus, Numerus und Genus.", vi: "biến cách (chia đuôi mạo từ, tính từ, danh từ)" },
    "Bewegungsverb": { term: "das Bewegungsverb (-en)", badge: "Grammatik", de: "Verb, das eine Ortsveränderung ausdrückt (z. B. laufen, gehen, fahren).", vi: "động từ chỉ sự chuyển động" },
    "Sprechabsicht": { term: "die Sprechabsicht (-en)", badge: "DaF · Didaktik", de: "Was eine sprechende Person mit ihrer Äußerung tatsächlich ausdrücken oder erreichen möchte.", vi: "ý định giao tiếp / điều người nói thực sự muốn diễn đạt" },
    "Flüchtigkeitsfehler": { term: "der Flüchtigkeitsfehler (-)", badge: "DaF · Diagnose", de: "Versehentlicher Fehler durch Eile oder Ablenkung, den Lernende meist selbst korrigieren können.", vi: "lỗi sơ suất do nói vội (không phải do không hiểu quy tắc)" },
    "Fehlerdiagnose": { term: "die Fehlerdiagnose (-n)", badge: "DaF · DLL 4", de: "Gezieltes Herausfinden der wahren Fehlerursache, bevor korrigiert wird.", vi: "chẩn đoán nguyên nhân gốc của lỗi trước khi sửa" },
    "Lernziel": { term: "das Lernziel (-e)", badge: "DaF · DLL 6", de: "Konkret beschriebene Fähigkeit, die Lernende am Ende der Einheit erreichen sollen.", vi: "mục tiêu đầu ra của buổi học" },
    "Lehrkraft": { term: "die Lehrkraft (-̈e)", badge: "DaF · Alltag", de: "Unterrichtende Person (geschlechtsneutrale Bezeichnung im DaF-Bereich).", vi: "giáo viên / giảng viên" },
    "Lernende": { term: "die Lernenden (Pl.)", badge: "DaF · Alltag", de: "Kursteilnehmende, die eine Sprache erlernen.", vi: "người học / học viên" },
    "Hörtext": { term: "der Hörtext (-e)", badge: "DaF · Hören", de: "Gesprochener Audio-Text als Grundlage für Hörverstehensaufgaben.", vi: "bài nghe" },
    "Lesetext": { term: "der Lesetext (-e)", badge: "DaF · Lesen", de: "Schriftlicher Text für Übungen zum Leseverstehen.", vi: "bài đọc" },
    "Transkript": { term: "das Transkript (-e)", badge: "DaF · Hören", de: "Wortgetreue Verschriftlichung einer Audioaufnahme.", vi: "bản chép lời bài nghe" },
    "Rollenspiel": { term: "das Rollenspiel (-e)", badge: "DaF · Methode", de: "Kommunikative Übungsform, bei der Lernende realistische Rollen übernehmen.", vi: "đóng vai giao tiếp theo tình huống" },
    "Lückensatz": { term: "der Lückensatz (-̈e)", badge: "DaF · Übung", de: "Satz mit fehlendem Wort oder Wortteil zum gezielten Einsetzen.", vi: "câu điền vào chỗ trống" },
    "Kriterienraster": { term: "das Kriterienraster (-)", badge: "DaF · DLL 7", de: "Tabellarische Übersicht mit klaren Maßstäben zur fairen Bewertung von Sprechen/Schreiben.", vi: "bảng tiêu chí chấm điểm minh bạch" },
    "Rückfrage": { term: "die Rückfrage (-n)", badge: "DaF · Interaktion", de: "Gezielte Nachfrage, um eine Aussage zu klären oder sicherzustellen.", vi: "câu hỏi ngược lại để làm rõ thông tin" },
    "Bauchgefühl": { term: "das Bauchgefühl", badge: "Alltag · C1", de: "Intuitive Einschätzung ohne objektive Kriterien.", vi: "cảm tính, trực giác chủ quan" },
    "Wechselpräpositionen": { term: "die Wechselpräposition (-en)", badge: "Grammatik", de: "Präpositionen (in, an, auf …), die je nach Wo/Wohin mit Dativ oder Akkusativ stehen.", vi: "giới từ hai cách (Dativ chỉ vị trí, Akkusativ chỉ hướng)" },
    "Wechselpräposition": { term: "die Wechselpräposition (-en)", badge: "Grammatik", de: "Präposition, die mit Dativ (Wo) oder Akkusativ (Wohin) verwendet wird.", vi: "giới từ hai cách" },
    "Satzglied": { term: "das Satzglied (-er)", badge: "Grammatik", de: "Ein einzelnes Wort oder eine Wortgruppe, die im Satz zusammen verschoben werden kann.", vi: "thành phần câu (đơn vị có thể di chuyển nguyên cụm)" },
    "Satzglieder": { term: "das Satzglied (-er)", badge: "Grammatik", de: "Wortgruppen, die gemeinsam eine Position im Satz besetzen.", vi: "các thành phần câu" },
    "Vorfeld": { term: "das Vorfeld", badge: "Grammatik", de: "Die Position 1 vor dem finiten Verb im deutschen Aussagesatz.", vi: "vị trí 1 trước động từ chia trong câu trần thuật" },
    "Satzklammer": { term: "die Satzklammer (-n)", badge: "Grammatik", de: "Rahmen aus finitem Verb (Pos. 2) und Verbteil am Satzende (z. B. trennbares Präfix, Partizip II).", vi: "khung động từ (động từ chia ở vị trí 2 và phần còn lại ở cuối câu)" },
    "Redeanteil": { term: "der Redeanteil (-e)", badge: "DaF · DLL 1", de: "Prozentualer Anteil der Sprechzeit von Lehrkraft und Lernenden im Unterricht.", vi: "tỷ lệ thời lượng nói của giáo viên so với học viên" },
    "Sozialformen": { term: "die Sozialform (-en)", badge: "DaF · DLL 1", de: "Organisationsform der Zusammenarbeit im Kurs: Plenum, Einzel-, Partner- oder Gruppenarbeit.", vi: "hình thức tổ chức lớp học (cả lớp, cá nhân, cặp, nhóm)" },
    "Sozialform": { term: "die Sozialform (-en)", badge: "DaF · DLL 1", de: "Art der Zusammenarbeit im Unterricht (PL, EA, PA, GA).", vi: "hình thức tổ chức lớp học" },
    "Arbeitsanweisung": { term: "die Arbeitsanweisung (-en)", badge: "DaF · DLL 1", de: "Kurze, klare Instruktion der Lehrkraft, was die Lernenden tun sollen.", vi: "lời giao nhiệm vụ / hướng dẫn hoạt động" },
    "Vormachen": { term: "das Vormachen", badge: "DaF · DLL 1", de: "Eine Aufgabe kurz modellhaft zeigen, statt sie lang zu erklären.", vi: "làm mẫu trực tiếp 1 lượt trước khi cả lớp thực hiện" },
    "Kugellager": { term: "das Kugellager", badge: "DaF · Sozialform", de: "Innen- und Außenkreis sitzen/stehen gegenüber; nach jeder Runde rotiert ein Kreis weiter.", vi: "kỹ thuật vòng tròn xoay cặp (nói lặp với nhiều bạn liên tiếp)" },
    "Klassenspaziergang": { term: "der Klassenspaziergang", badge: "DaF · Sozialform", de: "Bewegungsaktivität, bei der Lernende im Raum umhergehen und mehrere Partner befragen.", vi: "hoạt động đi dạo phỏng vấn trong lớp" },
    "Plenum": { term: "das Plenum", badge: "DaF · Sozialform", de: "Gemeinsame Arbeitsphase mit dem gesamten Kurs.", vi: "làm việc cả lớp (toàn thể)" },
    "Partnerarbeit": { term: "die Partnerarbeit (PA)", badge: "DaF · Sozialform", de: "Zusammenarbeit zu zweit, ideal für hohe Sprechanteile.", vi: "làm việc theo cặp" },
    "Einzelarbeit": { term: "die Einzelarbeit (EA)", badge: "DaF · Sozialform", de: "Selbstständiges Arbeiten jeder einzelnen Person vor dem Austausch.", vi: "làm việc cá nhân" },
    "Gruppenarbeit": { term: "die Gruppenarbeit (GA)", badge: "DaF · Sozialform", de: "Gemeinsame Bearbeitung einer Aufgabe in Kleingruppen (3–4 Personen).", vi: "làm việc nhóm 3–4 người" },
    "Binnendifferenzierung": { term: "die Binnendifferenzierung", badge: "DaF · DLL 2", de: "Anpassung von Hilfen, Tempo oder Aufgaben innerhalb derselben Lerngruppe.", vi: "phân hóa trình độ ngay trong cùng một lớp học" },
    "Heterogenität": { term: "die Heterogenität", badge: "DaF · DLL 2", de: "Unterschiedlichkeit innerhalb einer Lerngruppe (Tempo, Vorwissen, Sprachhintergrund).", vi: "sự đa dạng / chênh lệch trình độ trong lớp" },
    "Lernersprache": { term: "die Lernersprache (-n)", badge: "DaF · DLL 2", de: "Das sich laufend weiterentwickelnde Sprachsystem der Lernenden — Fehler zeigen Lernfortschritt.", vi: "ngôn ngữ trung gian của người học (đang phát triển dần)" },
    "Mehrsprachigkeit": { term: "die Mehrsprachigkeit", badge: "DaF · DLL 2", de: "Bewusster Einbezug bereits bekannter Sprachen beim Deutschlernen.", vi: "tính đa ngôn ngữ (tận dụng vốn ngôn ngữ sẵn có)" },
    "Hilfekarte": { term: "die Hilfekarte (-n)", badge: "DaF · Scaffolding", de: "Kleine Karte mit Redemitteln oder Satzanfängen als optionale Unterstützung.", vi: "thẻ trợ giúp khung câu/từ gợi ý cho nhóm cần hỗ trợ" },
    "Pufferaufgabe": { term: "die Pufferaufgabe (-n)", badge: "DaF · DLL 2", de: "Sinnvolle Zusatzaufgabe für schnellere Lernende, ohne dem Kurs vorzugreifen.", vi: "bài tập đệm cho học viên làm xong sớm" },
    "Scaffolding": { term: "das Scaffolding", badge: "DaF · Methodik", de: "Zeitlich begrenzte sprachliche Stütze, die schrittweise abgebaut wird.", vi: "giàn giáo hỗ trợ ngôn ngữ (rút dần khi học viên vững)" },
    "Wiedererkennen": { term: "das Wiedererkennen", badge: "Lernpsychologie", de: "Passives Erkennen einer bereits gesehenen Form (leichter als freier Abruf).", vi: "nhận diện lại mẫu quen khi nhìn thấy" },
    "Abruf": { term: "der Abruf", badge: "Lernpsychologie", de: "Aktives Hervorholen einer Struktur aus dem Langzeitgedächtnis ohne Vorlage.", vi: "gợi nhớ chủ động từ trí nhớ dài hạn" },
    "Kollokationen": { term: "die Kollokation (-en)", badge: "DaF · DLL 3", de: "Typische, feste Wortverbindungen (z. B. einen Termin vereinbaren/verschieben).", vi: "cụm từ kết hợp tự nhiên theo thói quen bản ngữ" },
    "Semantisierung": { term: "die Semantisierung", badge: "DaF · DLL 3", de: "Bedeutungserschließung neuer Wörter durch Bilder, Gestik, Kontext oder Gegensätze statt Übersetzung.", vi: "giải nghĩa từ mới không dịch chay (qua tranh, cử chỉ, ngữ cảnh)" },
    "Minimalpaare": { term: "das Minimalpaar (-e)", badge: "Phonetik", de: "Zwei Wörter, die sich nur in einem einzigen Laut unterscheiden (z. B. Staat – Stadt).", vi: "cặp tối thiểu (chỉ khác nhau đúng 1 âm)" },
    "Minimalpaar": { term: "das Minimalpaar (-e)", badge: "Phonetik", de: "Wortpaar mit genau einem bedeutungsunterscheidenden Laut (z. B. bieten – bitten).", vi: "cặp tối thiểu" },
    "Vokallänge": { term: "die Vokallänge", badge: "Phonetik", de: "Unterscheidung zwischen langem/gespanntem und kurzem/ungespanntem Vokal im Deutschen.", vi: "độ dài – căng của nguyên âm tiếng Đức" },
    "Wortakzent": { term: "der Wortakzent (-e)", badge: "Phonetik", de: "Die betonte Silbe innerhalb eines Wortes.", vi: "trọng âm của từ" },
    "Satzmelodie": { term: "die Satzmelodie", badge: "Phonetik", de: "Steigender oder fallender Tonverlauf am Satzende (W-Frage ↘, Ja/Nein-Frage ↗).", vi: "ngữ điệu câu" },
    "Chorsprechen": { term: "das Chorsprechen", badge: "Phonetik", de: "Gemeinsames Nachsprechen im ganzen Kurs — senkt Hemmungen bei der Aussprache.", vi: "đọc đồng thanh cả lớp" },
    "Rückwärtsaufbau": { term: "der Rückwärtsaufbau", badge: "Phonetik", de: "Schwierige Konsonantencluster vom Wortende her schrittweise aufbauen (-t → -st → kommst).", vi: "kỹ thuật ghép âm ngược từ cuối từ lên" },
    "Vorentlastung": { term: "die Vorentlastung", badge: "DaF · DLL 4/5", de: "Vorbereitung vor einem Lese- oder Hörtext (Vorwissen aktivieren, Schlüsselwörter klären).", vi: "bước giảm tải trước khi đọc/nghe (kích hoạt vốn từ, đoán chủ đề)" },
    "Globalverstehen": { term: "das Globalverstehen", badge: "DaF · Lesen/Hören", de: "Verstehen der Hauptaussage oder des Themas eines Textes ohne jedes Detail.", vi: "đọc/nghe nắm ý chính tổng quát" },
    "Detailverstehen": { term: "das Detailverstehen", badge: "DaF · Lesen/Hören", de: "Genaues Erfassen einzelner Fakten, Zahlen oder Bedingungen im Text.", vi: "đọc/nghe nắm thông tin chi tiết chính xác" },
    "Selektivverstehen": { term: "das Selektivverstehen", badge: "DaF · Lesen/Hören", de: "Gezieltes Suchen nach einer bestimmten Information (z. B. Uhrzeit, Preis).", vi: "đọc/nghe chọn lọc tìm đúng 1 thông tin cần thiết" },
    "Fehlerkorrektur": { term: "die Fehlerkorrektur", badge: "DaF · DLL 4", de: "Gezielter Umgang mit Fehlern abhängig von Lernziel und Unterrichtsphase.", vi: "sửa lỗi sư phạm (chọn thời điểm và cách sửa phù hợp)" },
    "Selbstkorrektur": { term: "die Selbstkorrektur", badge: "DaF · DLL 4", de: "Lernende erkennen und berichtigen ihren Fehler mithilfe eines kleinen Impulses selbst.", vi: "học viên tự sửa lỗi qua gợi ý nhỏ" },
    "Flüssigkeit": { term: "die Flüssigkeit", badge: "DaF · Sprechen", de: "Zusammenhängendes, möglichst stockungsfreies Sprechen im Fokus der Kommunikation.", vi: "độ trôi chảy khi nói" },
    "Operatoren": { term: "der Operator (-en)", badge: "DaF · Prüfung", de: "Schlüsselverben in Aufgabenstellungen (nennen, beschreiben, begründen, vergleichen).", vi: "động từ lệnh quy định dạng câu trả lời trong đề bài" },
    "Rückwärtsplanung": { term: "die Rückwärtsplanung", badge: "DaF · DLL 6", de: "Unterrichtsplanung vom angestrebten Zielprodukt (Transfer) rückwärts zum Einstieg.", vi: "soạn giáo án ngược từ sản phẩm đầu ra cuối buổi" },
    "Lehrskizze": { term: "die Lehrskizze (-n)", badge: "DaF · DLL 6", de: "Tabellarischer Verlaufsplan einer Unterrichtsstunde mit Phasen, Zeit, Zielen und Sozialformen.", vi: "bản phác thảo giáo án theo từng pha" },
    "Kann-Beschreibung": { term: "die Kann-Beschreibung (-en)", badge: "CEFR · DLL 6", de: "Kompetenzorientiertes Lernziel („Die Lernenden können …“), beobachtbar formuliert.", vi: "mô tả mục tiêu năng lực quan sát được (theo khung CEFR)" },
    "Einstieg": { term: "der Einstieg", badge: "Unterrichtsphase", de: "Eröffnungsphase, die Interesse weckt und Vorwissen aktiviert.", vi: "pha mở bài / dẫn nhập" },
    "Erarbeitung": { term: "die Erarbeitung", badge: "Unterrichtsphase", de: "Phase, in der neue sprachliche Mittel im Kontext entdeckt und geklärt werden.", vi: "pha khai thác / khám phá kiến thức mới" },
    "Transfer": { term: "der Transfer", badge: "Unterrichtsphase", de: "Freie Anwendung des Gelernten in einer neuen, realitätsnahen Kommunikationssituation.", vi: "pha vận dụng chuyển giao sang tình huống thật" },
    "Sicherung": { term: "die Sicherung", badge: "Unterrichtsphase", de: "Abschlussphase zum Festhalten von Ergebnissen, Feedback und Wiederholungsplanung.", vi: "pha củng cố / chốt bài" },
    "Praxiserkundungsprojekt": { term: "das Praxiserkundungsprojekt (PEP)", badge: "Goethe · DLL", de: "Kleines eigenes Unterrichtsexperiment nach dem Prinzip: eine Sache ändern, beobachten, auswerten.", vi: "dự án nhỏ tự thử nghiệm và quan sát hiệu quả ngay trên lớp" },
    "Information Gap": { term: "der Information Gap", badge: "DaF · DLL 4", de: "Informationslücke zwischen Partnern, die echtes Zuhören und Nachfragen nötig macht.", vi: "khoảng trống thông tin tạo nhu cầu giao tiếp thật" },
    "Hospitation": { term: "die Hospitation (-en)", badge: "DaF · DLL 1", de: "Gezielte Unterrichtsbeobachtung mit anschließendem kollegialem Reflexionsgespräch.", vi: "dự giờ quan sát và phản tư sư phạm" },
    "Wartezeit": { term: "die Wartezeit", badge: "DaF · DLL 1", de: "Bewusste Pause von 3–5 Sekunden nach einer Lehrerfrage, damit Lernende denken können.", vi: "thời gian chờ sau khi giáo viên đặt câu hỏi" },
    "Redemittel": { term: "das Redemittel (-)", badge: "DaF · Wortschatz", de: "Feste sprachliche Wendungen für bestimmte Kommunikationsabsichten.", vi: "mẫu câu / cụm diễn đạt theo chức năng giao tiếp" },
    "Aufgabenbewältigung": { term: "die Aufgabenbewältigung", badge: "DLL 7 · Bewertung", de: "Prüfungskriterium: Wurden alle inhaltlichen Punkte passend und vollständig umgesetzt?", vi: "tiêu chí hoàn thành yêu cầu nhiệm vụ" },
    "Kohärenz": { term: "die Kohärenz", badge: "DLL 7 · Bewertung", de: "Logischer Zusammenhang und sinnvolle Verknüpfung von Aussagen in Text oder Gespräch.", vi: "tính mạch lạc và liên kết ý" },
    "formativ": { term: "formativ (Bewertung)", badge: "DLL 7 · Evaluieren", de: "Lernbegleitendes Feedback während des Kurses zur gezielten Verbesserung (ohne Note).", vi: "đánh giá quá trình (để điều chỉnh học tập, không lấy điểm)" },
    "summativ": { term: "summativ (Bewertung)", badge: "DLL 7 · Evaluieren", de: "Abschließende Leistungsfeststellung am Ende eines Abschnitts (Test, Prüfung).", vi: "đánh giá tổng kết (kiểm tra, chấm điểm cuối giai đoạn)" },
    "Microteaching": { term: "das Microteaching", badge: "DaF · Training", de: "Kurze, fokussierte Lehrprobe eines kleinen Unterrichtsausschnitts mit direkter Reflexion.", vi: "dạy thử vi mô một đoạn ngắn để rèn phản xạ sư phạm" },
    "Vorwissen": { term: "das Vorwissen", badge: "DaF · Didaktik", de: "Bereits vorhandene Kenntnisse und Erfahrungen, an die neuer Stoff anknüpft.", vi: "kiến thức / trải nghiệm sẵn có của người học" }
  };

  const WORD_CHAR = /[A-Za-zÄÖÜäöüß-]/;
  let popEl = null;
  let arrowEl = null;
  let activeWordEl = null;
  let hideTimer = null;
  let dictMap = null;
  let matchRegex = null;
  let indexedNouns = false;

  function buildDictionary() {
    if (dictMap && (indexedNouns || !window.DLV3_NOUNS)) return dictMap;
    const map = {};
    for (const [k, v] of Object.entries(DAF_GLOSS)) {
      map[k.toLowerCase()] = v;
    }
    if (window.DL_WORTSCHATZ && Array.isArray(window.DL_WORTSCHATZ.C1)) {
      for (const ch of window.DL_WORTSCHATZ.C1) {
        for (const w of ch.words || []) {
          const clean = String(w.word || '').replace(/^(der|die|das)\s+/i, '').replace(/\s*\(.*?\)\s*/g, '').trim();
          if (clean.length >= 5 && !map[clean.toLowerCase()]) {
            map[clean.toLowerCase()] = {
              term: (w.art ? w.art + ' ' : '') + w.word,
              badge: 'C1 · Wortschatz',
              de: w.def || '',
              vi: w.vn || ''
            };
          }
        }
      }
    }
    if (Array.isArray(window.DLV3_NOUNS)) {
      indexedNouns = true;
      for (const row of window.DLV3_NOUNS) {
        const [art, word, pl, lvl, vi] = row;
        if (!word || word.length < 6 || lvl === 'A1') continue;
        const clean = String(word).trim();
        const k = clean.toLowerCase();
        if (!map[k] && !clean.includes(' ') && !clean.includes('/')) {
          map[k] = {
            term: `${art} ${clean}${pl ? ' (' + pl + ')' : ''}`,
            badge: `Nomen · ${lvl || 'B1'}`,
            de: '',
            vi: vi || ''
          };
        }
      }
    }
    dictMap = map;
    const keys = Object.keys(map).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    matchRegex = keys.length ? new RegExp(`(${keys.join('|')})`, 'gi') : null;
    return map;
  }

  function ensurePopover() {
    if (popEl) return popEl;
    popEl = document.createElement('div');
    popEl.className = 'ig-pop';
    popEl.setAttribute('role', 'dialog');
    popEl.setAttribute('aria-live', 'polite');
    popEl.innerHTML = '<div class="ig-arrow"></div><div class="ig-body"></div>';
    arrowEl = popEl.querySelector('.ig-arrow');
    document.body.appendChild(popEl);

    popEl.addEventListener('mouseenter', () => { if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; } });
    popEl.addEventListener('mouseleave', () => { scheduleHide(); });
    document.addEventListener('click', e => {
      if (!popEl.classList.contains('open')) return;
      if (popEl.contains(e.target) || (activeWordEl && activeWordEl.contains(e.target))) return;
      hide();
    });
    window.addEventListener('scroll', () => { if (popEl.classList.contains('open') && activeWordEl) position(activeWordEl); }, true);
    window.addEventListener('resize', () => { if (popEl.classList.contains('open') && activeWordEl) position(activeWordEl); });
    return popEl;
  }

  function esc(s) {
    return String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  }

  function position(anchor) {
    const pop = ensurePopover();
    const rect = anchor.getBoundingClientRect();
    const pad = 12;
    const gap = 10;
    const pw = pop.offsetWidth || 300;
    const ph = pop.offsetHeight || 130;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const place = (rect.bottom + gap + ph <= vh - pad || rect.top - gap - ph < pad) ? 'bottom' : 'top';
    const top = place === 'bottom' ? Math.min(vh - ph - pad, rect.bottom + gap) : Math.max(pad, rect.top - gap - ph);
    const center = rect.left + rect.width / 2;
    const left = Math.max(pad, Math.min(vw - pw - pad, center - pw / 2));

    pop.dataset.place = place;
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;

    const arrowX = Math.max(16, Math.min(pw - 26, center - left - 5));
    arrowEl.style.left = `${Math.round(arrowX)}px`;
  }

  function show(el) {
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
    const map = buildDictionary();
    const key = (el.dataset.ig || el.textContent || '').toLowerCase();
    const entry = map[key];
    if (!entry) return;

    if (activeWordEl && activeWordEl !== el) activeWordEl.classList.remove('ig-active');
    activeWordEl = el;
    el.classList.add('ig-active');

    const pop = ensurePopover();
    const body = pop.querySelector('.ig-body');
    const hasDe = Boolean(entry.de);
    body.innerHTML = `
      <div class="ig-head">
        <div class="ig-term">${esc(entry.term)}</div>
        <div class="ig-meta-wrap">
          <span class="ig-badge">${esc(entry.badge)}</span>
          <button type="button" class="ig-close" aria-label="Schließen">✕</button>
        </div>
      </div>
      ${hasDe ? `<p class="ig-def">${esc(entry.de)}</p>` : ''}
      ${entry.vi ? (hasDe
        ? `<button type="button" class="ig-vi-btn">Bedeutung einblenden</button><div class="ig-vi-txt" hidden>${esc(entry.vi)}</div>`
        : `<div class="ig-vi-txt" style="margin-top:0;padding-top:0;border-top:0">${esc(entry.vi)}</div>`) : ''}
    `;

    body.querySelector('.ig-close')?.addEventListener('click', e => { e.stopPropagation(); hide(); });
    const viBtn = body.querySelector('.ig-vi-btn');
    const viTxt = body.querySelector('.ig-vi-txt');
    if (viBtn && viTxt) {
      viBtn.addEventListener('click', e => {
        e.stopPropagation();
        const open = viTxt.hidden;
        viTxt.hidden = !open;
        viBtn.textContent = open ? 'Bedeutung ausblenden' : 'Bedeutung einblenden';
        position(el);
      });
    }

    pop.classList.add('open');
    position(el);
  }

  function scheduleHide() {
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(() => hide(), 180);
  }

  function hide() {
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
    if (popEl) popEl.classList.remove('open');
    if (activeWordEl) { activeWordEl.classList.remove('ig-active'); activeWordEl = null; }
  }

  function enhance(root) {
    if (!root) return;
    buildDictionary();
    if (!matchRegex) return;

    const skipTags = new Set(['SCRIPT', 'STYLE', 'INPUT', 'TEXTAREA', 'BUTTON', 'A', 'CODE', 'PRE', 'SVG', 'OPTION', 'SELECT']);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        let p = node.parentNode;
        while (p && p !== root) {
          if (skipTags.has(p.nodeName) || (p.classList && (p.classList.contains('ig-word') || p.classList.contains('ig-pop')))) {
            return NodeFilter.FILTER_REJECT;
          }
          p = p.parentNode;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    for (const textNode of nodes) {
      const text = textNode.nodeValue;
      matchRegex.lastIndex = 0;
      const hits = [];
      let m;
      while ((m = matchRegex.exec(text)) !== null) {
        const before = m.index > 0 ? text[m.index - 1] : '';
        const after = m.index + m[0].length < text.length ? text[m.index + m[0].length] : '';
        if ((before && WORD_CHAR.test(before)) || (after && WORD_CHAR.test(after))) continue;
        hits.push([m.index, m.index + m[0].length, m[0]]);
      }
      if (!hits.length) continue;

      const frag = document.createDocumentFragment();
      let last = 0;
      for (const [start, end, word] of hits) {
        if (start < last) continue;
        if (start > last) frag.appendChild(document.createTextNode(text.slice(last, start)));
        const span = document.createElement('span');
        span.className = 'ig-word';
        span.dataset.ig = word.toLowerCase();
        span.setAttribute('tabindex', '0');
        span.textContent = word;
        span.addEventListener('mouseenter', () => {
          if (window.matchMedia && window.matchMedia('(hover: hover)').matches) show(span);
        });
        span.addEventListener('mouseleave', () => {
          if (window.matchMedia && window.matchMedia('(hover: hover)').matches) scheduleHide();
        });
        span.addEventListener('click', e => {
          e.stopPropagation();
          if (activeWordEl === span && popEl?.classList.contains('open')) hide();
          else show(span);
        });
        frag.appendChild(span);
        last = end;
      }
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      textNode.parentNode.replaceChild(frag, textNode);
    }
  }

  window.INLINE_GLOSS = { enhance, hide, show };
})();
