window.DLV3_KNOWLEDGE = (function () {
  'use strict';

  /* 1. High-frequency irregular, strong, modal & mixed German verbs (A1–C1)
     Format: [infinitiv, du, er, praeteritum, perfekt, aux('h'|'s'), konj2, vi] */
  const VERBS = [
    ['sein', 'bist', 'ist', 'war', 'gewesen', 's', 'wäre', 'là / ở'],
    ['haben', 'hast', 'hat', 'hatte', 'gehabt', 'h', 'hätte', 'có'],
    ['werden', 'wirst', 'wird', 'wurde', 'geworden', 's', 'würde', 'trở thành / sẽ'],
    ['können', 'kannst', 'kann', 'konnte', 'gekonnt', 'h', 'könnte', 'có thể'],
    ['müssen', 'musst', 'muss', 'musste', 'gemusst', 'h', 'müsste', 'phải'],
    ['dürfen', 'darfst', 'darf', 'durfte', 'gedurft', 'h', 'dürfte', 'được phép'],
    ['wollen', 'willst', 'will', 'wollte', 'gewollt', 'h', 'wollte', 'muốn'],
    ['sollen', 'sollst', 'soll', 'sollte', 'gesollt', 'h', 'sollte', 'nên'],
    ['mögen', 'magst', 'mag', 'mochte', 'gemocht', 'h', 'möchte', 'thích'],
    ['wissen', 'weißt', 'weiß', 'wusste', 'gewusst', 'h', 'wüsste', 'biết'],
    ['tun', 'tust', 'tut', 'tat', 'getan', 'h', 'täte', 'làm'],
    ['gehen', 'gehst', 'geht', 'ging', 'gegangen', 's', 'ginge', 'đi'],
    ['kommen', 'kommst', 'kommt', 'kam', 'gekommen', 's', 'käme', 'đến'],
    ['fahren', 'fährst', 'fährt', 'fuhr', 'gefahren', 's', 'führe', 'lái xe / đi bằng phương tiện'],
    ['laufen', 'läufst', 'läuft', 'lief', 'gelaufen', 's', 'liefe', 'chạy / đi bộ'],
    ['fliegen', 'fliegst', 'fliegt', 'flog', 'geflogen', 's', 'flöge', 'bay'],
    ['bleiben', 'bleibst', 'bleibt', 'blieb', 'geblieben', 's', 'bliebe', 'ở lại'],
    ['fallen', 'fällst', 'fällt', 'fiel', 'gefallen', 's', 'fiele', 'ngã / rơi'],
    ['steigen', 'steigst', 'steigt', 'stieg', 'gestiegen', 's', 'stiege', 'leo / tăng lên'],
    ['sterben', 'stirbst', 'stirbt', 'starb', 'gestorben', 's', 'stürbe', 'chết'],
    ['wachsen', 'wächst', 'wächst', 'wuchs', 'gewachsen', 's', 'wüchse', 'lớn lên / tăng trưởng'],
    ['schwimmen', 'schwimmst', 'schwimmt', 'schwamm', 'geschwommen', 's', 'schwömme', 'bơi'],
    ['springen', 'springst', 'springt', 'sprang', 'gesprungen', 's', 'spränge', 'nhảy'],
    ['sinken', 'sinkst', 'sinkt', 'sank', 'gesunken', 's', 'sänke', 'chìm / giảm xuống'],
    ['verschwinden', 'verschwindest', 'verschwindet', 'verschwand', 'verschwunden', 's', 'verschwände', 'biến mất'],
    ['geschehen', 'geschiehst', 'geschieht', 'geschah', 'geschehen', 's', 'geschähe', 'xảy ra'],
    ['gelingen', 'gelingst', 'gelingt', 'gelang', 'gelungen', 's', 'gelänge', 'thành công'],
    ['essen', 'isst', 'isst', 'aß', 'gegessen', 'h', 'äße', 'ăn'],
    ['trinken', 'trinkst', 'trinkt', 'trank', 'getrunken', 'h', 'tränke', 'uống'],
    ['schlafen', 'schläfst', 'schläft', 'schlief', 'geschlafen', 'h', 'schliefe', 'ngủ'],
    ['sprechen', 'sprichst', 'spricht', 'sprach', 'gesprochen', 'h', 'spräche', 'nói'],
    ['lesen', 'liest', 'liest', 'las', 'gelesen', 'h', 'läse', 'đọc'],
    ['schreiben', 'schreibst', 'schreibt', 'schrieb', 'geschrieben', 'h', 'schriebe', 'viết'],
    ['sehen', 'siehst', 'sieht', 'sah', 'gesehen', 'h', 'sähe', 'nhìn thấy'],
    ['geben', 'gibst', 'gibt', 'gab', 'gegeben', 'h', 'gäbe', 'đưa / cho'],
    ['nehmen', 'nimmst', 'nimmt', 'nahm', 'genommen', 'h', 'nähme', 'lấy / dùng'],
    ['helfen', 'hilfst', 'hilft', 'half', 'geholfen', 'h', 'hülfe', 'giúp đỡ'],
    ['treffen', 'triffst', 'trifft', 'traf', 'getroffen', 'h', 'träfe', 'gặp gỡ'],
    ['finden', 'findest', 'findet', 'fand', 'gefunden', 'h', 'fände', 'tìm thấy'],
    ['stehen', 'stehst', 'steht', 'stand', 'gestanden', 'h', 'stünde', 'đứng'],
    ['verstehen', 'verstehst', 'versteht', 'verstand', 'verstanden', 'h', 'verstünde', 'hiểu'],
    ['sitzen', 'sitzt', 'sitzt', 'saß', 'gesessen', 'h', 'säße', 'ngồi'],
    ['liegen', 'liegst', 'liegt', 'lag', 'gelegen', 'h', 'läge', 'nằm'],
    ['hängen', 'hängst', 'hängt', 'hing', 'gehangen', 'h', 'hinge', 'treo (trạng thái)'],
    ['bringen', 'bringst', 'bringt', 'brachte', 'gebracht', 'h', 'brächte', 'mang đến'],
    ['denken', 'denkst', 'denkt', 'dachte', 'gedacht', 'h', 'dächte', 'nghĩ'],
    ['kennen', 'kennst', 'kennt', 'kannte', 'gekannt', 'h', 'kennte', 'quen biết'],
    ['nennen', 'nennst', 'nennt', 'nannte', 'genannt', 'h', 'nennte', 'gọi tên'],
    ['rennen', 'rennst', 'rennt', 'rannte', 'gerannt', 's', 'rennte', 'chạy nhanh'],
    ['brennen', 'brennst', 'brennt', 'brannte', 'gebrannt', 'h', 'brennte', 'cháy'],
    ['beginnen', 'beginnst', 'beginnt', 'begann', 'begonnen', 'h', 'begönne', 'bắt đầu'],
    ['gewinnen', 'gewinnst', 'gewinnt', 'gewann', 'gewonnen', 'h', 'gewönne', 'chiến thắng'],
    ['verlieren', 'verlierst', 'verliert', 'verlor', 'verloren', 'h', 'verlöre', 'mất / thua'],
    ['vergessen', 'vergisst', 'vergisst', 'vergaß', 'vergessen', 'h', 'vergäße', 'quên'],
    ['bekommen', 'bekommst', 'bekommt', 'bekam', 'bekommen', 'h', 'bekäme', 'nhận được'],
    ['halten', 'hältst', 'hält', 'hielt', 'gehalten', 'h', 'hielte', 'giữ / dừng'],
    ['lassen', 'lässt', 'lässt', 'ließ', 'gelassen', 'h', 'ließe', 'để / cho phép'],
    ['tragen', 'trägst', 'trägt', 'trug', 'getragen', 'h', 'trüge', 'mặc / mang vác'],
    ['waschen', 'wäschst', 'wäscht', 'wusch', 'gewaschen', 'h', 'wüsche', 'giặt / rửa'],
    ['backen', 'bäckst', 'bäckt', 'buk', 'gebacken', 'h', 'büke', 'nướng bánh'],
    ['braten', 'brätst', 'brät', 'briet', 'gebraten', 'h', 'briete', 'chiên / rán'],
    ['raten', 'rätst', 'rät', 'riet', 'geraten', 'h', 'riete', 'khuyên / đoán'],
    ['empfehlen', 'empfiehlst', 'empfiehlt', 'empfahl', 'empfohlen', 'h', 'empföhle', 'gợi ý / giới thiệu'],
    ['stehlen', 'stiehlst', 'stiehlt', 'stahl', 'gestohlen', 'h', 'stöhle', 'ăn trộm'],
    ['befehlen', 'befiehlst', 'befiehlt', 'befahl', 'befohlen', 'h', 'beföhle', 'ra lệnh'],
    ['werfen', 'wirfst', 'wirft', 'warf', 'geworfen', 'h', 'würfe', 'ném'],
    ['brechen', 'brichst', 'bricht', 'brach', 'gebrochen', 'h', 'bräche', 'làm gãy / vỡ'],
    ['versprechen', 'versprichst', 'verspricht', 'versprach', 'versprochen', 'h', 'verspräche', 'hứa'],
    ['erschrecken', 'erschrickst', 'erschrickt', 'erschrak', 'erschrocken', 's', 'erschräke', 'giật mình'],
    ['messen', 'misst', 'misst', 'maß', 'gemessen', 'h', 'mäße', 'đo lường'],
    ['treten', 'trittst', 'tritt', 'trat', 'getreten', 's', 'träte', 'bước / đạp'],
    ['rufen', 'rufst', 'ruft', 'rief', 'gerufen', 'h', 'riefe', 'gọi'],
    ['heißen', 'heißt', 'heißt', 'hieß', 'geheißen', 'h', 'hieße', 'tên là'],
    ['scheinen', 'scheinst', 'scheint', 'schien', 'geschienen', 'h', 'schiene', 'chiếu sáng / có vẻ'],
    ['schneiden', 'schneidest', 'schneidet', 'schnitt', 'geschnitten', 'h', 'schnitte', 'cắt'],
    ['leiden', 'leidest', 'leidet', 'litt', 'gelitten', 'h', 'litte', 'chịu đựng'],
    ['entscheiden', 'entscheidest', 'entscheidet', 'entschied', 'entschieden', 'h', 'entschiede', 'quyết định'],
    ['vermeiden', 'vermeidest', 'vermeidet', 'vermied', 'vermieden', 'h', 'vermiede', 'tránh né'],
    ['vergleichen', 'vergleichst', 'vergleicht', 'verglich', 'verglichen', 'h', 'vergliche', 'so sánh'],
    ['streiten', 'streitest', 'streitet', 'stritt', 'gestritten', 'h', 'stritte', 'tranh cãi'],
    ['reiten', 'reitest', 'reitet', 'ritt', 'geritten', 's', 'ritte', 'cưỡi ngựa'],
    ['leihen', 'leihst', 'leiht', 'lieh', 'geliehen', 'h', 'liehe', 'mượn / cho mượn'],
    ['verzeihen', 'verzeihst', 'verzeiht', 'verzieh', 'verziehen', 'h', 'verziehe', 'tha thứ'],
    ['schweigen', 'schweigst', 'schweigt', 'schwieg', 'geschwiegen', 'h', 'schwiege', 'im lặng'],
    ['ziehen', 'ziehst', 'zieht', 'zog', 'gezogen', 'h', 'zöge', 'kéo / chuyển nhà'],
    ['bieten', 'bietest', 'bietet', 'bot', 'geboten', 'h', 'böte', 'đề nghị / cung cấp'],
    ['verbieten', 'verbietest', 'verbietet', 'verbot', 'verboten', 'h', 'verböte', 'cấm'],
    ['schließen', 'schließt', 'schließt', 'schloss', 'geschlossen', 'h', 'schlösse', 'đóng lại'],
    ['beschließen', 'beschließt', 'beschließt', 'beschloss', 'beschlossen', 'h', 'beschlösse', 'quyết nghị'],
    ['genießen', 'genießt', 'genießt', 'genoss', 'genossen', 'h', 'genösse', 'tận hưởng'],
    ['gießen', 'gießt', 'gießt', 'goss', 'gegossen', 'h', 'gösse', 'tưới / rót'],
    ['fließen', 'fließt', 'fließt', 'floss', 'geflossen', 's', 'flösse', 'chảy'],
    ['schießen', 'schießt', 'schießt', 'schoss', 'geschossen', 'h', 'schösse', 'bắn / sút'],
    ['riechen', 'riechst', 'riecht', 'roch', 'gerochen', 'h', 'röche', 'ngửi / có mùi'],
    ['wiegen', 'wiegst', 'wiegt', 'wog', 'gewogen', 'h', 'wöge', 'cân nặng'],
    ['lügen', 'lügst', 'lügt', 'log', 'gelogen', 'h', 'löge', 'nói dối'],
    ['betrügen', 'betrügst', 'betrügt', 'betrog', 'betrogen', 'h', 'betröge', 'lừa dối'],
    ['singen', 'singst', 'singt', 'sang', 'gesungen', 'h', 'sänge', 'hát'],
    ['klingen', 'klingst', 'klingt', 'klang', 'geklungen', 'h', 'klänge', 'nghe có vẻ'],
    ['zwingen', 'zwingst', 'zwingt', 'zwang', 'gezwungen', 'h', 'zwänge', 'ép buộc'],
    ['binden', 'bindest', 'bindet', 'band', 'gebunden', 'h', 'bände', 'buộc / nối'],
    ['verbinden', 'verbindest', 'verbindet', 'verband', 'verbunden', 'h', 'verbände', 'kết nối'],
    ['bitten', 'bittest', 'bittet', 'bat', 'gebeten', 'h', 'bäte', 'nhờ / xin'],
    ['schlagen', 'schlägst', 'schlägt', 'schlug', 'geschlagen', 'h', 'schlüge', 'đánh'],
    ['vorschlagen', 'schlägst vor', 'schlägt vor', 'schlug vor', 'vorgeschlagen', 'h', 'schlüge vor', 'đề xuất'],
    ['laden', 'lädst', 'lädt', 'lud', 'geladen', 'h', 'lüde', 'tải / chất hàng'],
    ['einladen', 'lädst ein', 'lädt ein', 'lud ein', 'eingeladen', 'h', 'lüde ein', 'mời'],
    ['fangen', 'fängst', 'fängt', 'fing', 'gefangen', 'h', 'finge', 'bắt'],
    ['anfangen', 'fängst an', 'fängt an', 'fing an', 'angefangen', 'h', 'finge an', 'bắt đầu'],
    ['gefallen', 'gefällst', 'gefällt', 'gefiel', 'gefallen', 'h', 'gefiele', 'làm hài lòng'],
    ['aufstehen', 'stehst auf', 'steht auf', 'stand auf', 'aufgestanden', 's', 'stünde auf', 'thức dậy'],
    ['anrufen', 'rufst an', 'ruft an', 'rief an', 'angerufen', 'h', 'riefe an', 'gọi điện'],
    ['mitnehmen', 'nimmst mit', 'nimmt mit', 'nahm mit', 'mitgenommen', 'h', 'nähme mit', 'mang theo'],
    ['fernsehen', 'siehst fern', 'sieht fern', 'sah fern', 'ferngesehen', 'h', 'sähe fern', 'xem TV'],
    ['abfahren', 'fährst ab', 'fährt ab', 'fuhr ab', 'abgefahren', 's', 'führe ab', 'khởi hành'],
    ['ankommen', 'kommst an', 'kommt an', 'kam an', 'angekommen', 's', 'käme an', 'đến nơi'],
    ['umsteigen', 'steigst um', 'steigt um', 'stieg um', 'umgestiegen', 's', 'stiege um', 'chuyển tuyến'],
    ['aussteigen', 'steigst aus', 'steigt aus', 'stieg aus', 'ausgestiegen', 's', 'stiege aus', 'xuống xe'],
    ['einsteigen', 'steigst ein', 'steigt ein', 'stieg ein', 'eingestiegen', 's', 'stiege ein', 'lên xe'],
    ['stattfinden', 'findest statt', 'findet statt', 'fand statt', 'stattgefunden', 'h', 'fände statt', 'diễn ra'],
    ['teilnehmen', 'nimmst teil', 'nimmt teil', 'nahm teil', 'teilgenommen', 'h', 'nähme teil', 'tham gia'],
    ['beweisen', 'beweist', 'beweist', 'bewies', 'bewiesen', 'h', 'bewiese', 'chứng minh'],
    ['überweisen', 'überweist', 'überweist', 'überwies', 'überwiesen', 'h', 'überwiese', 'chuyển khoản'],
    ['erkennen', 'erkennst', 'erkennt', 'erkannte', 'erkannt', 'h', 'erkennte', 'nhận ra'],
    ['besitzen', 'besitzt', 'besitzt', 'besaß', 'besessen', 'h', 'besäße', 'sở hữu'],
    ['bestehen', 'bestehst', 'besteht', 'bestand', 'bestanden', 'h', 'bestünde', 'đỗ kỳ thi / tồn tại'],
    ['entstehen', 'entstehst', 'entsteht', 'entstand', 'entstanden', 's', 'entstünde', 'hình thành'],
    ['unterbrechen', 'unterbrichst', 'unterbricht', 'unterbrach', 'unterbrochen', 'h', 'unterbräche', 'ngắt lời / gián đoạn'],
    ['unterschreiben', 'unterschreibst', 'unterschreibt', 'unterschrieb', 'unterschrieben', 'h', 'unterschriebe', 'ký tên'],
    ['ziehen', 'ziehst', 'zieht', 'zog', 'gezogen', 'h', 'zöge', 'kéo'],
    ['umziehen', 'ziehst um', 'zieht um', 'zog um', 'umgezogen', 's', 'zöge um', 'chuyển nhà'],
    ['anziehen', 'ziehst an', 'zieht an', 'zog an', 'angezogen', 'h', 'zöge an', 'mặc vào'],
    ['ausziehen', 'ziehst aus', 'zieht aus', 'zog aus', 'ausgezogen', 'h', 'zöge aus', 'cởi ra / chuyển đi']
  ];

  const SEP_PREFIXES = ['zurück', 'zusammen', 'vorbei', 'heraus', 'herein', 'hinaus', 'hinein', 'weiter', 'wieder', 'statt', 'teil', 'fern', 'fest', 'frei', 'hoch', 'nach', 'über', 'auf', 'aus', 'bei', 'ein', 'los', 'mit', 'vor', 'weg', 'ab', 'an', 'um', 'zu'];
  const INSEP_PREFIXES = ['be', 'emp', 'ent', 'er', 'ge', 'miss', 'ver', 'zer'];

  /* 2. Suffix-based German gender deduction rules */
  const GENDER_RULES = [
    { re: /(ung|heit|keit|schaft|tion|sion|tät|ik|ei|anz|enz|ur|ie)$/i, art: 'die', ruleDe: 'Nomen auf -ung, -heit, -keit, -schaft, -tion, -tät, -ik, -ei sind fast immer feminin (die).', ruleVi: 'Danh từ đuôi -ung, -heit, -keit, -schaft, -tion, -tät, -ik, -ei hầu như luôn là giống cái (die).' },
    { re: /(chen|lein|ment|um|ma|tum)$/i, art: 'das', ruleDe: 'Nomen auf -chen, -lein, -ment, -um, -tum sind fast immer neutrum (das).', ruleVi: 'Danh từ đuôi -chen, -lein, -ment, -um, -tum hầu như luôn là giống trung (das).' },
    { re: /(ling|ismus|or|ant|ent|ist|ich|ig)$/i, art: 'der', ruleDe: 'Nomen auf -ling, -ismus, -or, -ant, -ent, -ist, -ich, -ig sind meist maskulin (der).', ruleVi: 'Danh từ đuôi -ling, -ismus, -or, -ant, -ent, -ist, -ich, -ig thường là giống đực (der).' }
  ];

  /* 3. Quick Grammar FAQ & L1 Vietnamese Confusion Cards */
  const FAQ = [
    {
      id: 'faq-wenn-als',
      triggers: ['wenn als', 'khi nao dung als', 'khi nao dung wenn', 'khac nhau wenn als', 'phan biet wenn als'],
      titleDe: 'wann / wenn / als — Unterschied',
      titleVi: 'Phân biệt wenn và als',
      bodyDe: '„als“ = einmaliges Ereignis in der Vergangenheit (Als ich 10 war…). „wenn“ = Gegenwart, Zukunft oder wiederholt in der Vergangenheit (Immer wenn ich Zeit hatte…). „wann“ = Fragewort (Wann kommst du?).',
      bodyVi: '„als“ = xảy ra 1 LẦN trong quá khứ. „wenn“ = hiện tại, tương lai hoặc LẶP LẠI nhiều lần trong quá khứ (immer wenn). „wann“ = từ để hỏi (khi nào?).',
      lessonId: 'b1-nebensatz-2'
    },
    {
      id: 'faq-nicht-kein',
      triggers: ['nicht kein', 'khi nao dung kein', 'khi nao dung nicht', 'khac nhau nicht kein', 'phan biet nicht kein', 'phu dinh'],
      titleDe: 'nicht vs. kein — Negation',
      titleVi: 'Phân biệt nicht và kein',
      bodyDe: '„kein-“ verneint Nomen mit unbestimmtem Artikel (ein/eine) oder ohne Artikel (Ich habe keine Zeit). „nicht“ verneint Verben, Adjektive und Nomen mit der/die/das/mein (Ich komme nicht. Das ist nicht mein Buch).',
      bodyVi: '„kein“ phủ định danh từ có ein/eine hoặc không mạo từ. „nicht“ phủ định động từ, tính từ hoặc danh từ đi với der/die/das/mein.',
      lessonId: 'a1-negation'
    },
    {
      id: 'faq-weil-denn-deshalb',
      triggers: ['weil denn deshalb', 'boi vi', 'vi sao', 'khac nhau weil denn', 'phan biet weil denn'],
      titleDe: 'weil · denn · deshalb — Begründung',
      titleVi: 'Phân biệt weil, denn và deshalb',
      bodyDe: '„denn“ = Position 0 (…, denn ich bin müde). „weil“ = Nebensatz, Verb am Ende (…, weil ich müde bin). „deshalb“ = Position 1 + Verb auf Position 2 (…, deshalb gehe ich schlafen).',
      bodyVi: '„denn“ ở Pos. 0 (không đổi trật tự từ); „weil“ đẩy động từ ra cuối câu; „deshalb“ (= vì vậy) đứng Pos. 1 kéo động từ ngay sau nó.',
      lessonId: 'b1-konnektoren'
    },
    {
      id: 'faq-muessen-duerfen',
      triggers: ['nicht muessen', 'nicht duerfen', 'khong can', 'khong duoc', 'cam', 'muessen duerfen'],
      titleDe: 'nicht müssen vs. nicht dürfen',
      titleVi: 'Phân biệt nicht müssen và nicht dürfen',
      bodyDe: '„nicht müssen“ = keine Pflicht (Du musst heute nicht arbeiten = không cần). „nicht dürfen“ = Verbot (Hier darf man nicht rauchen = cấm / không được phép).',
      bodyVi: '„nicht müssen“ = KHÔNG CẦN (không bắt buộc). „nicht dürfen“ = CẤM / KHÔNG ĐƯỢC PHÉP. Người Việt rất hay dùng nhầm hai cụm này!',
      lessonId: 'a1-kap07'
    },
    {
      id: 'faq-haben-sein-perfekt',
      triggers: ['haben sein perfekt', 'khi nao dung sein', 'perfekt sein', 'qua khu sein haben'],
      titleDe: 'Perfekt mit „haben“ oder „sein“?',
      titleVi: 'Khi nào Perfekt dùng „sein“ hay „haben“?',
      bodyDe: '„sein“ bei Ortswechsel (gehen, fahren, fliegen, kommen), Zustandswechsel (aufwachen, einschlafen, sterben) sowie sein, werden, bleiben, passieren. Fast alle anderen Verben (und alle reflexiven) nutzen „haben“.',
      bodyVi: 'Dùng „sein“ với động từ di chuyển từ A→B, đổi trạng thái (thức dậy, ngủ thiếp, lớn lên) và sein/bleiben/werden/passieren. Còn lại (kể cả phản thân) dùng „haben“.',
      lessonId: 'a2-zeitformen'
    },
    {
      id: 'faq-liegen-legen',
      triggers: ['liegen legen', 'stehen stellen', 'sitzen setzen', 'wo wohin', 'wechselpraepositionen'],
      titleDe: 'liegen/legen · stehen/stellen · sitzen/setzen',
      titleVi: 'Phân biệt cặp động từ tĩnh (Dativ) & động (Akkusativ)',
      bodyDe: 'Wohin? (Aktion → Akkusativ, regelmäßig): legen, stellen, setzen (Ich lege das Buch auf den Tisch). Wo? (Position → Dativ, unregelmäßig): liegen, stehen, sitzen (Das Buch liegt auf dem Tisch).',
      bodyVi: 'Đặt/để (Wohin? → Akkusativ): legen, stellen, setzen. Nằm/đứng/ngồi (Wo? → Dativ): liegen, stehen, sitzen.',
      lessonId: 'b1-wechselpraep'
    },
    {
      id: 'faq-damit-um-zu',
      triggers: ['damit um zu', 'de ma', 'muc dich', 'phan biet damit um zu'],
      titleDe: 'damit vs. um … zu (Finalsatz)',
      titleVi: 'Phân biệt damit và um … zu',
      bodyDe: 'Gleiches Subjekt → meistens „um … zu“ (Ich lerne Deutsch, um in Deutschland zu studieren). Verschiedene Subjekte → IMMER „damit“ (Ich erkläre es langsam, damit du es verstehst).',
      bodyVi: 'Cùng chủ ngữ → ưu tiên „um … zu“. Khác chủ ngữ → BẮT BUỘC dùng „damit“.',
      lessonId: 'b1-nebensatz-2'
    },
    {
      id: 'faq-obwohl-trotzdem',
      triggers: ['obwohl trotzdem', 'mac du', 'tuy nhien', 'phan biet obwohl trotzdem'],
      titleDe: 'obwohl vs. trotzdem',
      titleVi: 'Phân biệt obwohl và trotzdem',
      bodyDe: '„obwohl“ = Nebensatz, Verb am Ende (Obwohl es regnet, gehe ich spazieren). „trotzdem“ = Hauptsatz, Position 1 + Verb (Es regnet, trotzdem gehe ich spazieren).',
      bodyVi: '„obwohl“ (= mặc dù) đẩy động từ ra cuối câu; „trotzdem“ (= tuy nhiên) đứng đầu câu chính và kéo động từ lên ngay vị trí 2.',
      lessonId: 'b1-konnektoren'
    },
    {
      id: 'faq-doch',
      triggers: ['doch', 'khi nao dung doch', 'ja nein doch'],
      titleDe: 'Wann antwortet man mit „Doch“?',
      titleVi: 'Khi nào trả lời bằng „Doch“?',
      bodyDe: 'Immer wenn jemand eine NEGATIVE Frage stellt (Kommst du nicht? / Hast du kein Auto?) und du positiv widersprechen willst: „Doch, ich komme!“',
      bodyVi: 'Khi câu hỏi có phủ định (nicht/kein) mà bạn muốn khẳng định ngược lại (Có chứ!), dùng „Doch!“ thay vì „Ja“.',
      lessonId: 'a1-kap11'
    },
    {
      id: 'faq-kennen-wissen',
      triggers: ['kennen wissen', 'koennen wissen', 'phan biet kennen wissen', 'biet'],
      titleDe: 'kennen vs. wissen vs. können',
      titleVi: 'Phân biệt kennen, wissen và können',
      bodyDe: '„kennen“ + Nomen/Person (Ich kenne Berlin / deinen Bruder). „wissen“ + Information/Nebensatz (Ich weiß, wo er wohnt). „können“ + Fähigkeit/Sprache (Ich kann Deutsch / schwimmen).',
      bodyVi: '„kennen“ = quen biết người/nơi chốn/danh từ; „wissen“ = biết thông tin/sự thật (đi với dass/w-Frage); „können“ = biết làm kỹ năng/ngôn ngữ.',
      lessonId: 'a1-kap03'
    },
    {
      id: 'faq-passiv',
      triggers: ['vorgangspassiv zustandspassiv', 'cau bi dong', 'passiv werden sein'],
      titleDe: 'Vorgangspassiv vs. Zustandspassiv',
      titleVi: 'Phân biệt bị động hành động & bị động trạng thái',
      bodyDe: 'Vorgangspassiv (Aktion läuft): werden + Partizip II (Die Tür wird geöffnet). Zustandspassiv (Ergebnis): sein + Partizip II (Die Tür ist geöffnet).',
      bodyVi: 'Đang được làm (hành động): werden + Partizip II. Đã ở trạng thái kết quả: sein + Partizip II.',
      lessonId: 'b1-passiv'
    },
    {
      id: 'faq-tekamolo',
      triggers: ['tekamolo', 'thu tu trang ngu', 'vi tri thoi gian noi chon'],
      titleDe: 'TeKaMoLo — Reihenfolge der Angaben',
      titleVi: 'Quy tắc trật tự trạng ngữ TeKaMoLo',
      bodyDe: 'Temporal (Wann?) → Kausal (Warum?) → Modal (Wie?) → Lokal (Wo/Wohin?). Beispiel: Ich fahre heute (Te) wegen der Arbeit (Ka) mit dem Zug (Mo) nach Berlin (Lo).',
      bodyVi: 'Thời gian (Te) → Nguyên nhân (Ka) → Cách thức (Mo) → Nơi chốn (Lo).',
      lessonId: 'b1-tekamolo'
    }
  ];

  /* 4. Expanded Vietnamese → German concept map */
  const VI_MAP = {
    'chia dong tu': ['konjugation', 'praesens', 'verb'],
    'hien tai': ['praesens', 'konjugation'],
    'qua khu': ['perfekt', 'praeteritum', 'zeitformen'],
    'tuong lai': ['futur', 'zeitformen'],
    'bi dong': ['passiv', 'vorgangspassiv', 'zustandspassiv'],
    'gia dinh': ['konjunktiv'],
    'cau gian tiep': ['indirekte rede', 'konjunktiv 1'],
    'menh lenh': ['imperativ'],
    'dong tu khuyet thieu': ['modalverben'],
    'dong tu tach': ['trennbare verben', 'praefix'],
    'bien am': ['vokalwechsel'],
    'cau hoi': ['w-fragen', 'ja nein fragen'],
    'trat tu tu': ['position 2', 'satzbau', 'tekamolo'],
    'dao ngu': ['position 2', 'inversion'],
    'lien tu': ['konnektoren', 'position 0', 'nebensatz'],
    'menh de phu': ['nebensatz', 'weil', 'dass', 'obwohl', 'wenn', 'als'],
    'menh de quan he': ['relativsatz'],
    'mao tu': ['artikel', 'nomen'],
    'so nhieu': ['plural'],
    'cach 1': ['nominativ'],
    'cach 2': ['genitiv'],
    'cach 3': ['dativ'],
    'cach 4': ['akkusativ'],
    'phu dinh': ['negation', 'nicht', 'kein'],
    'so dem': ['zahlen'],
    'so thu tu': ['zahlen', 'ordinalzahlen'],
    'dai tu': ['personalpronomen', 'possessivartikel', 'reflexivpronomen'],
    'so huu': ['possessivartikel', 'genitiv'],
    'phan than': ['reflexivpronomen', 'reflexiv'],
    'gioi tu': ['praepositionen', 'wechselpraepositionen', 'verben mit praeposition'],
    'tinh tu': ['adjektiv', 'adjektive', 'adjektivdeklination'],
    'so sanh': ['komparativ', 'superlativ', 'adjektiv'],
    'phan tu': ['partizip', 'modales partizip'],
    'danh tu hoa': ['nominalisierung', 'verbalisierung', 'wortbildung'],
    'cum danh dong tu': ['nomen-verb-verbindungen', 'funktionsverbgefuege'],
    'mau cau': ['redemittel'],
    'thanh ngu': ['redewendungen'],
    'bieu do': ['grafik beschreiben'],
    'suy doan': ['subjektive modalverben'],
    'tieu tu': ['modalpartikeln']
  };

  function normDe(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/đ/g, 'd')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ß/g, 'ss')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* Conjugate regular German verb algorithmically */
  function conjugateRegular(inf) {
    const clean = inf.toLowerCase().trim();
    if (!/(en|eln|ern)$/.test(clean) || clean.length < 4) return null;

    let sep = '';
    let base = clean;
    for (let i = 0; i < SEP_PREFIXES.length; i++) {
      const p = SEP_PREFIXES[i];
      if (clean.startsWith(p) && clean.length - p.length >= 4 && !INSEP_PREFIXES.includes(clean.slice(0, 2))) {
        sep = p;
        base = clean.slice(p.length);
        break;
      }
    }
    let isInsep = false;
    if (!sep) {
      for (let i = 0; i < INSEP_PREFIXES.length; i++) {
        if (clean.startsWith(INSEP_PREFIXES[i]) && clean.length - INSEP_PREFIXES[i].length >= 4) {
          isInsep = true;
          break;
        }
      }
    }
    const isIeren = /ieren$/.test(base);
    const stem = base.endsWith('eln') || base.endsWith('ern') ? base.slice(0, -1) : base.slice(0, -2);
    const needsE = /(t|d|chn|ffn|gn|tm|dm)$/.test(stem);
    const sEnd = /(s|ß|ss|z|x|tz)$/.test(stem);

    const ich = (base.endsWith('eln') ? stem.slice(0, -2) + 'le' : stem + 'e') + (sep ? ' ' + sep : '');
    const du = stem + (needsE ? 'est' : (sEnd ? 't' : 'st')) + (sep ? ' ' + sep : '');
    const er = stem + (needsE ? 'et' : 't') + (sep ? ' ' + sep : '');
    const ihr = stem + (needsE ? 'et' : 't') + (sep ? ' ' + sep : '');
    const praet = stem + (needsE ? 'ete' : 'te') + (sep ? ' ' + sep : '');
    const partCore = stem + (needsE ? 'et' : 't');
    const perf = sep
      ? (sep + 'ge' + partCore)
      : ((isInsep || isIeren) ? partCore : ('ge' + partCore));

    return {
      inf: clean,
      ich: ich,
      du: du,
      er: er,
      wir: base + (sep ? ' ' + sep : ''),
      ihr: ihr,
      praet: praet,
      perf: 'hat ' + perf,
      k2: 'würde ' + clean,
      vi: '',
      isIrregular: false
    };
  }

  /* Lookup verb by infinitive OR any conjugated form (e.g. ging, gegessen, weiß) */
  function lookupVerb(query) {
    const q = String(query || '').toLowerCase().trim();
    if (!q || q.length < 2) return null;
    const qn = normDe(q);

    for (let i = 0; i < VERBS.length; i++) {
      const v = VERBS[i];
      const forms = [v[0], v[1], v[2], v[3], v[4], v[6]];
      if (forms.some(f => f.toLowerCase() === q || normDe(f) === qn)) {
        const inf = v[0];
        const auxWord = v[5] === 's' ? 'ist' : 'hat';
        let ichForm = inf === 'sein' ? 'bin'
          : inf === 'wissen' ? 'weiß'
          : ['können', 'müssen', 'dürfen', 'wollen', 'sollen', 'mögen'].includes(inf) ? v[2]
          : (inf.endsWith('en') ? inf.slice(0, -2) + 'e' : inf.slice(0, -1) + 'e');
        const ihrForm = inf === 'sein' ? 'seid'
          : (v[2].includes(' ') ? (inf.slice(v[2].split(' ')[1].length, -2) + 't ' + v[2].split(' ')[1]) : (inf.slice(0, -2) + (/(t|d)$/.test(inf.slice(0, -2)) ? 'et' : 't')));
        if (v[2].includes(' ')) {
          const pref = v[2].split(' ')[1];
          const root = inf.slice(pref.length);
          ichForm = (root.endsWith('en') ? root.slice(0, -2) + 'e' : root) + ' ' + pref;
        }
        return {
          inf: inf,
          ich: ichForm,
          du: v[1],
          er: v[2],
          wir: v[2].includes(' ') ? (inf.slice(v[2].split(' ')[1].length) + ' ' + v[2].split(' ')[1]) : inf,
          ihr: ihrForm,
          praet: v[3],
          perf: auxWord + ' ' + v[4],
          k2: v[6],
          vi: v[7],
          isIrregular: true
        };
      }
    }
    return conjugateRegular(q);
  }

  /* Lookup German noun (from extracted A1–C1 lexicon + gender suffix rules) */
  function lookupNoun(query) {
    const raw = String(query || '').trim().replace(/^(der|die|das)\s+/i, '');
    if (!raw || raw.length < 2) return null;
    const qLow = raw.toLowerCase();
    const qNorm = normDe(raw);
    const list = window.DLV3_NOUNS || [];

    let exact = null;
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      if (it[1].toLowerCase() === qLow || normDe(it[1]) === qNorm) {
        exact = it;
        break;
      }
    }

    let suffixRule = null;
    for (let i = 0; i < GENDER_RULES.length; i++) {
      if (GENDER_RULES[i].re.test(exact ? exact[1] : raw)) {
        suffixRule = GENDER_RULES[i];
        break;
      }
    }

    if (exact) {
      return {
        art: exact[0],
        word: exact[1],
        plural: exact[2] || '',
        level: exact[3] || '',
        vi: exact[4] || '',
        ruleDe: suffixRule && suffixRule.art === exact[0] ? suffixRule.ruleDe : '',
        ruleVi: suffixRule && suffixRule.art === exact[0] ? suffixRule.ruleVi : '',
        source: 'lexicon'
      };
    }

    if (suffixRule && /^[a-zäöüß-]+$/i.test(raw)) {
      const cap = raw.charAt(0).toUpperCase() + raw.slice(1);
      return {
        art: suffixRule.art,
        word: cap,
        plural: '',
        level: '',
        vi: '',
        ruleDe: suffixRule.ruleDe,
        ruleVi: suffixRule.ruleVi,
        source: 'rule'
      };
    }
    return null;
  }

  function matchFaq(query) {
    const qn = normDe(query);
    if (!qn || qn.length < 3) return null;
    let best = null;
    let bestScore = 0;
    const qTokens = qn.split(/\s+/).filter(w => w.length >= 2);
    for (let i = 0; i < FAQ.length; i++) {
      const f = FAQ[i];
      let sc = 0;
      for (let j = 0; j < f.triggers.length; j++) {
        const tr = f.triggers[j];
        if (qn === tr) sc = Math.max(sc, 100);
        else if (qn.includes(tr)) sc = Math.max(sc, 80);
        else {
          const tWords = tr.split(/\s+/);
          const overlap = tWords.filter(w => qTokens.includes(w)).length;
          if (overlap >= 2 || (tWords.length === 1 && overlap === 1)) {
            sc = Math.max(sc, Math.round((overlap / Math.max(tWords.length, 1)) * 70));
          }
        }
      }
      if (sc > bestScore) { bestScore = sc; best = f; }
    }
    return bestScore >= 55 ? best : null;
  }

  return {
    VERBS: VERBS,
    FAQ: FAQ,
    VI_MAP: VI_MAP,
    normDe: normDe,
    lookupVerb: lookupVerb,
    lookupNoun: lookupNoun,
    matchFaq: matchFaq
  };
})();
