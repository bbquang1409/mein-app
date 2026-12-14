// Methodik 3.0 · Dữ liệu 18 tuần chuẩn Goethe DLL 1–7 + Laute(r) bitte!
window.METHODIK_DAYS = [
  ["Chẩn đoán", "Thử nghĩ đến một lỗi hoặc vướng mắc trên lớp. Có hai cách nào giải thích cùng một biểu hiện đó?", "Chẩn đoán bắt đầu từ hành vi quan sát được. Giữ nguyên tình huống, đổi đúng một điều kiện để tách hai giả thuyết. Nếu chưa có lớp thật, ghi rõ đây là dự đoán.", "Hai giả thuyết khác nhau", "Có phép thử phân biệt được chúng"],
  ["Đặt mục tiêu", "Hôm qua Quang đã loại trừ nguyên nhân nào? Dựa vào bằng chứng nào?", "Viết Kann-Beschreibung theo mẫu “Trong …, học viên tự … với …”. Thêm tiêu chí quan sát được; tránh viết chung chung như “hiểu bài”.", "Có bối cảnh và hành động cụ thể", "Chỉ rõ mức hỗ trợ được phép"],
  ["Tạo đối chứng", "Nếu chỉ đưa một ví dụ đúng, học viên có thể đoán theo dấu hiệu thừa nào?", "Đặt hai trường hợp chỉ khác đúng điểm quyết định nghĩa cạnh nhau rồi đảo thứ tự. Nếu người học chỉ nhớ vị trí trái–phải, việc đảo thứ tự sẽ làm lộ điều đó.", "Có cặp ví dụ và lời giải rõ ràng", "Giải thích được đúng điểm khác biệt"],
  ["Thiết kế học liệu", "Bỏ bớt một dòng giải thích hôm qua, học viên còn tự làm được gì?", "Chỉ đưa tín hiệu cần thiết trước lượt thử (không lộ đáp án bằng màu hay nhãn). Sau lượt đoán mới mở từ khóa, quy tắc hoặc transcript. Kiểm tra hiển thị trên điện thoại.", "Có lượt tự thử trước gợi ý", "Không dựa vào mẹo màu sắc"],
  ["Dạy thử", "Không nhìn ghi chú, hãy nói câu giao việc đầu tiên trong 10 giây.", "Microteaching thu nhỏ một đoạn dạy để quan sát phản ứng. Ghi lại câu giao việc thực tế, rút gọn bớt một câu thừa rồi thử lại. Nếu tự diễn tập, ghi rõ giới hạn.", "Có lời giao việc thực tế ngắn gọn", "Có điều chỉnh ở lần thử thứ hai"],
  ["Phản hồi & Sửa lỗi", "Lỗi nào hôm qua làm người nghe hiểu sai việc? Lỗi nào vẫn hiểu được?", "Phân loại lỗi theo hậu quả giao tiếp. Cho gợi ý nhỏ để người học tự sửa trước khi lộ mẫu. Đổi dữ liệu ở lượt thử kế tiếp để tránh lặp theo trí nhớ ngắn hạn.", "Hai loại lỗi nhận phản hồi khác nhau", "Có lượt thử lại với dữ liệu mới"],
  ["Kiểm tra chuyển giao", "Che tài liệu và kể lại quyết định sư phạm khó nhất trong tuần. Khi nào nó không phù hợp?", "Đổi ngữ cảnh/đồ vật nhưng giữ nguyên năng lực cần đo. So sánh kết quả tự làm với có nhắc và hẹn đo lại sau 7 ngày. Không ghi số liệu giả.", "Có tình huống mới không gợi ý", "Có dữ liệu hoặc lịch đo cụ thể"]
];

window.METHODIK_REFS = {
  DLL1: ["Goethe · DLL 1 (Lehrkompetenz & Unterrichtsgestaltung)", "https://www.goethe.de/prj/for/de/onl/dll-modular/dll_1.html", "Xem mục tiêu DLL 1 về vai trò giáo viên, quản trị lớp học, Redeanteil và dự án quan sát lớp PEP."],
  DLL2: ["Goethe · DLL 2 (Wie lernt man Deutsch?)", "https://www.goethe.de/prj/for/de/onl/dll-modular/dll_2.html", "Tìm hiểu cách người học xây dựng Lernersprache, yếu tố đa ngôn ngữ và phân hóa trình độ (Binnendifferenzierung)."],
  DLL3: ["Goethe · DLL 3 (Deutsch als fremde Sprache)", "https://www.goethe.de/prj/for/de/onl/dll-modular/dll_3.html", "Đọc cách tiếp cận ngữ pháp, từ vựng và ngữ âm theo góc nhìn giao tiếp của DaF."],
  DLL4: ["Goethe · DLL 4 (Aufgaben, Übungen, Interaktion)", "https://www.goethe.de/prj/for/de/onl/dll-modular/dll_4.html", "Phân biệt thao tác luyện hình thức (Übung) với nhiệm vụ có người nhận thực sự (Aufgabe)."],
  DLL5: ["Goethe · DLL 5 (Lehr- und Lernmedien)", "https://www.goethe.de/prj/for/de/onl/dll-modular/dll_5.html", "Cách đánh giá, chọn lọc và biến tấu bài tập trong giáo trình (Netzwerk neu, Miteinander) cho sát lớp mình."],
  DLL6: ["Goethe · DLL 6 (Unterrichtsplanung, mục 2.2–2.3)", "https://www.goethe.de/resources/files/pdf217/dll6_schnupperkapitel3.pdf", "Xem mục lục bản đọc thử DLL 6. Chọn một câu hỏi lập kế hoạch giờ dạy rồi trả lời cho lớp mình."],
  DLL7: ["Goethe · DLL 7 (Prüfen, Testen, Evaluieren)", "https://www.goethe.de/prj/for/de/onl/dll-modular/dll_7.html", "Tìm hiểu đánh giá quá trình vs tổng kết và nguyên tắc xây dựng tiêu chí chấm chuẩn Goethe."],
  LAUT: ["Goethe-Institut Vietnam · Laute(r) bitte! (Phonetik VN–DE)", "https://www.goethe.de/ins/vn/de/spr/unt/kum/lau.html", "Tài liệu ngữ âm thiết kế riêng cho người học Việt Nam: nguyên âm dài/ngắn, phụ âm cuối, trọng âm và ngữ điệu."],
  DS: ["Goethe-Institut · Cổng giáo viên Deutschstunde", "https://www.goethe.de/prj/dst/de/index.html", "Kho giáo án, ý tưởng hoạt động lớp học và tài liệu bổ trợ miễn phí của Viện Goethe."],
  IES: ["IES · Organizing Instruction", "https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf", "Tìm phần spacing, quizzing hoặc graphics. Chọn một khuyến nghị và ghi điều cần điều chỉnh khi dạy DaF."],
  JOB: ["Goethe · Deutsch am Arbeitsplatz", "https://www.goethe.de/de/m/spr/ueb/daa/all.html", "Chọn một hoạt động giao tiếp công việc gần ngành Ausbildung của lớp, ghi cụm từ học viên cần tự nói."],
  POD: ["Goethe · Ankommen in der Berufswelt", "https://www.goethe.de/prj/mwd/de/idl/pod.html", "Nghe một đoạn ngắn tập 5 về Nhung. Ghi một chi tiết trước khi mở Skript."],
  CEFR: ["Hội đồng châu Âu · CEFR Companion Volume", "https://www.coe.int/en/web/education/-/common-european-framework-of-reference-for-languages-learning-teaching-assessment-14", "Tìm mục tương tác (Interaktion) và chuyển một mô tả năng lực thành hành động cụ thể trong ca làm."],
  BAMF: ["BAMF · Azubi-BSK (tr. 13–14)", "https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Berufsbezsprachf-ESF-BAMF/BSK-Rundschreiben/2023/231121-traegerrundschreiben-10-23-anl-1.pdf?__blob=publicationFile&v=7", "Chọn một loại văn bản ở trường nghề (Berichtsheft, bảng ca). Phân biệt phần cần đọc và phần cần viết."]
};

