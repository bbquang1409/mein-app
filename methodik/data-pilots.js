// Methodik · 4 buổi mẫu chiều sâu (Buổi 1, 5, 112, 126) theo bản thiết kế & tiêu chí nghiệm thu 14/12/2026
// Mỗi buổi luyện một năng lực khác nhau và lưu bằng chứng riêng (không đánh đồng điểm quiz với đã áp dụng).
window.METHODIK_PILOTS = {
  // BUỔI 1 (i = 0) · Chẩn đoán nguyên nhân trước khi sửa (Wo / Wohin)
  0: {
    kind: "pilot-diagnose",
    badge: "Buổi mẫu · Chẩn đoán lỗi",
    sourceNote: "Chủ đề: Wechselpräpositionen (tham khảo IDS Mannheim). Ví dụ & quy trình chẩn đoán: mẫu do Mein App biên soạn.",
    situation: "Học viên chỉ con đường đi từ ngoài qua cổng vào công viên nhưng nói: “Ich laufe im Park.”",
    prompt: "Quang sẽ hỏi gì TRƯỚC khi sửa?",
    options: [
      {
        key: "A",
        text: "Em muốn nói mình chạy ở đâu hay chạy vào đâu?",
        quality: "good",
        feedback: "Phân biệt ý định trước khi sửa. Học viên có thể nhìn một hành trình dài nhưng chỉ đang kể đoạn chạy bên trong.",
        next: "Nếu em muốn nói đích đến (đi vào), mới yêu cầu chọn cách rồi chọn mạo từ."
      },
      {
        key: "B",
        text: "Nếu cần Akkusativ, em sẽ chọn dem hay den?",
        quality: "warn",
        feedback: "Đo khả năng biến cách khi đã cho sẵn Akkusativ. Phép thử này chưa cho biết em có tự xác định được đích đến không.",
        next: "Hãy thử lại với một cảnh chưa nêu sẵn tên cách."
      },
      {
        key: "C",
        text: "Em thử nói lại chậm một lần được không?",
        quality: "warn",
        feedback: "Giúp phát hiện lỗi nói vội nếu em tự sửa được, nhưng một lần nói lại không giải thích chắc chắn nguyên nhân gốc.",
        next: "Cần yêu cầu em chỉ đúng đoạn đường đang nhắc tới."
      }
    ],
    reasoning: "Nếu em muốn tả hoạt động bên trong → “im Park” hợp ý. Nếu muốn tả đi vào nhưng tự chọn Dativ → xem lại quan hệ nghĩa và cách. Nếu chọn Akkusativ đúng nhưng không tìm ra “den” → kiểm tra giống và mạo từ. Nếu làm đúng khi nói chậm → thử lại ở tốc độ tự nhiên.",
    limitNote: "Giới hạn của hình: Cổng công viên giúp phân biệt im Park / in den Park, nhưng đừng biến “vượt ranh giới” thành mẹo chung cho mọi giới từ (ví dụ: legen/liegen là đưa vật vào quan hệ mới; Ich gehe zum Bahnhof dùng Dativ sau zu dù chỉ hướng đi).",
    // Phân loại 3 nhóm (thêm "Chưa đủ dữ kiện" để tránh kết luận vội)
    classifyTitle: "Phân loại nhanh có nhánh “Chưa đủ dữ kiện”",
    classifyGroups: ["Lỗi hiểu cảnh / ý định", "Lỗi hình thức (mạo từ/cách)", "Chưa đủ dữ kiện (cần hỏi thêm)"],
    classifyItems: [
      ["Học viên chỉ đường từ ngoài qua cổng nhưng nói “im Park” (chưa hỏi thêm câu nào)", 2],
      ["Học viên khẳng định muốn tả đi từ ngoài vào, chọn Akkusativ nhưng viết “in dem Park”", 1],
      ["Học viên giải thích: “Chạy là chuyển động nên mọi câu có laufen đều dùng Akkusativ”", 0],
      ["Học viên tự sửa từ “im Park” thành “in den Park” khi được nhắc nói chậm lại", 2]
    ],
    classifyFeedback: "Khi mới nghe 1 câu sai mà chưa kiểm tra ý định hay cho tự sửa, hãy chọn “Chưa đủ dữ kiện” thay vì vội kết luận nguyên nhân.",
    outputPrompt: "Chọn nhanh 2 câu hỏi lưu vào Phiếu Tuần 1 (Buổi 5 sẽ dùng lại):",
    intentQs: [
      "Zeig mir bitte den Weg. Was möchtest du erzählen?",
      "Em chỉ điểm đầu và điểm cuối: em đang kể đoạn chạy ở trong hay đi từ ngoài vào?"
    ],
    formQs: [
      "Nếu là đi vào bên trong (Wohin), der Park đổi thành mạo từ nào?",
      "Em đã chọn đúng đích đến rồi — bây giờ kiểm tra lại giống của Park ở Akkusativ nhé?"
    ]
  },

  // BUỔI 5 (i = 4) · Dạy thử 2 lượt (Microteaching không cần gõ dài)
  4: {
    kind: "pilot-rehearse",
    badge: "Buổi mẫu · Diễn tập 2 lượt",
    sourceNote: "Kỹ thuật diễn tập ngắn & sửa 1 điểm (tham khảo EEF Rehearse and Repeat). Tình huống & lời thoại: mẫu do Mein App biên soạn.",
    compareTitle: "Bước 1 · Đối chiếu 2 lời giao việc",
    comparePrompt: "Quang muốn thu thập dữ kiện xem học viên hiểu sai cảnh hay sai mạo từ. Lời giao việc nào phù hợp hơn?",
    compareOpts: [
      {
        key: "A",
        text: "“Dùng Akkusativ vì em đi vào nhé — nói lại câu với den đi em.”",
        quality: "bad",
        feedback: "Câu này dẫn sẵn đáp án (Akkusativ + den). Học viên lặp lại đúng vẫn chưa chứng minh em tự đọc được cảnh."
      },
      {
        key: "B",
        text: "“Zeig mir bitte den Weg. Was möchtest du erzählen?”",
        quality: "good",
        feedback: "Thu thập dữ kiện trước khi sửa: buộc học viên chỉ quỹ đạo và nêu ý định trước khi đụng tới mạo từ."
      }
    ],
    round1: {
      title: "Bước 2 · Dạy thử Lượt 1 (90 giây)",
      studentReply: "Phản ứng giả lập của học viên: “Thầy ơi, em biết là đi từ ngoài vào nhưng em không nhớ der đổi thành den hay dem.”",
      prompt: "Quang phản hồi thế nào ngay lúc đó?",
      opts: [
        { key: "A", text: "Xác nhận em đã đọc đúng cảnh đi vào, rồi gợi đúng 1 bước: der ở Akkusativ đổi thành gì?", quality: "good", feedback: "Tốt: không giảng lại cảnh đã đúng, khoanh đúng chỗ tắc là hình thức mạo từ." },
        { key: "B", text: "Giảng lại từ đầu sự khác nhau giữa Wo và Wohin trong 5 phút.", quality: "bad", feedback: "Lệch chỗ tắc: học viên đã hiểu đúng đi vào rồi, giảng lại cảnh sẽ gây rối và mất giờ." }
      ]
    },
    round2: {
      title: "Bước 3 · Đổi 1 điểm & Dạy thử Lượt 2 (Phản ứng bất ngờ)",
      studentReply: "Quang rút gọn lời giao việc còn 1 câu. Lần này học viên đáp: “À không, em chỉ muốn kể đoạn mình chạy vòng bên trong công viên thôi.”",
      prompt: "Quang xử lý thế nào ở Lượt 2?",
      opts: [
        { key: "A", text: "Xác nhận “im Park” đã hợp với ý định của em, rồi thử đổi sang cảnh đi qua cổng để đối chiếu.", quality: "good", feedback: "Chính xác: câu của em vốn đúng với ý định chạy bên trong — không sửa oan học viên." },
        { key: "B", text: "Vẫn sửa thành “in den Park” vì bài hôm nay đang học Akkusativ.", quality: "bad", feedback: "Sửa theo giáo án thay vì ý định giao tiếp sẽ làm học viên mất niềm tin vào logic ngôn ngữ." }
      ]
    },
    transfer: {
      title: "Bước 4 · Kiểm tra độc lập với sân trường (Hof)",
      prompt: "Đổi sang sân trường không còn cổng công viên. Câu hỏi nào kiểm tra được học viên tự đọc quan hệ?",
      opts: [
        { key: "A", text: "Đưa 2 ảnh không chữ (chơi trong sân vs chạy từ ngoài vào sân) và hỏi: “Ảnh nào khớp với: Die Kinder laufen in den Hof?”", quality: "good", feedback: "Đo đúng khả năng nối câu với quan hệ không gian ở ngữ cảnh mới không có màu gợi ý." },
        { key: "B", text: "Đưa câu “Die Kinder laufen in ___ Hof (Wohin)” và yêu cầu điền den.", quality: "bad", feedback: "Nhãn (Wohin) đã giải hộ phần khó nhất — chỉ còn kiểm tra thuộc lòng mạo từ." }
      ]
    }
  },

  // BUỔI 112 (i = 111) · Tuần 16 · Thiết kế hoạt động khởi động ngữ âm 5 phút (Laute(r) bitte!)
  111: {
    kind: "pilot-phonetik",
    badge: "Buổi mẫu · Thiết kế hoạt động 5 phút",
    sourceNote: "Cơ sở ngữ âm VN–DE: Goethe-Institut Vietnam · Laute(r) bitte!. Cấu trúc 5 phút: mẫu do Mein App biên soạn.",
    targets: [
      { id: "vokal", label: "Nguyên âm dài / ngắn: Staat (dài) vs Stadt (ngắn)", cue: "Giơ 2 ngón (dài, kéo tay) vs 1 ngón (ngắn, vỗ dứt khoát)" },
      { id: "cluster", label: "Cụm phụ âm cuối -st: kommst / arbeitest / sprichst", cue: "Ghép ngược từ cuối lên: -t → -st → kommst" },
      { id: "melodie", label: "Ngữ điệu câu hỏi: Wo wohnst du? (↘) vs Wohnst du hier? (↗)", cue: "Vẽ đường đi xuống / đi lên bằng tay trong không trung" }
    ],
    slots: [
      { min: "Phút 1", correct: "Nghe mẫu không nhìn chữ (Hören vor Sprechen) để tai cảm nhận sự khác biệt", distractors: ["Chép quy tắc phát âm lên bảng trước", "Gọi từng học viên đọc to ngay từ đầu"] },
      { min: "Phút 2", correct: "Chọn từ/tín hiệu vừa nghe (giơ ngón tay hoặc chọn thẻ A/B)", distractors: ["Dịch nghĩa từng từ sang tiếng Việt", "Làm bài tập chia động từ"] },
      { min: "Phút 3", correct: "Đối chiếu với mẫu kèm cử chỉ tay & cả lớp đọc đồng thanh (Chorsprechen)", distractors: ["Gọi riêng học viên yếu đọc trước lớp", "Mở bài đọc dài 200 chữ"] },
      { min: "Phút 4", correct: "Nói trong cụm ngắn có nghĩa (Partnerarbeit)", distractors: ["Đọc rời từng âm tiết không gắn từ", "Chép chính tả 10 câu"] },
      { min: "Phút 5", correct: "Nghe & nói một cặp mới chưa luyện để kiểm tra chuyển giao", distractors: ["Chấm điểm bài đọc mô tả lỗi", "Đọc lại đúng 1 từ cũ thêm 10 lần"] }
    ],
    fixPrompt: "Nếu ở Phút 4 học viên vẫn đọc “Staat” ngắn như “Stadt”, bước sửa nào khớp với nguyên tắc Laute(r) bitte!?",
    fixOpts: [
      { key: "A", text: "Quay lại cho nghe cặp tối thiểu (Staat – Stadt) kèm kéo tay chậm cho âm dài, đọc đồng thanh rồi mới đọc lại trong cụm.", quality: "good", feedback: "Đúng: tai nghe ra sự đối lập và cơ thể cảm nhận độ dài trước khi chỉnh miệng cá nhân." },
      { key: "B", text: "Nhắc “Em đọc dài ra chút nữa” rồi chấm điểm nghe dựa trên bài giải thích lý thuyết.", quality: "bad", feedback: "Lời nhắc chung chung không giúp chỉnh khẩu hình, và đọc mô tả lỗi không phải bằng chứng nghe/phát âm." }
    ],
    audioFallbackNote: "Lưu ý trung thực: Nếu chưa có bản thu chuẩn, giáo viên đọc mẫu trực tiếp ở chế độ diễn tập và ghi rõ giới hạn (không tính điểm nghe chuẩn máy)."
  },

  // BUỔI 126 (i = 125) · Tuần 18 · Rà soát hồ sơ & xử lý biến cố giáo án 60 phút
  125: {
    kind: "pilot-capstone",
    badge: "Buổi mẫu · Rà soát & Rút gọn giáo án",
    sourceNote: "Lập kế hoạch theo mục tiêu: tham khảo Goethe DLL 6 & 7. Biến cố 60 phút & phiếu rà soát: mẫu do Mein App biên soạn (không coi 5 pha là công thức cứng duy nhất).",
    samplePlan: {
      topic: "Termin verschieben (A1 · Mẫu do Mein App biên soạn)",
      goal: "Học viên tự gọi điện dời lịch hẹn và chốt được ngày mới với lễ tân.",
      phases: [
        { id: "p1", name: "Einstieg (10′)", desc: "Nhìn lịch có dấu gạch chéo thứ Hai → đoán chủ đề gọi điện.", keepIn60: true },
        { id: "p2", name: "Erarbeitung (15′)", desc: "Nghe đoạn gọi điện dời lịch, rút ra 3 cụm vereinbaren / verschieben / absagen.", keepIn60: true },
        { id: "p3a", name: "Übung 1 (30′)", desc: "Điền 8 câu vào chỗ trống trong sách giáo khoa và chữa cả lớp ở Plenum (luyện lặp).", keepIn60: false },
        { id: "p3b", name: "Übung 2 (15′)", desc: "Luyện cặp ngắn có Hilfekarte (thẻ khung câu cho nhóm chậm).", keepIn60: true },
        { id: "p4", name: "Transfer (15′)", desc: "Đóng vai gọi điện có khoảng trống thông tin (lễ tân từ chối ngày đầu, chốt ngày mới).", keepIn60: true },
        { id: "p5", name: "Sicherung (5′)", desc: "Tổng kết gọn 2 lỗi chung & hẹn gọi lại sau 3 buổi.", keepIn60: true }
      ]
    },
    constraintPrompt: "Biến cố thực tế: Tiết dạy 90 phút hôm nay bị rút xuống còn 60 phút, và lớp có 2 nhóm chênh tốc độ. Quang CẮT BỚT hoạt động nào trước để giữ vững đầu ra?",
    cutOpts: [
      { key: "A", text: "Cắt bài điền 8 câu lặp lại (Übung 1) và rút gọn tổng kết; giữ nguyên Übung 2 có Hilfekarte và phần đóng vai Transfer.", quality: "good", feedback: "Đúng nguyên tắc Alignment: bỏ phần luyện lặp có cùng chức năng, bảo vệ phần phân hóa cho nhóm chậm và phần Transfer đo đầu ra." },
      { key: "B", text: "Giữ trọn bài điền 8 câu cho đủ sách, cắt phần đóng vai Transfer cuối buổi.", quality: "bad", feedback: "Cắt Transfer là mất bằng chứng đầu ra — học viên chỉ làm được bài điền nhưng chưa tự gọi điện được." }
    ],
    checkQuestions: [
      "Hoạt động cuối (Transfer) có khớp đúng động từ trong mục tiêu đầu ra không?",
      "Phiếu chấm (Sprechen/Schreiben) có nhìn thấy đúng hành động đó không?",
      "Lần tự ghi âm dự giờ 10 phút tới sẽ theo dõi dấu hiệu cụ thể nào?"
    ],
    portfolioItems: [
      { id: "pf_plan", label: "Giáo án (Lehrskizze / bản rút gọn 60′)" },
      { id: "pf_diag", label: "Phiếu chẩn đoán lỗi & câu hỏi phân nhánh (Tuần 1)" },
      { id: "pf_phon", label: "Hoạt động ngữ âm 5 phút (Tuần 16)" },
      { id: "pf_rubric", label: "Phiếu tiêu chí chấm Sprechen / Schreiben" },
      { id: "pf_obs", label: "Kế hoạch tự ghi âm dự giờ 10 phút" }
    ],
    statuses: ["Còn thiếu", "Đã soạn", "Đã diễn tập", "Đã thử trên lớp", "Cần sửa"]
  }
};