window.METHODIK_WEEKS = [
  {
    id: 0, dll: "DLL 3 · A2 · Chẩn đoán lỗi", title: "Wo hay Wohin?",
    hook: "Cùng một người chạy, cùng một công viên. Vì sao học viên cứ thấy chuyển động là chọn Akkusativ?",
    examples: ["Ich laufe im Park.", "Ich laufe in den Park."],
    theory: "Với giới từ chỉ không gian như in, cần nhìn đường đi so với ranh giới chứ không dựa vào mẹo “có chuyển động là Akkusativ”. Ở câu đầu, toàn bộ việc chạy diễn ra bên trong công viên (Wo → Dativ). Ở câu sau, người chạy vượt qua ranh giới từ ngoài vào trong (Wohin → Akkusativ). Hãy tách bước đọc cảnh khỏi bước chia mạo từ dem/den để biết cần sửa đúng chỗ nào.",
    merksatz: "Chuyển động không quyết định cách — ranh giới không gian (trong vùng vs vượt ranh giới) mới quyết định.",
    product: "Phiếu phân biệt lỗi hiểu cảnh và lỗi biến cách", ref: "DLL6", img: "./assets/img/w01.jpg",
    scene: ["Trong công viên (Wo)", "Từ ngoài vào (Wohin)", "Ich laufe im Park.", "Ich laufe in den Park.", "Toàn bộ đường chạy nằm gọn trong ranh giới công viên.", "Điểm xuất phát ở ngoài, đường chạy vượt qua cổng vào bên trong."],
    tasks: [
      "Vẽ hai đường chạy và ghi cách học viên có thể hiểu sai từng đường.",
      "Soạn một câu kiểm tra bằng cử chỉ và một câu yêu cầu phát ngôn.",
      "Đổi công viên thành nhà kho. Dùng im Lager và ins Lager trong hai câu có gehen.",
      "Phác hai trạng thái cùng góc nhìn. Đánh dấu ranh giới và bỏ nhãn Wo/Wohin.",
      "Dạy thử 90 giây bằng một hộp và đồng xu. Ghi lại lúc Quang phải giải thích thay vì hỏi.",
      "Thiết kế hai nhánh phản hồi cho người chọn sai đường và người chọn sai Artikel.",
      "Thử với im Hof và in den Hof. Chốt phiếu chẩn đoán cùng một câu chưa có gợi ý."
    ]
  },
  {
    id: 1, dll: "DLL 2 · A1 · Trí nhớ & Spacing", title: "Nhớ được sau một tuần",
    hook: "Hôm qua cả lớp đọc trôi chảy. Hôm nay hỏi giờ bắt đầu ca lại im lặng.",
    examples: ["Wann fängst du an?", "Ich fange um sieben an."],
    theory: "Đọc lại chỉ kiểm tra khả năng nhận ra mẫu quen (Wiedererkennen). Gợi nhớ chủ động (Abruf) đòi hỏi học viên tự gọi ra cả hai phần của động từ tách anfangen. Hãy cho thử trước khi đưa mẫu, tách lỗi đọc giờ khỏi lỗi quên tiền tố an, và hẹn gọi lại ở ngữ cảnh mới sau 1 – 3 – 7 buổi.",
    merksatz: "Nhận ra mẫu khi nhìn bảng chưa phải là đã nhớ — chỉ lượt tự tạo câu sau độ trễ mới là bằng chứng nhớ.",
    product: "Bộ thẻ ôn ca làm việc theo lịch 1–3–7", ref: "IES", img: "./assets/img/w02.jpg",
    scene: ["Xem thẻ ca mới", "Lật kiểm tra", "06:45 · Bắt đầu ca", "Ich fange um Viertel vor sieben an.", "Tự nói trọn câu trước khi lật thẻ, không hiện khung động từ.", "Kiểm tra riêng phần giờ và phần động từ tách fange … an."],
    tasks: [
      "Viết ba câu hỏi về ca sáng, ca tối và giờ về. Che đáp án và tự thử.",
      "Đặt lịch ba lần hỏi với giờ khác nhau, dự đoán chỗ cần nhắc.",
      "Tạo cặp anfangen và aufhören với một lịch mới.",
      "Thiết kế thẻ chỉ có đồng hồ, sau đó lần lượt lộ âm đầu và câu đầy đủ.",
      "Dạy thử với thẻ 06:45. Đếm số gợi ý trước khi người học nói trọn câu.",
      "Viết logic hiện lại thẻ nếu thiếu an nhưng giờ đúng.",
      "Tạo lượt ôn tuần sau với lịch Chủ nhật. Ghi tiêu chí nhớ độc lập."
    ]
  },
  {
    id: 2, dll: "DLL 3 · A1 · Wortschatz (Chunks)", title: "Dạy từ theo cụm",
    hook: "Học viên biết Termin là cuộc hẹn nhưng không biết nói gì khi cần đổi lịch.",
    examples: ["Ich habe einen Termin.", "Kann ich den Termin verschieben?"],
    theory: "Học từ rời khiến học viên hiểu nghĩa nhưng bất lực khi giao tiếp. Hãy dạy theo cụm hành động (Kollokationen / Chunks): einen Termin vereinbaren (đặt), verschieben (dời), absagen (hủy). Giữ nguyên danh từ và chỉ đổi động từ để người học nghe rõ ý định thay đổi, rồi kiểm tra bằng hành động trên lịch.",
    merksatz: "Đừng dạy danh từ đứng một mình — hãy dạy cả cụm “động từ + danh từ” gắn với hành động người nghe phải làm.",
    product: "Ba thẻ hội thoại đặt, dời và hủy hẹn", ref: "JOB", img: "./assets/img/w03.jpg",
    scene: ["Hủy lịch (absagen)", "Dời lịch (verschieben)", "den Termin absagen", "den Termin verschieben", "Lịch thứ Hai bị xóa hẳn, không hẹn ngày thay thế.", "Cuộc hẹn được chuyển từ thứ Hai sang thứ Tư và hai bên chốt giờ mới."],
    tasks: [
      "Liệt kê ba cụm với Termin và điều người nghe cần làm.",
      "Viết đầu ra tối thiểu cho một cuộc gọi A1 có lịch trước mặt.",
      "Soạn ba tin nhắn chỉ khác ý định. Cho đáp án hành động.",
      "Vẽ lịch trước và sau khi dời hẹn, giữ kín động từ.",
      "Thử vai lễ tân từ chối lịch đầu tiên. Ghi câu giúp người gọi tiếp tục.",
      "Làm thẻ phản hồi cho trường hợp hủy đúng lịch nhưng chưa đặt lại.",
      "Đổi sang lịch hẹn ở trường nghề. Hoàn thiện ba thẻ và đáp án."
    ]
  },
  {
    id: 3, dll: "DLL 3 · A1 · Satzbau (V2)", title: "Động từ đứng ở đâu?",
    hook: "Học viên nói “Morgen ich arbeite”. Em thiếu quy tắc hay đang đếm từng từ?",
    examples: ["Ich arbeite morgen.", "Am Montag arbeite ich."],
    theory: "Trong câu trần thuật chính kiểu V2, vị trí thứ hai được tính theo thành phần câu (Satzglied), không phải số từ. Cụm Am nächsten Montag gồm ba từ nhưng chỉ chiếm một ô (Vorfeld). Hãy cho học viên di chuyển cả cụm trên một thẻ giấy, khóa động từ chia ở ô 2, và tách riêng câu hỏi Có/Không (V1) để tránh lẫn.",
    merksatz: "Vị trí số 2 trong tiếng Đức là vị trí của thành phần (Satzglied), không phải đếm từng từ rời.",
    product: "Bộ thẻ di chuyển thành phần câu", ref: "DLL3", img: "./assets/img/w04.jpg",
    scene: ["Chủ ngữ đứng đầu", "Đưa thời gian lên đầu", "Ich arbeite am Montag.", "Am Montag arbeite ich.", "Chủ ngữ chiếm vị trí 1, động từ chia ở vị trí 2.", "Cả cụm Am Montag chiếm vị trí 1; động từ chia giữ nguyên vị trí 2, ich lùi ra sau."],
    tasks: [
      "Ghi hai cách giải thích lỗi Morgen ich arbeite và cách phân biệt.",
      "Viết yêu cầu đổi trọng tâm câu mà không nói từ “đảo ngữ”.",
      "Làm ba cặp với heute, nach der Pause và um sieben Uhr.",
      "Phác thẻ di chuyển nguyên cụm. Giữ khoảng cách rõ giữa các thành phần.",
      "Dạy thử bằng giấy. Ghi lúc học viên tự sửa vị trí ich.",
      "Viết gợi ý cho lỗi tách am khỏi Montag và lỗi động từ đứng vị trí thứ ba.",
      "Thử câu Nach dem Unterricht fahre ich nach Hause. Chốt bộ thẻ."
    ]
  },
  {
    id: 4, dll: "DLL 5 · A2 · Visualisierung", title: "Hình nào thực sự giúp học?",
    hook: "Một căn bếp đẹp, năm nhãn, ba mũi tên. Học viên nhìn đâu để phân biệt legen và liegen?",
    examples: ["Ich lege das Tuch auf den Tisch.", "Das Tuch liegt auf dem Tisch."],
    theory: "Hình minh họa hiệu quả giữ cố định vật thể, mặt bàn và góc nhìn — chỉ thay đổi đúng biến cần học: bàn tay đang đặt xuống (hành động, legen) vs khăn nằm yên (trạng thái, liegen). Đưa chữ và nhãn sau lượt đoán để kiểm tra xem học viên thực sự đọc quan hệ không gian hay chỉ đọc chữ.",
    merksatz: "Hình đẹp nhiều chi tiết thừa dễ gây nhiễu; cặp hình tối giản đổi đúng một biến mới tạo ra sự đối chiếu.",
    product: "Storyboard hai trạng thái và bản không nhãn", ref: "IES", img: "./assets/img/w05.jpg",
    scene: ["Đang đặt (legen)", "Đã nằm yên (liegen)", "Ich lege das Tuch auf den Tisch.", "Das Tuch liegt auf dem Tisch.", "Bàn tay đang đưa khăn xuống mặt bàn → hành động (Wohin + Akk).", "Khăn đã nằm yên trên cùng mặt bàn → trạng thái (Wo + Dat)."],
    tasks: [
      "Ghi ba chi tiết thừa trong một hình Grammatik đang dùng.",
      "Định nghĩa phản ứng cần thấy khi tắt chữ.",
      "Soạn cặp stellen và stehen với eine Flasche.",
      "Vẽ hai khung liên tiếp, chỉ rõ thứ tự xuất hiện của tay, vật và lời.",
      "Dạy bằng hai hình không chữ. Ghi điều người học nhìn đầu tiên nếu có dữ liệu.",
      "Viết quy tắc hiển thị trên màn hình hẹp, thêm mô tả bằng lời không lộ đáp án.",
      "Chuyển sang hộp trên kệ. Chốt storyboard và cách kiểm tra bỏ nhãn."
    ]
  },
  {
    id: 5, dll: "DLL 4 · A2 · Interaktion", title: "Từ bài điền đến nhiệm vụ",
    hook: "Hai bạn đọc cùng một lịch và diễn lại hội thoại. Vì sao chẳng ai cần nghe bạn kia?",
    examples: ["Kannst du meine Schicht übernehmen?", "Am Dienstag kann ich erst ab zwölf."],
    theory: "Khi cả hai nhìn chung một trang sách, hội thoại chỉ là đọc diễn cảm. Nguyên tắc Information Gap (khoảng trống thông tin) trong DLL 4 yêu cầu mỗi bên nắm một nửa dữ liệu riêng và có ràng buộc khác nhau. Kết quả nhiệm vụ phải kiểm chứng được: hai người tự ghi lịch cuối rồi đối chiếu xem có khớp không.",
    merksatz: "Không có khoảng trống thông tin thì không có nhu cầu nghe thật sự — đó chỉ là đọc to hội thoại.",
    product: "Hai phiếu vai đổi ca và lịch kết quả", ref: "DLL4", img: "./assets/img/w06.jpg",
    scene: ["Chỉ thấy lịch A", "Đối chiếu lịch B", "A · Rảnh 08:00 – 12:00", "B · Rảnh 10:00 – 14:00 → Chốt 10–12h", "Mỗi người chỉ biết phần của mình nên buộc phải hỏi thật.", "Hai bản lịch cuối khớp đúng khung 10–12h chứng tỏ hai bên đã nghe hiểu nhau."],
    tasks: [
      "Gạch những thông tin cả hai vai đang biết thừa.",
      "Viết điều kiện ca đổi hợp lệ và một trường hợp bất khả thi.",
      "Tạo lịch A và B có đúng một lựa chọn chung. Tự giải.",
      "Chia màn hình thành hai lượt xem riêng có nút che lịch.",
      "Đóng vai B đổi ý giữa chừng. Soạn câu hỏi xác nhận.",
      "Viết phản hồi riêng cho lệch giờ và lệch người trực.",
      "Chuyển sang thống nhất giờ nhận hàng. Lưu hai phiếu cùng lời giải."
    ]
  },
  {
    id: 6, dll: "DLL 4 · A2 · Hören & Aussprache", title: "Nghe để làm đúng",
    hook: "Người giao việc đổi giờ ngay giữa câu. Học viên nghe được một con số rồi dừng xử lý.",
    examples: ["Um vierzehn Uhr … nein, erst um zwanzig vor drei.", "Also um 14:40 Uhr, richtig?"],
    theory: "Trong giao tiếp thật, thông tin hay bị đính chính ngay giữa câu (nein, Entschuldigung, doch). Hãy tách lượt nghe 1 (tìm hành động/ý chính — Globalverstehen) khỏi lượt nghe 2 (chốt số liệu cuối cùng — Detailverstehen). Chỉ mở transcript sau lượt tự thử để tránh biến bài nghe thành bài đọc.",
    merksatz: "Luôn tách nghe ý chính khỏi nghe chi tiết, và chỉ mở transcript sau khi học viên đã chốt dự đoán.",
    product: "Kịch bản nghe hai lượt có sửa thông tin", ref: "POD", img: "./assets/img/w07.jpg",
    scene: ["Lượt nghe đầu", "Nghe phần đính chính", "Um vierzehn Uhr …", "… nein, erst um zwanzig vor drei (14:40).", "Học viên dễ dừng xử lý ngay sau con số đầu tiên.", "Từ khóa “nein” báo hiệu phải cập nhật giờ và nhắc lại xác nhận."],
    tasks: [
      "Viết một chỉ dẫn có đổi số phòng và một đáp án gây nhiễu.",
      "Soạn hai câu hỏi nghe tách ý chính và chi tiết.",
      "Đọc cho đồng nghiệp cặp fünfzehn và fünfzig trong hai câu. Đánh dấu trọng âm.",
      "Vẽ thứ tự mở âm thanh thật, lựa chọn, transcript và lượt nghe lại.",
      "Tự đọc hoặc nhờ bạn đọc chỉ dẫn đổi giờ. Ghi rõ nếu chỉ diễn tập.",
      "Thiết kế phản hồi khi chọn giờ đầu. Cho nghe lại đúng đoạn cần chú ý.",
      "Đổi sang số lượng thùng hàng. Chốt kịch bản, lời giải và bước xác nhận."
    ]
  },
  {
    id: 7, dll: "DLL 4 · B1 · Sprechen (Interaktion)", title: "Khi cuộc gọi đổi hướng",
    hook: "Học viên thuộc đoạn báo trễ nhưng đứng hình khi trưởng ca hỏi thêm.",
    examples: ["Mein Zug fällt aus.", "Wann schaffen Sie es denn?", "Gegen acht. Ich melde mich, falls es später wird."],
    theory: "Học thuộc hội thoại cố định dễ sụp đổ khi đối phương hỏi ngoài kịch bản. Theo CEFR Companion Volume, tương tác thật cần chiến lược ứng phó (Nachfragen, Umformulieren, Zusagen): xin nhắc lại, báo chưa chắc chắn và hẹn thời điểm cập nhật. Đánh giá hiệu quả giao tiếp trước khi sửa cấu trúc câu.",
    merksatz: "Năng lực nói không phải đọc trôi chảy kịch bản thuộc lòng, mà là xoay xở được khi đối thoại đổi hướng.",
    product: "Kịch bản gọi điện ba nhánh", ref: "CEFR", img: "./assets/img/w08.jpg",
    scene: ["Báo sự cố", "Biến cố bất ngờ", "Mein Zug fällt aus.", "Wann schaffen Sie es denn?", "Người nhận đã biết lý do nhưng chưa đủ thông tin điều phối ca.", "Học viên cần đưa giờ dự kiến hoặc cam kết gọi lại sau 10 phút."],
    tasks: [
      "Chép một hội thoại học thuộc và đánh dấu điểm dễ bị ngắt.",
      "Đặt hai tiêu chí cho cuộc gọi báo trễ thành công.",
      "Viết ba câu hỏi bất ngờ và hai chiến lược xin làm rõ.",
      "Thiết kế thẻ chỉ hiện ý định của trưởng ca sau lượt nói đầu.",
      "Diễn hai vai không nhìn lời mẫu. Ghi câu giúp nối lại hội thoại.",
      "Viết phản hồi cho lời giải thích đúng ngữ pháp nhưng thiếu cam kết.",
      "Chuyển sang thiếu người trực. Hoàn chỉnh ba nhánh và điều kiện kết thúc."
    ]
  },
  {
    id: 8, dll: "DLL 4 · B1 · Fehlerkorrektur", title: "Sửa lỗi đúng lúc",
    hook: "Học viên vừa báo được sự cố nhưng nói “weil ich habe den Bus verpasst”. Có nên ngắt ngay?",
    examples: ["Ich komme später, weil ich den Bus verpasst habe."],
    theory: "Trong DLL 4, sửa lỗi phụ thuộc vào mục tiêu pha học và hậu quả giao tiếp. Nếu lỗi làm người nghe hành động sai (nhầm 15 thành 50 thùng), làm rõ ngay. Nếu đang luyện độ trôi chảy (Flüssigkeit) và ý đã rõ, ghi chú lại rồi gợi học viên tự sửa (Selbstkorrektur) sau lượt nói, sau đó cho thử lại với câu mới.",
    merksatz: "Lỗi làm sai việc → sửa ngay. Lỗi hình thức trong pha nói trôi chảy → ghi lại, gợi tự sửa sau lượt nói.",
    product: "Bảng quyết định sửa ngay hay sửa sau", ref: "DLL4", img: "./assets/img/w09.jpg",
    scene: ["Lỗi gây sai việc", "Lỗi hình thức câu", "Fünfzehn oder fünfzig?", "…, weil ich den Bus verpasst habe.", "Nhầm số lượng làm sai đơn hàng → phải dừng hỏi xác nhận ngay.", "Ý đã rõ → giữ mạch nói, sau đó gợi vị trí động từ để học viên tự sửa."],
    tasks: [
      "Phân loại ba lỗi gần đây theo hậu quả, bỏ tên học viên.",
      "Viết mục tiêu riêng cho lượt nói tự do và lượt nói chính xác.",
      "Soạn ba mức gợi ý để người học tự đưa habe về cuối.",
      "Phác phản hồi chỉ làm nổi cụm cần sửa sau lần thử đầu.",
      "Dạy thử một lượt sửa gián tiếp và một lượt gợi tự sửa. Ghi câu tiếp theo.",
      "Thiết kế lần thử mới với weil der Bus zu spät gekommen ist.",
      "Chọn hai lỗi giờ và trật tự từ, chốt bảng quyết định kèm câu sửa."
    ]
  },
  {
    id: 9, dll: "DLL 4 · B1 · Lesen & Schreiben", title: "Đọc đề ở Berufsschule",
    hook: "Học viên biết từng danh từ nhưng trả lời một từ khi đề yêu cầu giải thích.",
    examples: ["Nennen Sie zwei Gründe.", "Begründen Sie Ihre Entscheidung."],
    theory: "Nhiều học viên mất điểm ở trường nghề không phải vì thiếu từ chuyên môn mà vì bỏ qua động từ lệnh (Operatoren): nennen (liệt kê), beschreiben (mô tả), begründen (nêu lý do), vergleichen (so sánh). Hãy dùng cùng một bảng dữ liệu và đổi động từ lệnh để học viên thấy rõ dạng câu trả lời phải đổi theo.",
    merksatz: "Đọc đề bắt đầu từ động từ lệnh (Operator) và số lượng ý, không phải đọc lan man từng từ chuyên môn.",
    product: "Phiếu đọc đề và mẫu ghi công việc", ref: "BAMF", img: "./assets/img/w10.jpg",
    scene: ["Đề yêu cầu Nennen", "Đề yêu cầu Begründen", "Nennen Sie den Anbieter.", "Begründen Sie Ihre Wahl.", "Chỉ cần nêu đúng tên nhà cung cấp (có thể ngắn gọn).", "Phải nối quyết định với căn cứ rõ ràng bằng weil/deshalb."],
    tasks: [
      "Lập bảng hai đơn vị giao hàng có giá và ngày khác nhau.",
      "Viết ba yêu cầu khác nhau cho cùng bảng. Xác định dạng đáp án.",
      "Tạo mẫu trả lời cho nennen, beschreiben và begründen.",
      "Đánh dấu động từ yêu cầu, số lượng ý và dữ kiện cần đọc.",
      "Đọc một đáp án thiếu lý do. Soạn câu hỏi giúp học viên bổ sung.",
      "Thiết kế bài nhật ký thực hành ba dòng có việc làm, trình tự và kết quả.",
      "Đổi sang bảng ca. Hoàn thiện phiếu và đáp án, ghi rõ đây là mẫu luyện tập."
    ]
  },
  {
    id: 10, dll: "DLL 6 · A1–B1 · Rückwärtsplanung", title: "Soạn ngược từ đầu ra",
    hook: "Một tiết 90 phút hết giờ ngay sau phần giải thích. Hoạt động nào phải được giữ lại?",
    examples: ["Darf ich hier parken?", "Sie dürfen hier nur kurz halten.", "Dann suche ich einen Parkplatz."],
    theory: "Theo DLL 6 (Backward Design / Rückwärtsplanung), không soạn bài từ trang đầu sách đi xuống mà chốt tình huống đầu ra (Transfer) ở 15 phút cuối trước. Mọi bước phía trước phải phục vụ trực tiếp đầu ra đó. Khi thiếu giờ, cắt bớt lượt luyện lặp lại, tuyệt đối giữ phần vận dụng độc lập cuối buổi.",
    merksatz: "Chốt sản phẩm 15 phút cuối trước rồi mới thiết kế đường dẫn — thiếu giờ thì cắt luyện lặp, giữ Transfer.",
    product: "Giáo án 90 phút và phương án rút ngắn 60 phút", ref: "DLL6", img: "./assets/img/w11.jpg",
    scene: ["Tiết 90 phút chuẩn", "Phương án rút gọn 60 phút", "15 + 30 + 30 + 15 phút", "10 + 15 + 20 + 15 phút", "Mở bài, luyện mẫu, giao tiếp có hỗ trợ và 15 phút vận dụng độc lập.", "Rút gọn phần luyện mẫu, vẫn giữ nguyên 15 phút kiểm tra vận dụng cuối."],
    tasks: [
      "Chọn một nội quy nơi làm việc và dự đoán hai cách hiểu sai.",
      "Viết ba đầu ra tăng dần từ hỏi phép A1 đến thương lượng B1.",
      "Thiết kế bài cuối trước, rồi chọn đúng hai bước chuẩn bị.",
      "Vẽ sơ đồ thời lượng 90 phút có phần dự phòng và lượt tự nói.",
      "Dạy thử đoạn giao nhiệm vụ. Ghi nguyên văn lời giáo viên và rút gọn.",
      "Chuyển một hoạt động sang DL. Ghi rõ phần cần bạn nói cùng.",
      "Chốt giáo án gồm phút, mục tiêu, hoạt động, học liệu, đánh giá và bản 60 phút."
    ]
  },
  {
    id: 11, dll: "DLL 1 · A1–B1 · PEP (Praxiserkundung)", title: "Kiểm định một bài DL",
    hook: "Điểm bài tập tăng sau khi thêm hình. Hình giúp hiểu hay chỉ làm lộ đáp án?",
    examples: ["Die Kiste steht im Flur.", "Stellen Sie die Kiste bitte in den Flur."],
    theory: "Triết lý cốt lõi của Goethe DLL là Praxiserkundungsprojekt (PEP): giữ nguyên mục tiêu, chỉ thay đúng một yếu tố thiết kế, đo trước – sau và kiểm tra lại trên cảnh mới không nhãn sau 7 ngày. Tách rõ kiểm thử kỹ thuật khỏi dữ liệu học tập thực tế, và luôn ghi nhận giới hạn của cỡ mẫu nhỏ.",
    merksatz: "Đổi một biến, đo lại trên cảnh mới không gợi ý sau 7 ngày — điểm tức thì chưa chứng minh hiểu sâu.",
    product: "Hồ sơ PEP trước/sau và quyết định triển khai", ref: "DLL1", img: "./assets/img/w12.jpg",
    scene: ["Ngay sau bài (có gợi ý)", "Cảnh mới sau 7 ngày", "8 / 10 · Có màu/nhắc", "5 / 10 · Không nhắc", "Điểm cao ngay lập tức có thể chỉ phản ánh trí nhớ ngắn hạn hoặc dấu hiệu màu.", "Tỷ lệ tự nói đúng ở đồ vật mới sau 1 tuần mới cho thấy mức chuyển giao thật."],
    tasks: [
      "Chọn lại một bài tuần 1 và mô tả lỗi quan sát được hoặc giả thuyết.",
      "Chọn một chỉ số chính và một chỉ số phụ. Viết cách đếm trước khi thử.",
      "Tạo hai bộ cảnh tương đương khác đồ vật và cùng độ khó.",
      "Phác bản sửa chỉ thay một yếu tố. Liệt kê dấu hiệu vô tình lộ đáp án.",
      "Chạy thử với người học hoặc tự kiểm kỹ thuật. Tách hai loại dữ liệu.",
      "Viết đặc tả DL gồm trạng thái, đáp án hợp lệ, gợi ý và phép thử hồi quy.",
      "Đối chiếu dữ liệu, ghi giới hạn và quyết định giữ, sửa hay thử lại. Đặt lịch đo sau 7 ngày."
    ]
  },
  // ====== 6 TUẦN LÕI GOETHE DLL 1–7 + LAUTE(R) BITTE! ======
  {
    id: 12, dll: "DLL 1 · Quản trị lớp & Sozialformen", title: "Giảm lời thầy, tăng lời trò",
    hook: "Một tiết 90 phút mà giáo viên nói hết 65 phút. Học viên hiểu rất rõ nhưng ra ngoài vẫn không mở miệng được.",
    examples: ["Arbeitet zu zweit. Ihr habt 4 Minuten.", "Partner A fragt, Partner B notiert."],
    theory: "Trong DLL 1, hai điểm bị soi kỹ nhất khi dự giờ Goethe là Redeanteil (tỷ lệ nói của GV vs HV) và Sozialformen (hình thức tổ chức lớp). Làm việc cả lớp (Plenum) khiến mỗi học viên chỉ nói được vài giây; hãy đẩy mạnh Partnerarbeit (PA), Gruppenarbeit (GA), Kugellager (vòng tròn xoay cặp) và Klassenspaziergang. Khi giao việc (Arbeitsanweisung), nói ngắn từng bước, làm mẫu 1 lượt (Vormachen) rồi kiểm tra hiểu nhanh (ICQ) thay vì hỏi “Verstanden?”.",
    merksatz: "Trong lớp giao tiếp, giáo viên là người điều phối (Moderator) — mục tiêu là để học viên nói ít nhất 70% thời lượng luyện tập.",
    product: "Bản đồ chuyển đổi 1 hoạt động Plenum sang PA/Kugellager kèm kịch bản giao việc", ref: "DLL1", img: "./assets/img/w13.jpg",
    scene: ["Lớp kiểu Plenum (1 hỏi – 1 đáp)", "Lớp kiểu Kugellager / PA", "GV nói 65% · 12 HV chờ tới lượt", "GV nói 20% · 6 cặp nói cùng lúc", "Chỉ một người nói mỗi lúc, những người còn lại dễ mất tập trung.", "Tất cả học viên cùng nói song song trong vòng xoay cặp, GV đi quan sát và ghi lỗi."],
    tasks: [
      "Ghi ước lượng tỷ lệ nói của mình trong buổi dạy gần nhất và xác định 2 đoạn nói dài không cần thiết.",
      "Viết lại một lời giao việc dài 5 câu thành 3 câu ngắn kiểu A1 kèm 1 câu kiểm tra hiểu (ICQ).",
      "So sánh cùng một bài hỏi giờ: chạy ở Plenum vs chạy bằng Kugellager (tính số lượt nói mỗi học viên).",
      "Phác sơ đồ chỗ ngồi và quy tắc xoay cặp cho hoạt động Klassenspaziergang trong phòng 12 học viên.",
      "Diễn tập 45 giây giao nhiệm vụ bằng cách làm mẫu (Vormachen) với một học viên trước khi cho cả lớp bắt đầu.",
      "Thiết kế tín hiệu dừng hoạt động không cần hét to (đếm ngược, giơ tay, chuông nhỏ) và cách gọi báo cáo ngắn.",
      "Thử áp dụng 1 hoạt động PA/Kugellager trong lớp hoặc lập kế hoạch ghi âm 10 phút để đo lại Redeanteil."
    ]
  },
  {
    id: 13, dll: "DLL 2 · Binnendifferenzierung", title: "Một lớp, hai tốc độ",
    hook: "Nhóm nhanh làm xong sau 3 phút rồi ngồi bấm điện thoại; nhóm chậm mới đọc xong đề. Làm sao không bỏ rơi bên nào?",
    examples: ["Aufgabe A (Basis) / Aufgabe B (Extra)", "Hilfekarte · Redemittel zum Nachschauen"],
    theory: "DLL 2 coi sự chênh lệch trình độ (Heterogenität) là trạng thái bình thường của mọi lớp DaF. Binnendifferenzierung (phân hóa trong cùng lớp) không có nghĩa là soạn hai giáo án khác nhau, mà là giữ chung một mục tiêu nhưng thay đổi mức hỗ trợ (Scaffolding: có khung câu vs không khung câu), độ dài đầu ra, hoặc có nhiệm vụ mở rộng (Pufferaufgabe) cho nhóm nhanh. Đồng thời tận dụng Mehrsprachigkeit (liên hệ từ/cấu trúc tiếng Anh, tiếng Việt có chọn lọc) và coi lỗi là Lernersprache đang tiến hóa.",
    merksatz: "Cùng một đích đến, khác nhau ở mức độ giàn giáo hỗ trợ (Hilfekarte) và bài đệm (Pufferaufgabe) cho người xong trước.",
    product: "Một bài tập có 2 mức hỗ trợ (Basis + Hilfekarte) và 1 Pufferaufgabe", ref: "DLL2", img: "./assets/img/w14.jpg",
    scene: ["Một đề cứng cho cả lớp", "Phân hóa bằng Hilfekarte & Extra", "Nhóm nhanh chán · Nhóm chậm bỏ cuộc", "Cùng mục tiêu · 2 mức hỗ trợ + bài đệm", "Cùng một tờ đề không khung hỗ trợ khiến khoảng cách trong lớp giãn rộng.", "Nhóm yếu lật thẻ gợi ý Redemittel khi cần; nhóm nhanh nhận thêm câu hỏi mở rộng."],
    tasks: [
      "Liệt kê 3 biểu hiện lệch trình độ hay gặp nhất ở lớp của Quang (tốc độ đọc, phản xạ nói, hay vốn từ).",
      "Chọn 1 mục tiêu A2 và viết 2 tiêu chí: mức tối thiểu (Basis) và mức mở rộng (Plus).",
      "Thiết kế một Hilfekarte (thẻ trợ giúp lật úp trên bàn) gồm 4 Redemittel cho bài viết email xin nghỉ phép.",
      "Soạn một Pufferaufgabe (bài đệm 3 phút) cho học viên xong sớm mà không làm lệch nhịp chung của lớp.",
      "Dạy thử cách giới thiệu Hilfekarte sao cho học viên yếu tự tin lấy dùng mà không thấy bị gán nhãn kém.",
      "Phân tích 2 lỗi giao thoa tiếng Việt/Anh (Lernersprache) và viết câu gợi mở so sánh ngôn ngữ ngắn gọn.",
      "Thử áp dụng bộ đề phân hóa (hoặc đưa vào 1 bài DL có nút gợi ý 2 tầng) và ghi lại phản ứng của hai nhóm."
    ]
  },
  {
    id: 14, dll: "DLL 3 · SOS-Modell & Semantisierung", title: "Khám phá quy tắc, không đọc chép",
    hook: "Giảng quy tắc ngữ pháp 15 phút trên bảng, học viên chép rất đẹp nhưng vào bài tập vẫn chia sai. Đổi cách mở bài thế nào?",
    examples: ["Sammeln → Ordnen → Systematisieren", "Semantisierung ohne Übersetzung"],
    theory: "Chuẩn vàng dạy ngữ pháp của Goethe (DLL 3) là dạy quy nạp theo mô hình SOS: (1) Sammeln — gặp cấu trúc trong ngữ cảnh thật (bài đọc/nghe) và gạch chân; (2) Ordnen — học viên tự nhóm các ví dụ vào bảng theo dấu hiệu; (3) Systematisieren — học viên tự phát biểu quy tắc trước khi GV chốt gọn. Với từ vựng mới, ưu tiên Semantisierung không dịch chay sang tiếng Việt: dùng tranh ảnh, cử chỉ (Mimik/Gestik), cặp đối lập (alt ≠ neu), ngữ cảnh câu, hoặc giải thích bằng từ A1 đã biết.",
    merksatz: "Não nhớ lâu nhất quy tắc do chính mình tự phát hiện (SOS) và từ mới gắn với hình ảnh/ngữ cảnh thay vì dịch 1–1.",
    product: "Phiếu bài tập SOS 3 bước + bộ 6 kỹ thuật giải nghĩa từ không dùng tiếng Việt", ref: "DLL3", img: "./assets/img/w15.jpg",
    scene: ["Dạy diễn dịch (đọc chép trước)", "Dạy quy nạp theo SOS-Modell", "GV ghi bảng công thức → HV làm bài điền", "Sammeln → Ordnen → Tự rút quy tắc → Dùng", "Học viên tiếp nhận thụ động, dễ quên ngay khi đổi ngữ cảnh.", "Học viên tự soi mẫu trong văn bản, tự sắp xếp bảng rồi tự chốt quy tắc cùng bạn."],
    tasks: [
      "Chọn 1 chủ điểm ngữ pháp (ví dụ: Perfekt với haben/sein hoặc Modalverben) và xem lại cách mình thường mở bài.",
      "Viết một đoạn hội thoại ngắn 6 dòng chứa tự nhiên 5–6 mẫu ngữ pháp đích cho bước Sammeln.",
      "Thiết kế bảng trống 2 cột cho bước Ordnen để học viên tự phân loại các câu vừa tìm thấy.",
      "Soạn 2 câu hỏi gợi mở (Leitfragen) giúp học viên tự nói ra quy tắc ở bước Systematisieren.",
      "Chọn 5 từ vựng A1–A2 (ví dụ: pünktlich, verschieben, der Feierabend, kaputt, suchen) và chuẩn bị cách giải nghĩa KHÔNG dịch sang tiếng Việt.",
      "Diễn tập 60 giây kỹ thuật Semantisierung bằng cử chỉ/ngữ cảnh và kiểm tra lại bằng câu hỏi xác nhận nghĩa.",
      "Áp dụng quy trình SOS cho 1 mục ngữ pháp trên lớp hoặc chuyển thành 3 màn hình khám phá trong DL."
    ]
  },
  {
    id: 15, dll: "DLL 3 · Goethe VN · Laute(r) bitte!", title: "Ngữ âm cho học viên Việt Nam",
    hook: "Học viên nói “ich biete” nghe như “ich bitte”, nuốt hết đuôi -st/-kt và lên giọng cứng ở mọi câu. Dạy ngữ âm 5 phút mỗi buổi ra sao?",
    examples: ["Staat (dài) vs Stadt (ngắn) · bieten vs bitten", "Kommst du mit? (↗) · Ich komme morgen. (↘)"],
    theory: "Theo tài liệu Laute(r) bitte! của Goethe-Institut Việt Nam (GS. Ursula Hirschfeld & nhóm tác giả Hà Nội), người học Việt Nam gặp 4 rào cản lớn nhất do tiếng Việt là ngôn ngữ đơn âm tiết, có thanh điệu và không có cụm phụ âm cuối: (1) Độ dài – căng của nguyên âm (Vokallänge: lang/gespannt vs kurz/ungespannt); (2) Phụ âm cuối & cụm phụ âm (-st, -kt, -cht, -pf); (3) Trọng âm từ & nhịp điệu (Wortakzent); (4) Ngữ điệu câu (Satzmelodie: câu hỏi W-Frage đi xuống ↘, câu hỏi Ja/Nein đi lên ↗). Quy tắc vàng: tích hợp 5 phút nghe–phân biệt–bắt chước (Hören vor Sprechen) vào mỗi buổi, không chờ sửa rời rạc.",
    merksatz: "Hören vor Sprechen — tai phải nghe ra sự khác biệt (dài/ngắn, lên/xuống) trước khi yêu cầu miệng phát âm đúng.",
    product: "Bộ 4 bài tập khởi động ngữ âm 5 phút đặc trị lỗi Việt – Đức", ref: "LAUT", img: "./assets/img/w16.svg",
    scene: ["Độ dài nguyên âm (Minimalpaar)", "Ngữ điệu câu hỏi (Satzmelodie)", "Staat (dài, căng) ≠ Stadt (ngắn, thả)", "Wo wohnst du? (↘) ≠ Wohnst du hier? (↗)", "Kéo dài hơi/tay khi đọc nguyên âm dài, vỗ tay dứt khoát cho nguyên âm ngắn.", "Câu hỏi có từ để hỏi đi xuống tự nhiên; câu hỏi Có/Không mới đi lên ở cuối câu."],
    tasks: [
      "Ghi 3 lỗi phát âm làm người Đức khó hiểu nhất mà học viên lớp Quang hay mắc (tách lỗi nguyên âm, phụ âm cuối, ngữ điệu).",
      "Lập 4 cặp tối thiểu (Minimalpaare) phân biệt nguyên âm dài/ngắn cho trình độ A1–A2 (ví dụ: Miete/Mitte, Weg/weg, Ofen/offen, Staat/Stadt).",
      "Thiết kế bài tập nghe–phân biệt 2 phút (giơ 1 ngón cho ngắn, 2 ngón cho dài) trước khi cho đọc theo.",
      "Tạo bài luyện cụm phụ âm cuối (-st, -kt, -cht) bằng kỹ thuật nối âm ngược từ cuối lên (Rückwärtsaufbau: -t → -st → kommst).",
      "Dạy thử 3 phút bằng cử chỉ tay (vẽ đường ngữ điệu ↗ / ↘ trong không trung) cho cặp câu W-Frage và Ja/Nein-Frage.",
      "Viết kịch bản sửa phát âm tích cực không làm học viên ngại (dùng đồng thanh Chor-Sprechen trước khi gọi cá nhân).",
      "Đóng gói 1 bộ khởi động 5 phút đầu giờ theo Laute(r) bitte! và lưu vào giáo án tuần tới."
    ]
  },
  {
    id: 16, dll: "DLL 4 & 5 · Giáo trình & 3 pha kỹ năng", title: "Biến trang sách thành tương tác",
    hook: "Trang sách Netzwerk neu có một bài đọc dài và 6 câu điền từ khô khan. Cầm lên lớp dạy thế nào để không thành giờ chép đáp án?",
    examples: ["Übung (geschlossen → halboffen → offen) → Aufgabe", "Vor – Während – Nach dem Lesen / Hören"],
    theory: "DLL 4 & DLL 5 dạy giáo viên làm chủ giáo trình thay vì làm “nô lệ của sách”. Hai công cụ cốt lõi: (1) Thang tiến trình Übung (luyện hình thức: đóng → nửa mở → mở) phải dẫn tới một Aufgabe (nhiệm vụ giao tiếp có bối cảnh & người nhận thật); (2) Với mọi bài Lesen hoặc Hören, luôn đi đủ 3 pha: Vor (kích hoạt vốn hiểu biết, đoán từ tiêu đề/tranh — Vorentlastung), Während (giao mục đích đọc/nghe rõ ràng: Global → Selektiv → Detail), và Nach (chuyển hóa sang nói/viết thật). Đừng ngại cắt bài điền thừa hoặc biến bài điền thành hỏi–đáp theo cặp.",
    merksatz: "Giáo trình là kho nguyên liệu, không phải kịch bản cứng — luôn dẫn từ Übung sang Aufgabe và đi đủ 3 pha Vor–Während–Nach.",
    product: "Checklist biến tấu 1 trang sách Netzwerk neu / Miteinander thành chuỗi 3 pha có tương tác", ref: "DLL5", img: "./assets/img/w17.svg",
    scene: ["Dạy y nguyên từng dòng sách", "Biến tấu theo DLL 4 & 5", "Đọc to từng câu → dịch → điền 6 ô trống", "Vor (đoán tranh) → Während (tìm ý) → Nach (hỏi cặp)", "Học viên thụ động, làm bài điền chỉ để kiểm tra đáp án với giáo viên.", "Cắt bớt câu lặp, thêm mục đích đọc rõ ràng và kết thúc bằng 1 nhiệm vụ nói thật."],
    tasks: [
      "Mở 1 trang bất kỳ của Netzwerk neu hoặc Miteinander và phân loại từng bài trên trang đó là Übung (đóng/nửa mở/mở) hay Aufgabe.",
      "Chọn 1 bài Lesen/Hören trong sách và thiết kế hoạt động 3 phút cho pha Vor (chưa mở văn bản, chỉ dùng tranh/tiêu đề).",
      "Viết 2 câu hỏi cho pha Während tách rõ Globalverstehen (ý chính) và Selektiv/Detailverstehen (chi tiết).",
      "Biến 1 bài điền từ (Lückentext) khô khan thành hoạt động hỏi–đáp theo cặp có yếu tố cá nhân hóa (Personalisierung).",
      "Soạn 1 hoạt động pha Nach (5 phút) để học viên dùng thông tin vừa đọc/nghe vào tình huống cuộc sống hoặc Ausbildung.",
      "Kiểm tra trang sách đã chọn: gạch bỏ ít nhất 1 bài thừa/trùng lặp nếu chỉ có 45 phút đứng lớp.",
      "Chốt mẫu Checklist 5 câu hỏi đánh giá & biến tấu giáo trình để dùng trước mỗi buổi soạn bài."
    ]
  },
  {
    id: 17, dll: "DLL 6 & 7 · Lehrskizze & Evaluieren", title: "Giáo án chuẩn Goethe & Chấm điểm",
    hook: "Làm sao viết một bản giáo án 90 phút nhìn vào là thấy rõ nhịp lớp, và chấm bài nói/viết công bằng thay vì chấm theo cảm tính?",
    examples: ["Einstieg → Erarbeitung → Übung → Transfer → Sicherung", "Erfüllung · Kohärenz · Wortschatz · Strukturen · Aussprache"],
    theory: "DLL 6 chuẩn hóa kế hoạch giờ dạy bằng bảng Lehrskizze 5 pha rõ ràng (Einstieg, Erarbeitung, Übung, Transfer, Sicherung) với đủ cột: Thời gian – Pha – Mục tiêu – Hoạt động GV – Hoạt động HV – Sozialform – Học liệu. Còn DLL 7 (Prüfen, Testen, Evaluieren) phân biệt đánh giá quá trình (formativ — để điều chỉnh việc dạy) với đánh giá tổng kết (summativ — chấm điểm cuối kỳ), và nhấn mạnh chấm Sprechen/Schreiben theo tiêu chí rõ ràng chuẩn Goethe (hoàn thành yêu cầu giao tiếp, mạch lạc, từ vựng, cấu trúc, phát âm) chứ không chỉ trừ điểm lỗi ngữ pháp.",
    merksatz: "Giáo án tốt cho thấy học viên làm gì ở từng phút; chấm điểm tốt dựa vào tiêu chí minh bạch và cho học viên biết trước.",
    product: "Một bản Lehrskizze 90 phút chuẩn Goethe + Bảng tiêu chí chấm Sprechen/Schreiben A2–B1", ref: "DLL7", img: "./assets/img/w18.svg",
    scene: ["Giáo án liệt kê nội dung & Chấm cảm tính", "Lehrskizze 5 pha & Chấm theo tiêu chí Goethe", "“Hôm nay dạy trang 42–44 · Bài nói 7 điểm”", "5 pha rõ Sozialform · 4–5 tiêu chí minh bạch", "Không kiểm soát được thời gian và học viên không biết vì sao bị trừ điểm.", "Nhịp lớp cân bằng, bài nói/viết được góp ý đúng trọng tâm để cải thiện ngay."],
    tasks: [
      "Mở một giáo án cũ của Quang và đối chiếu xem nó đã đủ 5 pha chuẩn Goethe chưa (pha nào hay bị thiếu nhất?).",
      "Lập bảng Lehrskizze cho một chủ đề A2/B1 với đủ 6 cột: Phút | Pha | Mục tiêu | GV làm | HV làm | Sozialform.",
      "Kiểm tra nhịp chuyển đổi Sozialformen trong giáo án vừa lập: có bị quá 15 phút liên tục chỉ dùng Plenum không?",
      "Phân biệt 2 bài kiểm tra của lớp: 1 hoạt động đánh giá quá trình (formativ, không lấy điểm) và 1 bài kiểm tra tổng kết (summativ).",
      "Thử chấm 1 đoạn viết B1 (hoặc tự viết 1 bài mẫu có lỗi) theo 4 tiêu chí Goethe: Erfüllung, Kohärenz, Wortschatz, Strukturen.",
      "Rà lại 3 câu hỏi kiểm tra trắc nghiệm tự soạn xem có lỗi “đánh đố” (2 đáp án đều có lý hoặc từ khóa quá lộ) không.",
      "Hoàn thiện bộ hồ sơ tổng kết khóa Methodik: 1 Lehrskizze chuẩn + 1 phiếu chấm tiêu chí + kế hoạch tự ghi âm dự giờ 10 phút."
    ]
  }
];

window.METHODIK_KOFFER = [
  {
    id: "sos", tag: "DLL 3 · Grammatik", title: "SOS-Modell (Dạy ngữ pháp quy nạp)",
    lead: "3 bước giúp học viên tự phát hiện quy tắc thay vì chép công thức thụ động.",
    items: [
      ["1. Sammeln (Thu thập)", "Cho học viên tiếp xúc cấu trúc trong văn bản/hội thoại có nghĩa thật. Yêu cầu gạch chân các câu chứa hiện tượng đích."],
      ["2. Ordnen (Sắp xếp)", "Đưa bảng trống 2–3 cột (ví dụ: haben vs sein, vị trí 1–2–cuối) để học viên tự xếp các ví dụ vừa tìm vào đúng cột theo cặp."],
      ["3. Systematisieren (Hệ thống hóa)", "Đặt 1–2 câu hỏi gợi mở (Leitfragen) để học viên tự phát biểu quy tắc bằng lời của mình, sau đó GV chốt ngắn gọn rồi chuyển ngay sang luyện dùng."]
    ]
  },
  {
    id: "sem", tag: "DLL 3 · Wortschatz", title: "7 kỹ thuật Semantisierung (Không dịch chay)",
    lead: "Giải nghĩa từ mới bằng tiếng Đức hoặc trực quan để học viên tạo liên kết trực tiếp.",
    items: [
      ["1. Tranh / Đồ vật thật (Realia)", "Dùng cho danh từ cụ thể, đồ dùng, nghề nghiệp, hành động dễ thấy."],
      ["2. Cử chỉ & Nét mặt (Mimik/Gestik)", "Rất mạnh cho động từ (öffnen, tragen, verschieben) và tính từ cảm xúc."],
      ["3. Đối lập / Đồng nghĩa", "alt ≠ neu, pünktlich ≠ zu spät, anfangen = beginnen."],
      ["4. Chuỗi / Thang mức độ", "Montag – Dienstag – …; nie – selten – manchmal – oft – immer."],
      ["5. Giải thích bằng ngữ cảnh", "Đặt từ vào câu quen thuộc để học viên đoán nghĩa trước khi xác nhận."],
      ["6. Trường từ vựng (Wortfeld)", "Gom theo cụm chủ đề: einen Termin vereinbaren / verschieben / absagen."],
      ["7. Kiểm tra hiểu (CCQ)", "Không hỏi “Verstanden?” — hỏi 1 câu nhỏ (VD: “Nếu tôi absagen, thứ Hai tôi có đến không?”)."]
    ]
  },
  {
    id: "sozial", tag: "DLL 1 & 4 · Quản trị lớp", title: "Bảng chọn Sozialformen & Giảm Redeanteil",
    lead: "Chọn đúng hình thức tổ chức giúp tăng thời gian nói của học viên lên gấp 4–6 lần.",
    items: [
      ["Plenum (PL · Cả lớp)", "Chỉ dùng cho Einstieg ngắn, làm mẫu (Vormachen), chốt quy tắc và tổng kết nhanh. Tránh kéo dài quá 10–15 phút."],
      ["Einzelarbeit (EA · Cá nhân)", "Dùng khi đọc/nghe lượt đầu, viết nháp, hoặc suy nghĩ 1 phút trước khi nói (Think–Pair–Share)."],
      ["Partnerarbeit (PA · Theo cặp)", "Xương sống của lớp giao tiếp: luyện đối thoại Information Gap, so sánh đáp án trước khi báo cáo cả lớp."],
      ["Gruppenarbeit (GA · Nhóm 3–4)", "Thảo luận, lập kế hoạch, giải quyết tình huống (Projekt/Rollenspiel). Luôn phân vai rõ (người ghi, người báo cáo)."],
      ["Kugellager (Vòng tròn xoay cặp)", "Vòng trong đối mặt vòng ngoài, nói 1–2 phút rồi vòng ngoài xoay 1 bước → tự động hóa mẫu câu cực nhanh."],
      ["Klassenspaziergang (Đi dạo phỏng vấn)", "Học viên cầm phiếu đi hỏi 3–4 bạn khác nhau trong lớp. Tạo năng lượng tốt sau 45 phút ngồi yên."]
    ]
  },
  {
    id: "lehr", tag: "DLL 6 · Unterrichtsplanung", title: "Lehrskizze 5 pha chuẩn Goethe",
    lead: "Mọi tiết dạy 45–90 phút đều bám 5 pha rõ ràng (soạn ngược từ pha 4 Transfer).",
    items: [
      ["Pha 1 · Einstieg (10–15%)", "Tạo hứng thú, kích hoạt vốn từ sẵn có (Vorwissen), dẫn vào chủ đề bằng tranh/câu hỏi ngắn."],
      ["Pha 2 · Erarbeitung (20–25%)", "Tiếp nhận ngữ cảnh (nghe/đọc) và khám phá từ vựng/ngữ pháp mới (SOS-Modell / Semantisierung)."],
      ["Pha 3 · Übung / Automatisierung (25–30%)", "Luyện từ đóng → nửa mở → mở (PA, Kugellager) để chắc cấu trúc."],
      ["Pha 4 · Transfer / Anwendung (20–25%)", "Vận dụng tự do trong tình huống giao tiếp thật (Aufgabe có Information Gap). Không cắt pha này khi thiếu giờ!"],
      ["Pha 5 · Sicherung & Feedback (5–10%)", "Chốt kết quả, sửa lỗi chung (không nêu tên cá nhân), giao nhiệm vụ ôn 1–3–7 ngày."]
    ]
  },
  {
    id: "pruef", tag: "DLL 7 · Evaluieren", title: "Tiêu chí chấm Sprechen & Schreiben chuẩn Goethe",
    lead: "Chấm cân bằng giữa hiệu quả giao tiếp và độ chính xác ngôn ngữ — luôn công khai tiêu chí cho học viên.",
    items: [
      ["1. Aufgabenbewältigung / Erfüllung", "Đã trả lời đủ các ý đề yêu cầu chưa? Đúng vai, đúng mục đích và sắc thái lịch sự (du/Sie) chưa?"],
      ["2. Interaktion & Kohärenz", "Có biết phản hồi đối phương, nối ý mạch lạc (zuerst, dann, weil, aber) và duy trì hội thoại khi gặp sự cố không?"],
      ["3. Wortschatz (Từ vựng)", "Dùng đúng từ/cụm (Chunks) phù hợp trình độ và bối cảnh nghề nghiệp, có diễn đạt lại khi bí từ không?"],
      ["4. Strukturen (Ngữ pháp)", "Trật tự câu (V2, mệnh đề phụ), chia động từ, mạo từ — lỗi có làm cản trở việc hiểu ý hay không?"],
      ["5. Aussprache & Intonation (Sprechen)", "Người nghe có dễ hiểu không? Nguyên âm dài/ngắn, phụ âm cuối, trọng âm và ngữ điệu có gây hiểu nhầm không?"]
    ]
  },
  {
    id: "hosp", tag: "DLL 1 · Tự thay Hospitation (0đ)", title: "Phiếu tự quan sát giờ dạy 10 phút",
    lead: "Đặt điện thoại ghi âm 10 phút bất kỳ trong lớp của Quang, tối nghe lại và chấm theo 5 câu hỏi Goethe:",
    items: [
      ["1. Tỷ lệ nói (Redeanteil)", "Trong 10 phút đó, giọng mình chiếm bao nhiêu phút? Giọng học viên chiếm bao nhiêu phút?"],
      ["2. Câu giao việc (Arbeitsanweisung)", "Mình có giải thích vòng vo hay lặp lại 3 lần không? Học viên có bắt tay làm được ngay không?"],
      ["3. Thời gian chờ (Wartezeit)", "Sau khi đặt câu hỏi, mình có chờ đủ 3–5 giây không hay vội vàng tự trả lời hộ học viên?"],
      ["4. Cách sửa lỗi (Fehlerkorrektur)", "Mình có ngắt lời khi học viên đang kể ý hay gợi cho em tự sửa?"],
      ["5. Một thay đổi nhỏ cho buổi sau", "Chọn ĐÚNG 1 điểm muốn cải thiện ở buổi dạy kế tiếp và ghi vào Sổ tay."]
    ]
  }
];
