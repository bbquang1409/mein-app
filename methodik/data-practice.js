// Methodik 3.0 · 126 câu trắc nghiệm tình huống + 18 hoạt động tương tác đa dạng (Spot / Sort / Order)
window.METHODIK_QUIZ = [
  // Tuần 1 (0–6)
  ["Học viên nói “in den Park” khi đang chạy vòng bên trong. Quang làm gì trước?","Cho em vẽ điểm đầu và cuối, chưa yêu cầu nói tiếng Đức.","Ôn lại bảng der, den, dem rồi cho làm lại câu cũ.","Nếu vẽ sai, em cần đối chiếu hai cảnh. Nếu vẽ đúng, kiểm tra em chọn cách rồi chọn mạo từ ra sao."],
  ["Mục tiêu nào tách được đọc cảnh khỏi chọn mạo từ?","Chỉ đường chạy rồi nói câu tương ứng, ghi riêng hai kết quả.","Chia đúng dem và den trong mười câu đã ghi Wo hoặc Wohin.","Nhãn câu hỏi cho sẵn một phần quyết định. Hai kết quả cho biết cần hỗ trợ ở bước nào."],
  ["Cặp nào bác bỏ mẹo “cứ chuyển động là Akkusativ”?","Ich gehe im Lager. / Ich gehe ins Lager.","Ich bin im Lager. / Ich gehe ins Lager.","Giữ gehen ở cả hai câu để người học phải dựa vào quan hệ với nhà kho."],
  ["Muốn học viên tự nhận ra ranh giới, lớp nào cần hiện trước?","Đường chạy và cổng, sau đó mới hiện câu.","Màu quy ước cho Dativ và Akkusativ ngay từ đầu.","Màu gắn với cách tiết lộ đáp án trước khi người học đọc đường chạy."],
  ["Học viên nhìn chiếc hộp, chưa hiểu lời giao việc. Câu nào đo cách hiểu mà chưa cho đáp án?","Em chỉ giúp thầy đồng xu bắt đầu và kết thúc ở đâu.","Đồng xu đi vào nên em nói in die Box nhé?","Chỉ vị trí cho phép phản hồi bằng cử chỉ dù chưa nhớ mạo từ."],
  ["Em nói đúng nơi diễn ra và chọn Dativ nhưng viết in den Park. Gợi ý tiếp theo?","Der Park ở Dativ dùng mạo từ nào?","Quan sát lại xem người đó có chạy hay không.","Lỗi còn lại là hình thức der thành dem. Động tác chạy không quyết định cách."],
  ["Đổi sang sân trường. Cặp câu nào kiểm tra được chuyển giao?","Die Kinder laufen im Hof. / Die Kinder laufen in den Hof.","Die Kinder laufen im Hof. / Die Kinder spielen im Hof.","Cần cả hành động trong sân lẫn hành động hướng vào sân để phân biệt hai quan hệ."],
  // Tuần 2 (7–13)
  ["Muốn biết học viên tự tạo được câu sau ba ngày, chọn cách nào?","Đưa thẻ ca 08:30 và hỏi khi nào em bắt đầu, không hiện động từ.","Cho đọc câu mẫu rồi thay sieben bằng acht.","Thay số sau khi đọc mẫu còn giữ nguyên khung động từ. Ghi riêng lỗi giờ và lỗi quên an."],
  ["Mục tiêu nhớ chủ động nào có thể đo được?","Nhìn thẻ giờ mới, tự nói trọn câu có anfangen sau ba buổi.","Đọc lại câu đúng ba lần với giáo viên.","Số lượt đọc chỉ đo hoạt động đã làm, không cho thấy mức trợ giúp cần thiết khi nhớ lại."],
  ["Ca bắt đầu lúc 7 giờ, kết thúc lúc 15 giờ. Cặp nào khớp?","Ich fange um sieben an. Ich höre um fünfzehn Uhr auf.","Ich höre um sieben auf. Ich fange um fünfzehn Uhr an.","Hai câu có thể đúng về cấu trúc nhưng đổi nghĩa của lịch."],
  ["Thẻ kiểm tra nhớ động từ nên mở đầu bằng gì?","Đồng hồ kèm ý định “bắt đầu ca”, chưa lộ mẫu câu.","Ich fange um … an. kèm đồng hồ.","Khung đầy đủ chỉ còn kiểm tra giờ. Hãy cho khung sau một lần tự thử."],
  ["Học viên nói “Ich fange um sieben” rồi dừng. Làm gì để đo mức gợi ý cần thiết?","Chờ vài giây, gợi âm a nếu cần và ghi mức hỗ trợ.","Đọc ngay câu đầy đủ rồi đánh dấu em đã thuộc.","Tự hoàn tất, được nhắc âm và lặp lại mẫu là ba mức khác nhau."],
  ["Em nói đúng giờ nhưng quên an. Lượt sau nên làm gì?","Gợi phần cuối, đổi sang giờ mới rồi yêu cầu nói lại.","Cho thêm nhiều bài chỉ đọc giờ.","Phải gọi lại cả động từ tách, giữ đúng phần giờ đã đạt."],
  ["Kết quả nào phản ánh nhớ lâu hơn?","Hôm sau tự kể ca Chủ nhật, ghi số lần cần nhắc.","Vừa nhìn đáp án xong đọc lại không vấp.","Độ trễ và lịch mới làm giảm khả năng nhại lại câu vừa thấy."],
  // Tuần 3 (14–20)
  ["Em muốn đổi thứ Hai sang thứ Tư. Câu nào giữ đúng mục đích?","Können wir den Termin auf Mittwoch verschieben?","Ich möchte den Termin am Montag absagen.","Absagen chỉ hủy. Muốn dời lịch phải thống nhất thời điểm thay thế. Chấp nhận cách diễn đạt khác nếu đạt mục đích."],
  ["Đầu ra A1 nào vừa sức khi có lịch trước mặt?","Nêu ngày cũ, đề xuất ngày mới và xác nhận.","Giải thích chi tiết quy trình điều phối lịch cho cả phòng.","Yêu cầu đầu giới hạn thông tin và có kết quả cụ thể."],
  ["Khách không muốn hẹn lại. Chọn cụm đúng.","einen Termin absagen","einen Termin vereinbaren","Absagen là hủy, vereinbaren là thỏa thuận lịch."],
  ["Biểu diễn hành động verschieben như thế nào?","Gạch thứ Hai và chuyển cùng cuộc hẹn sang thứ Tư.","Chỉ gạch thứ Hai, không có ngày thay thế.","Việc chuyển sang ngày mới phân biệt dời lịch với hủy."],
  ["Lễ tân nói Mittwoch geht leider nicht. Học viên cần làm gì?","Geht es auch am Donnerstag?","Danke, dann bis Mittwoch.","Câu trả lời phải phản ánh thông tin thứ Tư vừa bị từ chối."],
  ["App nên phản hồi thế nào nếu học viên chỉ hủy lịch cũ khi đề yêu cầu dời?","Lịch cũ đã hủy. Em muốn đề nghị ngày nào thay thế?","Sai hoàn toàn. Đọc lại toàn bộ hội thoại.","Công nhận phần đã làm rồi nêu hành động còn thiếu."],
  ["Kiểm tra chuyển giao mẫu đặt lịch sang trường nghề bằng cách nào?","Đưa lịch giáo viên mới, cho tự thỏa thuận thời điểm.","Giữ nguyên hội thoại, đổi màu tên người gọi.","Cần xử lý dữ liệu mới và có thời điểm được hai bên chấp nhận."],
  // Tuần 4 (21–27)
  ["Câu nào kiểm tra tốt nhất việc đếm theo cụm?","Am nächsten Montag arbeite ich.","Morgen arbeite ich.","Morgen chỉ có một từ nên cả hai cách đếm đều dự đoán đúng. Cụm nhiều từ mới làm lộ giả thuyết sai."],
  ["Đầu ra nào kiểm tra quy tắc V2 trong câu kể?","Đưa cụm thời gian lên đầu và tự đặt lại động từ chia.","Đếm tổng số từ của câu.","V2 nói về vị trí theo thành phần, không phải số từ."],
  ["Câu kể nào đúng khi đưa nach der Pause lên đầu?","Nach der Pause arbeite ich weiter.","Nach der Pause ich arbeite weiter.","Cả cụm đầu là một thành phần, tiếp theo là động từ đã chia."],
  ["Khi kéo thẻ câu, nhóm nào nên đi cùng nhau?","Am nächsten Montag","Montag arbeite","Cụm chỉ thời gian có thể di chuyển như một khối."],
  ["Người học vừa đẩy ich lên trước arbeite sau Morgen. Nên hỏi gì?","Cụm nào đã chiếm vị trí đầu và động từ chia nằm ở đâu?","Câu này có bao nhiêu chữ cái?","Câu hỏi tập trung đúng chỗ xung đột giữa trạng ngữ và chủ ngữ."],
  ["Học viên tách am khỏi Montag. Gợi ý nào đúng trọng tâm?","Gộp hai từ chỉ một thời điểm rồi thử di chuyển lại.","Đổi ich thành wir.","Đổi chủ ngữ không giải quyết lỗi xác định thành phần."],
  ["Câu nào kiểm tra V2 ở ngữ cảnh mới?","Nach dem Unterricht fahre ich nach Hause.","Fahre ich nach dem Unterricht nach Hause?","Câu hỏi có hoặc không thường đưa động từ lên đầu nên không kiểm tra cùng mẫu."],
  // Tuần 5 (28–34)
  ["Cặp hình nào cho biết học viên thực sự đọc quan hệ?","Cùng chiếc khăn và bàn, một cảnh đang đặt, một cảnh đã đặt xong.","Hai phòng khác màu, một ảnh có người và ảnh kia chỉ có đồ đạc khác.","Đổi đồng thời phòng và đồ vật tạo đường tắt. Hãy kiểm tra lại bằng vật mới sau khi học."],
  ["Sau khi tắt chữ, phản ứng nào cho thấy hiểu hình?","Phân biệt cảnh đang đặt và cảnh vật đã nằm trên bàn.","Kể lại phòng bếp có mấy màu.","Chi tiết hình phải phục vụ sự khác biệt mà người học cần nói."],
  ["Cặp nào thể hiện vật đứng sau khi được đặt?","Ich stelle die Flasche auf den Tisch. Die Flasche steht auf dem Tisch.","Ich lege die Flasche auf den Tisch. Die Flasche liegt auf dem Tisch.","Đề yêu cầu vật ở tư thế đứng nên dùng cặp stellen / stehen; còn legen / liegen dùng khi đặt vật nằm ngang."],
  ["Khi nào nên mở lời chú thích trong lượt kiểm tra đọc hình?","Sau khi học viên tự dự đoán quan hệ.","Trước khi nhìn thấy vật.","Chú thích trước có thể khiến người học đọc đáp án thay cho quan sát."],
  ["Để biết học viên chú ý gì, câu hỏi nào ít dẫn dắt?","Em dựa vào chi tiết nào để chọn câu đó?","Em có thấy bàn tay đang đặt khăn xuống đúng không?","Câu thứ hai chỉ sẵn dấu hiệu cần nhìn."],
  ["Trên điện thoại, làm sao giữ được quan hệ không gian?","Hiện trọn vật và mặt bàn, cho mở lời sau khi chọn.","Phóng to riêng chiếc khăn, cắt mất mặt bàn.","Mặt bàn là mốc để hiểu giới từ."],
  ["Dùng hộp và kệ để kiểm tra. Nên thay đổi gì?","Đổi vật, giữ cặp hành động và kết quả rồi bỏ nhãn.","Đổi luôn động từ, góc máy, yêu cầu và loại quan hệ.","Đổi quá nhiều biến khiến khó biết điều gì gây lỗi."],
  // Tuần 6 (35–41)
  ["Cách nào phát hiện người học bỏ qua câu trả lời của bạn?","Mỗi người ghi riêng ca đã thống nhất rồi đối chiếu.","Yêu cầu cả hai đọc to lại đoạn hội thoại in sẵn.","Hai bản lịch cho thấy họ hiểu cùng một quyết định hay chưa. Đọc trôi chảy chưa kiểm tra được điều đó."],
  ["Nhiệm vụ đổi ca đạt khi nào?","Hai lịch cuối khớp nhau và đều thỏa ràng buộc.","Hai người nói đủ năm lượt.","Số lượt không cho biết ca có người trực được hay không."],
  ["A rảnh 8–12, B rảnh 10–14. Họ có thể cùng họp trọn một giờ nào?","10–11","12–13","Phần giao kéo dài từ 10 tới 12. Sau 12 giờ A không còn rảnh."],
  ["Vì sao nên che lịch bạn đối thoại?","Để mỗi người phải hỏi phần mình thiếu.","Để buộc học thuộc tất cả ngày trong tuần.","Khoảng trống thông tin tạo lý do để lắng nghe."],
  ["Bạn B báo chỉ đến được sau 12 giờ. Câu xác nhận nào hữu ích?","Passt es dir dann um dreizehn Uhr?","Dann treffen wir uns um elf, ja?","Một giờ chiều tôn trọng ràng buộc vừa thay đổi."],
  ["Hai lịch cùng giờ nhưng khác tên người trực. App nên yêu cầu gì?","Xác nhận ai nhận ca.","Luyện lại cách đọc giờ.","Phản hồi nhắm đúng trường đang mâu thuẫn."],
  ["Đổi sang nhận hàng. Yếu tố nào giữ được mục tiêu giao tiếp?","Bên giao và bên nhận có lịch riêng, cùng xác nhận khung giờ.","Cả hai chép lại lịch chung trên bảng.","Phải phối hợp dữ liệu của hai vai mới hoàn tất được nhiệm vụ."],
  // Tuần 7 (42–48)
  ["Bằng chứng nào cho thấy em nghe ra lời đính chính?","Ghi giờ cuối cùng và nhắc lại để người giao việc xác nhận.","Chép đúng con số đầu tiên trong câu.","Người nghe phải cập nhật quyết định. Nếu sai, đọc lại đoạn sau nein và cho so sánh với dự đoán."],
  ["Hai câu hỏi nghe nào tách được ý chính và chi tiết?","Người gọi cần làm gì? Giờ cuối cùng là mấy giờ?","Giờ nào? Lúc mấy giờ?","Hai câu hỏi về giờ đo cùng một chi tiết."],
  ["Trong fünfzehn và fünfzig, nên đo người nghe phân biệt số bằng cách nào?","Đọc số trong đơn hàng, yêu cầu ghi lượng đã nghe.","Đưa sẵn chữ số rồi yêu cầu đọc theo.","Đọc từ số có sẵn kiểm tra phát âm, không tách được khả năng nhận biết khi nghe."],
  ["Transcript nên xuất hiện lúc nào để hỗ trợ nghe độc lập?","Sau một lần nghe và ghi dự đoán.","Trước lượt nghe duy nhất.","Dự đoán ban đầu giúp phân biệt phần nghe được với phần đọc được."],
  ["Câu “Raum vier, nein, Raum fünf” yêu cầu đến phòng nào?","Phòng 5","Phòng 4","Nein báo hiệu người nói thay thông tin vừa đưa."],
  ["Người học chọn 14 giờ thay vì 14 giờ 40. Nên phát lại đoạn nào trước?","nein, erst um zwanzig vor drei","um vierzehn Uhr","Phần sau nein chứa thời gian đã sửa."],
  ["Nghe “Fünfzehn Kartons, Entschuldigung, fünfzig”. Xác nhận thế nào?","Also fünfzig Kartons, richtig?","Also fünfzehn Kartons, richtig?","Người nói đã sửa số lượng từ 15 thành 50."],
  // Tuần 8 (49–55)
  ["Người học chưa biết giờ đến. Câu nào giúp đồng nghiệp lập kế hoạch?","Ich weiß es noch nicht. Ich rufe Sie in zehn Minuten wieder an.","Ich komme später, weil mein Zug ausgefallen ist.","Câu thứ hai chỉ nêu lý do mà không giúp đồng nghiệp biết khi nào có thông tin mới. Câu đầu đưa ra mốc cập nhật cụ thể (10 phút nữa gọi lại) để đồng nghiệp chủ động sắp xếp."],
  ["Tiêu chí nào cho thấy trưởng ca có thể sắp xếp người thay?","Biết thời gian đến hoặc thời điểm cập nhật tiếp theo.","Nghe được hai mệnh đề phụ.","Cấu trúc câu không đảm bảo thông tin điều phối đã đủ."],
  ["Khi nghe chưa rõ giờ, chiến lược nào giúp thu hẹp chỗ vướng?","Meinen Sie acht oder achtzehn Uhr?","Ja, alles klar.","Câu thứ nhất nêu hai khả năng và mời người nghe xác nhận."],
  ["Khi nào nên lộ câu hỏi bất ngờ của trưởng ca?","Sau khi học viên tự báo lý do.","Trước khi học viên học thuộc cả hai vai.","Biến cố xuất hiện sau lượt đầu mới tạo nhu cầu ứng biến."],
  ["Trưởng ca hỏi “Können Sie früher kommen?”. Câu nào trả lời trực tiếp?","Leider nicht. Der nächste Bus kommt erst um acht.","Ich heiße Mai und arbeite heute.","Cần cho biết có thay đổi được thời gian hay không."],
  ["App nhận câu đúng ngữ pháp nhưng chỉ nói tàu hủy. Nên hỏi gì?","Wann wissen Sie mehr?","Động từ trong mệnh đề phụ nằm ở đâu?","Nhiệm vụ còn thiếu cam kết liên hệ hoặc thời gian đến."],
  ["Khi nào một nhánh hội thoại có thể kết thúc?","Hai bên thống nhất ai sẽ gọi lại và lúc nào.","Vừa dùng đúng một câu có weil.","Hội thoại có kết quả khi người nhận biết bước kế tiếp."],
  // Tuần 9 (56–62)
  ["Khi học viên nói nhầm 15 thành 50 thùng, ưu tiên gì?","Hỏi lại Fünfzehn oder fünfzig? và xác nhận số lượng.","Chờ hết buổi để chữa vị trí động từ trước.","Số lượng thay đổi đơn hàng. Khi thông tin đã rõ mới quay lại lỗi hình thức theo mục tiêu."],
  ["Đang luyện nói trôi chảy, lỗi đuôi tính từ không gây hiểu nhầm. Chọn cách nào?","Ghi lại và sửa sau lượt nói.","Ngắt ngay từng từ sai dù câu chưa xong.","Khi ý vẫn rõ, có thể bảo vệ mạch nói rồi quay lại lỗi đích."],
  ["Muốn học viên tự sửa “weil ich habe den Bus verpasst”, nên gợi gì trước?","Trong câu viết chuẩn với weil, động từ chia ở vị trí nào?","Đọc ngay nguyên câu chuẩn rồi chuyển chủ đề.","Gợi vị trí cho học viên cơ hội tự tìm habe trước khi có mẫu."],
  ["Trong lần tự sửa đầu, làm nổi gì?","Cụm động từ trong mệnh đề weil.","Mọi từ trong đoạn bằng cùng một màu.","Tín hiệu chọn lọc thu hẹp nơi cần kiểm tra."],
  ["Bằng chứng nào cho thấy học viên đã tiếp nhận góp ý?","Tự sửa câu và dùng cấu trúc trong lý do khác.","Gật đầu khi giáo viên đọc mẫu.","Gật đầu không cho biết người học có thể tái tạo cấu trúc."],
  ["Câu nào là mẫu viết chuẩn để thử lại?","…, weil der Bus zu spät gekommen ist.","…, weil der Bus ist zu spät gekommen.","Ở mệnh đề này, trợ động từ đã chia ist đứng cuối."],
  ["Em nói sai giờ hẹn và vị trí động từ. Ưu tiên nào hợp lý khi đang đặt lịch?","Xác nhận lại giờ ngay, sửa cấu trúc sau khi chốt.","Sửa mọi hình thức xong mới kiểm tra giờ.","Giờ sai có thể dẫn đến hành động sai ngay."],
  // Tuần 10 (63–69)
  ["Đề hỏi vì sao chọn nhà cung cấp B. Câu nào trả lời đủ?","Wir wählen B, weil B schon am Montag liefern kann.","Anbieter B. Lieferung am Montag.","Câu đầu nêu quan hệ quyết định và lý do một cách tường minh. Với đề chỉ yêu cầu liệt kê, gạch đầu dòng có thể đủ."],
  ["Đề “Nennen Sie zwei Gründe” đòi hỏi gì?","Hai lý do riêng biệt.","Một quyết định không có lý do.","Động từ nêu thao tác, zwei quy định số ý."],
  ["Mệnh lệnh nào đòi hỏi nêu căn cứ cho quyết định?","Begründen Sie Ihre Wahl.","Nennen Sie den Anbieter.","Nêu tên nhà cung cấp chưa giải thích vì sao chọn."],
  ["Khi đề dài, nên làm nổi chi tiết nào trước?","Động từ giao nhiệm vụ và số ý cần nêu.","Toàn bộ danh từ chuyên ngành với cùng màu.","Làm rõ yêu cầu giúp xác định dạng câu trả lời trước khi đọc dữ liệu."],
  ["Câu trả lời chỉ có “Anbieter B”. Nên hỏi gì nếu đề yêu cầu lý do?","Warum passt B zu unserem Termin?","Wie schreibt man Anbieter?","Thiếu căn cứ cho lựa chọn, chưa có bằng chứng lỗi chính tả."],
  ["Mẫu nhật ký luyện tập nào cho thấy trình tự và kết quả?","Zuerst habe ich die Ware geprüft. Danach habe ich zwei Fehler gemeldet.","Ware. Arbeit. Montag.","Động từ cùng dấu hiệu thời gian giúp người đọc theo dõi công việc."],
  ["Muốn kiểm tra khả năng hiểu yêu cầu với bảng ca, nên giữ gì?","Giữ động từ yêu cầu, thay dữ liệu và chấm bằng cùng tiêu chí.","Đổi luôn động từ yêu cầu nhưng giữ đáp án cũ.","Giữ thao tác giúp quan sát khả năng áp dụng vào dữ liệu khác."],
  // Tuần 11 (70–76)
  ["Chỉ còn năm phút. Cách nào kiểm tra được vận dụng?","Đưa nội quy mới và yêu cầu hỏi phép rồi quyết định hành động.","Đọc lại bảng chia dürfen thêm một lượt.","Bảng chia là phương tiện. Tình huống mới cho thấy người học có hiểu giới hạn và dùng được câu hỏi hay không."],
  ["Câu nào mô tả hành động A1 có thể quan sát?","Nhìn biển, hỏi Darf ich hier parken? rồi làm theo câu trả lời.","Hiểu sâu tất cả quy định.","Mục tiêu đầu quy định bối cảnh, lời nói và kết quả."],
  ["Bước nào nên được thiết kế trước theo cách lập kế hoạch ngược?","Tình huống cuối và bằng chứng đạt.","Số trang trình chiếu.","Khi đã biết sản phẩm cuối mới chọn được bước chuẩn bị cần thiết."],
  ["Tiết học bị giảm 15 phút. Nên cắt gì trước?","Phần lặp có cùng chức năng, giữ lượt tự thực hiện.","Mọi lượt vận dụng độc lập.","Cần giữ cơ hội quan sát đầu ra đã đặt."],
  ["Câu giao việc nào xác định rõ vai và kết quả?","Một người hỏi phép, người kia đọc biển. Cùng chốt nơi được đỗ.","Các em thực hành đi.","Người học biết ai làm gì và khi nào nhiệm vụ kết thúc."],
  ["Phần nào cần người đối thoại nhất?","Thương lượng giải pháp sau khi bị từ chối.","Ghép dürfen với đại từ.","Thương lượng phụ thuộc phản ứng của một người khác."],
  ["Bản 60 phút có thể giữ điều gì của bản 90 phút?","Cùng chuẩn đầu ra và tình huống cuối, giảm số lần luyện mẫu.","Cùng số slide nhưng bỏ phần đánh giá.","Thời lượng thay đổi vẫn có thể đo cùng một mục tiêu."],
  // Tuần 12 (77–83)
  ["Kết quả nào hữu ích nhất để quyết định sửa tiếp?","Số câu tự nói đúng ở cảnh mới sau một tuần kèm số lần nhắc.","Tỷ lệ bấm đúng ngay sau khi app vừa tô sáng đáp án.","Điểm tức thì có thể đến từ màu hoặc trí nhớ ngắn hạn. Nếu chưa có dữ liệu, ghi lịch kiểm tra và để kết luận mở."],
  ["Chỉ số nào phù hợp nhất với năng lực tự nói?","Số câu đúng ý không nhắc trên tổng lượt thử mới.","Tổng số lần mở app.","Mở app là hành vi sử dụng, chưa đo năng lực ngôn ngữ."],
  ["Hai bộ thử tương đương nên được thiết kế ra sao?","Giữ độ khó và thao tác, đổi vật quen thuộc.","Một bộ chọn đáp án, một bộ viết đoạn dài.","Đổi loại phản hồi làm thay đổi cả yêu cầu của phép đo."],
  ["Muốn kiểm tra tác dụng của mũi tên, thay gì?","Chỉ bật hoặc tắt mũi tên, giữ các tín hiệu còn lại.","Thêm mũi tên, đổi ảnh, màu và câu hỏi cùng lúc.","Khi nhiều yếu tố thay đổi khó quy kết kết quả cho mũi tên."],
  ["Chỉ mới tự bấm thử, được kết luận gì?","Luồng phản hồi hoạt động trong những trường hợp đã thử.","Học viên sẽ nhớ lâu hơn.","Kiểm thử kỹ thuật chưa cung cấp dữ liệu học tập."],
  ["Phép thử hồi quy nào hữu ích sau khi sửa gợi ý?","Thử lại câu đúng, câu sai nghĩa và câu sai hình thức từng gặp.","Chỉ mở màn hình và nhìn tên bài.","Cần xem bản sửa có làm hỏng những nhánh vốn đúng hay không."],
  ["Bốn người làm tốt ngay sau bài nhưng chưa đo lại. Kết luận nào hợp lý?","Ghi tín hiệu ban đầu và hẹn đo với cảnh mới sau bảy ngày.","Khẳng định thiết kế hiệu quả lâu dài cho mọi lớp.","Mẫu nhỏ và thiếu lượt đo trễ chưa hỗ trợ kết luận rộng."],
  // Tuần 13 · DLL 1: Quản trị lớp & Sozialformen (84–90)
  ["Lớp có 12 học viên A1 cần luyện hỏi tên và nghề nghiệp trong 8 phút. Sozialform nào cho mỗi em nói nhiều nhất?","Kugellager hoặc Partnerarbeit xoay cặp.","Gọi lần lượt từng em đứng dậy trả lời giáo viên ở Plenum.","Ở Plenum, 11 người còn lại phải chờ; Kugellager cho 6 cặp nói đồng thời và đổi bạn sau mỗi 90 giây."],
  ["Sau khi giao nhiệm vụ cặp, câu nào kiểm tra hiểu (ICQ) tốt nhất?","Ihr arbeitet allein oder zu zweit? Wie viele Minuten habt ihr?","Alles klar? Habt ihr verstanden?","Học viên Việt Nam thường gật đầu “Ja” dù chưa rõ cách làm; câu hỏi ngắn cụ thể buộc các em xác nhận đúng quy tắc."],
  ["Khi giao một hoạt động phức tạp lần đầu ở trình độ A1, nên làm gì trước khi bấm giờ?","Làm mẫu 1 lượt (Vormachen) với một học viên trước lớp.","Đọc nhanh một đoạn hướng dẫn dài bằng tiếng Đức rồi bảo bắt đầu.","Làm mẫu trực quan giúp học viên thấy rõ thao tác mà không cần giải thích dài dòng."],
  ["Trong lúc cả lớp đang làm Partnerarbeit, vai trò chính của giáo viên là gì?","Đi quan sát kín đáo, hỗ trợ khi kẹt và ghi chép lỗi đích để sửa chung sau.","Đứng trên bục giảng và sửa lớn tiếng từng lỗi nhỏ của mỗi cặp.","Can thiệp liên tục làm gián đoạn tương tác; quan sát giúp thu thập dữ liệu thật cho pha Feedback."],
  ["Phát hiện mình đang nói chiếm 60% thời lượng giờ dạy. Bước sửa trực tiếp nhất là gì?","Chuyển phần sửa bài tập và luyện mẫu sang so sánh theo cặp trước khi chốt nhanh ở Plenum.","Nói nhanh hơn để kịp thêm nhiều bài tập.","Nói nhanh hơn vẫn là giáo viên nói; chuyển sang cặp mới thực sự trả lại thời lượng cho học viên."],
  ["Khi cả lớp đang ồn vì Klassenspaziergang và cần dừng hoạt động, cách nào chuyên nghiệp nhất?","Dùng tín hiệu đã thống nhất (giơ tay, bấm chuông nhỏ hoặc đếm ngược).","Quát thật to át tiếng học viên cho đến khi lớp im.","Tín hiệu nhất quán tạo thói quen lớp học tích cực mà không gây căng thẳng hay mệt giọng."],
  ["Khi nào nên dùng Einzelarbeit (EA) trước khi vào Partnerarbeit (PA)?","Khi cần 1–2 phút suy nghĩ ý tưởng hoặc đọc/nghe lượt đầu (Think–Pair–Share).","Không bao giờ dùng EA trong lớp giao tiếp.","Chuẩn bị cá nhân ngắn giúp học viên rụt rè có sẵn ý trước khi trao đổi với bạn."],
  // Tuần 14 · DLL 2: Binnendifferenzierung & Lernersprache (91–97)
  ["Trong cùng một lớp A2, 4 bạn làm xong bài viết trong 4 phút còn 4 bạn mới viết được nửa. Xử lý nào theo chuẩn DLL 2?","Giao thêm Pufferaufgabe (câu hỏi mở rộng) cho nhóm xong sớm và đặt Hilfekarte cho nhóm cần hỗ trợ.","Dừng ngay cả lớp lại để cả lớp cùng chữa khi nhóm chậm chưa viết xong.","Pufferaufgabe giữ nhịp chung mà không gây áp lực hay bỏ rơi nhóm chậm."],
  ["Hilfekarte (thẻ trợ giúp) nên đặt ở đâu để học viên yếu không thấy ngại?","Đặt chung ở góc bàn hoặc lật úp trên bàn — ai cần thì chủ động lật xem.","Đứng lên đọc tên các bạn yếu và phát riêng cho từng người.","Cho người học tự chọn mức hỗ trợ giúp bảo vệ động lực và rèn tính tự chủ (Lernerautonomie)."],
  ["Học viên mới học tiếng Đức nói “Ich habe 20 Jahre” (ảnh hưởng tiếng Anh/Pháp/Việt). Theo DLL 2, nên nhìn nhận lỗi này thế nào?","Là dấu hiệu bình thường của Lernersprache — học viên đang vận dụng vốn ngôn ngữ sẵn có để suy luận.","Là dấu hiệu học viên không tập trung nên phải chép phạt 10 lần.","Nhận diện đúng nguồn giao thoa giúp giáo viên tạo đối chiếu ngắn gọn và hiệu quả hơn nhiều so với phê bình."],
  ["Phân hóa trình độ (Binnendifferenzierung) trong một nhiệm vụ nói được thiết kế như thế nào?","Giữ chung tình huống giao tiếp, nhưng nhóm A được dùng khung Redemittel còn nhóm B nói tự do thêm lý do.","Cho nhóm giỏi học bài B2 còn nhóm yếu học lại bảng chữ cái A1.","Phân hóa theo mức hỗ trợ (Scaffolding) vẫn giữ sự gắn kết của cả lớp trong cùng chủ đề."],
  ["Khi nào việc liên hệ tiếng Anh hoặc tiếng Việt (Mehrsprachigkeit) có ích trong lớp DaF?","Khi so sánh ngắn gọn điểm giống/khác giúp nhận ra mẫu nhanh (ví dụ: từ quốc tế hoặc vị trí động từ).","Khi dịch toàn bộ bài đọc từng chữ sang tiếng Việt ngay từ đầu.","Khai thác đa ngôn ngữ có chọn lọc giúp tăng tốc độ hiểu mà không tạo thói quen phụ thuộc dịch."],
  ["Một học viên học rất chậm từ vựng mới dù chăm chỉ chép lại nhiều lần. Gợi ý chiến lược học (Lernstrategie) nào hữu ích hơn?","Học theo cụm có ngữ cảnh, dùng thẻ tự kiểm tra (Abruf) và ôn cách quãng 1–3–7 ngày.","Chép mỗi từ đơn lẻ ra giấy 50 lần trong một tối.","Chép máy móc tốn thời gian nhưng ít kích hoạt gợi nhớ chủ động."],
  ["Làm sao biến một bài tập trên web DL hỗ trợ được cả người mạnh lẫn người yếu?","Cung cấp nút gợi ý 2 tầng (gợi ý nhẹ → khung mẫu) và thêm 1 thử thách mở rộng không bắt buộc.","Chỉ hiển thị đúng 1 mức rất khó để thử thách học viên.","Gợi ý theo tầng giúp mỗi người tự điều chỉnh mức giàn giáo phù hợp."],
  // Tuần 15 · DLL 3: SOS-Modell & Semantisierung (98–104)
  ["Thứ tự chuẩn của mô hình SOS khi dạy ngữ pháp quy nạp là gì?","Sammeln (gặp trong ngữ cảnh) → Ordnen (tự xếp nhóm) → Systematisieren (tự rút quy tắc).","Systematisieren (giảng công thức) → Sammeln → Ordnen.","SOS đi từ ngữ cảnh thật để học viên tự phát hiện quy luật trước khi hệ thống hóa."],
  ["Ở bước Sammeln cho chủ điểm Perfekt với haben/sein, giáo viên nên đưa gì trước?","Một đoạn tin nhắn kể cuối tuần có tự nhiên 6 động từ ở thì Perfekt.","Bảng chia quá khứ của 50 động từ bất quy tắc.","Ngữ cảnh có nghĩa giúp học viên hiểu nội dung trước khi chú ý tới hình thức."],
  ["Cách giải nghĩa (Semantisierung) nào phù hợp nhất cho từ “verschieben” ở lớp A1–A2 mà không dịch sang tiếng Việt?","Vẽ lịch thứ Hai gạch chéo và mũi tên chuyển sang thứ Tư kèm câu ví dụ ngắn.","Đọc định nghĩa từ điển Duden dài ba dòng ở trình độ C1.","Trực quan hóa bằng lịch rõ ngay lập tức và khớp với trình độ A1–A2."],
  ["Sau khi giải nghĩa từ “pünktlich” bằng ngữ cảnh (Termin um 8:00, er kommt um 7:58), câu kiểm tra hiểu (CCQ) nào tốt nhất?","Wenn ich um 8:30 komme, bin ich pünktlich oder zu spät?","Verstehst du das Wort pünktlich?","CCQ kiểm tra thật sự xem học viên đã nắm ranh giới nghĩa hay chưa."],
  ["Khi học viên ở bước Systematisieren rút ra quy tắc còn thiếu một ngoại lệ nhỏ, giáo viên nên làm gì?","Khen phần các em tự phát hiện đúng, bổ sung ngắn gọn ngoại lệ rồi chuyển ngay sang luyện dùng.","Quay lại giảng lại toàn bộ lý thuyết từ đầu trong 20 phút.","Giữ đà khám phá và dành thời gian cho thực hành ngôn ngữ."],
  ["Cặp từ “billig – teuer” nên được Semantisierung nhanh nhất bằng kỹ thuật nào?","Cặp đối lập (Antonyme) kèm thẻ giá minh họa (2 € vs 200 €).","Giải thích dài dòng bằng khái niệm kinh tế học.","Đối lập trực quan giúp ghi nhớ cùng lúc hai từ trong một mạng nghĩa."],
  ["Khi nào dạy diễn dịch (đưa quy tắc ngắn trước) vẫn chấp nhận được?","Khi quy tắc quá phức tạp khó tự suy ra hoặc tiết học ôn tập rất gấp, nhưng vẫn phải gắn ví dụ và luyện dùng ngay.","Luôn luôn đọc chép quy tắc trước ở mọi buổi học.","SOS là ưu tiên chính của DLL 3, nhưng giáo viên linh hoạt chọn cách hợp lý theo đối tượng và thời lượng."],
  // Tuần 16 · DLL 3 Goethe VN: Phonetik · Laute(r) bitte! (105–111)
  ["Theo nguyên tắc của Laute(r) bitte!, bước đầu tiên khi luyện cặp nguyên âm dài/ngắn (Staat – Stadt) là gì?","Luyện tai phân biệt (Hören vor Sprechen) bằng cặp tối thiểu trước khi cho phát âm.","Bắt học viên đọc to từng từ một ngay khi chưa phân biệt được sự khác nhau.","Nếu tai chưa nghe ra độ dài/căng khác nhau, học viên không thể tự điều chỉnh miệng."],
  ["Học viên Việt Nam thường đọc “kommst” mất âm cuối -st. Kỹ thuật nào trong Phonetik giúp khắc phục hiệu quả?","Ghép ngược từ cuối lên (Rückwärtsaufbau: -t → -st → kommst) kèm nhấn nhẹ hơi cuối.","Nhắc chung chung “đọc rõ hơn đi em” rồi cho qua.","Tách cụm phụ âm cuối và ghép ngược giúp cơ miệng làm quen dần mà không bị nuốt âm."],
  ["Ngữ điệu (Satzmelodie) tự nhiên của câu hỏi có từ để hỏi “Wo wohnst du?” đi theo hướng nào?","Đi xuống nhẹ ở cuối câu (↘), không lên giọng gắt.","Luôn đi lên cao vút ở cuối câu (↗).","Khác với câu hỏi Ja/Nein (↗), W-Frage chuẩn thường có ngữ điệu đi xuống (↘) giống câu trần thuật."],
  ["Để học viên cảm nhận rõ sự khác biệt giữa nguyên âm dài (bieten) và ngắn (bitten), kết hợp cử chỉ nào hiệu quả?","Kéo giãn hai tay chậm cho nguyên âm dài, vỗ tay dứt khoát một nhịp cho nguyên âm ngắn.","Đứng yên đọc đều đều không thay đổi nhịp.","Kết hợp vận động tay (Körperbewegung) giúp khắc sâu nhịp dài–ngắn rất nhanh."],
  ["Khi nào nên đưa bài luyện phát âm vào giáo án?","Tích hợp 5 phút ngắn đều đặn mỗi buổi gắn với từ/câu đang học trong bài.","Dồn toàn bộ phát âm vào một buổi duy nhất cuối khóa B1.","Luyện đều 5 phút gắn ngữ cảnh tạo thói quen phát âm tự nhiên ngay từ A1."],
  ["Một học viên ngại phát âm sai trước lớp khi sửa âm ü/ö. Nên chọn hình thức luyện nào trước?","Cho cả lớp đọc đồng thanh (Chor-Sprechen) vài lượt trước khi luyện theo cặp.","Gọi riêng em đó đứng lên đọc lại 10 lần trước cả lớp.","Chor-Sprechen tạo vùng an toàn để học viên thử khẩu hình mới không sợ xấu hổ."],
  ["Học viên đọc “verstehen” nhấn nhầm vào “ver-”. Quy tắc nào giúp em nhớ nhanh?","Tiền tố không tách (be-, ge-, er-, ver-, zer-) KHÔNG bao giờ nhận trọng âm — trọng âm rơi vào gốc động từ.","Mọi từ tiếng Đức đều nhấn vào âm tiết đầu tiên.","Nắm nhóm tiền tố tách (nhấn) vs không tách (không nhấn) giải quyết hàng trăm động từ A1–B1."],
  // Tuần 17 · DLL 4 & 5: Giáo trình & 3 pha kỹ năng (112–118)
  ["Điểm khác biệt cốt lõi giữa Übung và Aufgabe theo DLL 4 là gì?","Übung luyện một cấu trúc ngôn ngữ cụ thể; Aufgabe có bối cảnh, mục đích giao tiếp và kết quả thật.","Übung là bài tập về nhà; Aufgabe là bài làm trên lớp.","Phân biệt rõ giúp giáo viên không dừng lại ở bài điền mà luôn dẫn tới giao tiếp thật."],
  ["Trình tự tiến hóa độ khó chuẩn của bài luyện (Übungstypologie) là gì?","Geschlossen (đóng: chọn/nối) → Halboffen (nửa mở: điền/biến đổi có khung) → Offen (mở: tự tạo câu).","Offen → Geschlossen → Halboffen.","Đi từ đóng sang mở tạo giàn giáo an toàn trước khi học viên tự sản sinh ngôn ngữ."],
  ["Mục đích chính của pha “Vor dem Lesen / Hören” là gì?","Kích hoạt vốn hiểu biết sẵn có (Vorwissen), đoán nội dung từ tranh/tiêu đề và gỡ từ khóa cản trở.","Dịch toàn bộ bài đọc sang tiếng Việt trước khi học viên tự đọc.","Pha Vor giúp học viên bước vào văn bản với tâm thế chủ động và biết mình cần tìm gì."],
  ["Lượt đọc/nghe đầu tiên (Globalverstehen) nên giao nhiệm vụ gì?","Nối tiêu đề phù hợp hoặc trả lời câu hỏi tổng quát (Ai nói với ai? Về chủ đề gì?).","Điền chính xác từng mạo từ và số điện thoại nhỏ nhất trong bài.","Globalverstehen giảm áp lực hiểu 100% từ và rèn kỹ năng nắm ý chính thực tế."],
  ["Trang sách Netzwerk neu có 1 bài điền từ 8 câu hơi lặp. Theo DLL 5, giáo viên nên làm gì?","Giữ 4 câu tiêu biểu cho làm nhanh theo cặp, rồi biến 4 câu còn lại thành câu hỏi cá nhân hóa để hai bạn hỏi nhau.","Bắt buộc làm đủ từng dòng trong sách không được bỏ dù lớp đã chán.","DLL 5 khuyến khích thích ứng giáo trình (Adaptation) theo mục tiêu và thực tế lớp học."],
  ["Hoạt động nào phù hợp nhất cho pha “Nach dem Lesen” sau khi đọc một tin tuyển dụng Ausbildung?","Đóng vai gọi điện hỏi thêm 2 thông tin còn thiếu hoặc viết 3 dòng phản hồi xem có hợp với mình không.","Đóng sách lại và chuyển ngay sang chủ đề hoàn toàn khác.","Pha Nach chuyển thông tin vừa tiếp nhận (Rezeption) thành sản sinh ngôn ngữ (Produktion)."],
  ["Trong kỹ năng viết theo quy trình (Prozessorientiertes Schreiben), bước nào thường bị bỏ qua nhất?","Lập dàn ý ngắn, tự kiểm tra/sửa chéo theo tiêu chí (Überarbeiten) rồi viết bản hoàn chỉnh.","Chấm điểm đỏ chi chít ngay trên bản nháp đầu tiên.","Cho học viên cơ hội tự sửa theo tiêu chí giúp các em học được nhiều hơn từ chính bài viết của mình."],
  // Tuần 18 · DLL 6 & 7: Lehrskizze & Prüfen/Evaluieren (119–125)
  ["Chuỗi 5 pha chuẩn của một giáo án Lehrskizze theo Goethe (DLL 6) là gì?","Einstieg → Erarbeitung → Übung → Transfer → Sicherung.","Sicherung → Transfer → Übung → Erarbeitung → Einstieg.","Chuỗi 5 pha đảm bảo lớp đi mượt từ dẫn nhập, khám phá, luyện tập tới vận dụng và tổng kết."],
  ["Một bảng Lehrskizze hữu ích bắt buộc phải tách rõ hai cột nào?","Lehraktivität (GV làm gì) và Lernaktivität (HV làm gì) kèm Sozialform.","Chỉ cần ghi số trang sách giáo khoa và số phút.","Tách cột GV và HV giúp phát hiện ngay nếu giáo viên đang làm thay việc của học viên."],
  ["Đánh giá quá trình (Formative Evaluation) khác đánh giá tổng kết (Summative Evaluation) ở điểm nào?","Formativ diễn ra trong quá trình học để điều chỉnh cách dạy/học (không lấy điểm quyết định); Summativ đánh giá kết quả cuối chặng.","Formativ luôn là bài thi 90 phút có điểm số chính thức.","Kết hợp cả hai giúp giáo viên sửa kịp thời thay vì chờ đến cuối khóa mới thấy hổng."],
  ["Khi chấm bài nói B1 của một học viên nói trôi chảy, đủ ý, dễ hiểu nhưng thỉnh thoảng sai đuôi tính từ, nên chấm thế nào theo tiêu chí Goethe?","Cho điểm cao ở Erfüllung, Interaktion, Aussprache và chỉ trừ nhẹ ở mục Strukturen.","Cho trượt ngay lập tức vì còn lỗi ngữ pháp.","Hệ thống tiêu chí Goethe đánh giá đa chiều, ưu tiên khả năng hoàn thành nhiệm vụ giao tiếp."],
  ["Vì sao nên công bố tiêu chí chấm (Bewertungskriterien) TRƯỚC khi học viên làm bài viết/nói?","Để học viên biết rõ bài tốt cần đạt những gì và tự kiểm tra trước khi nộp.","Không nên công bố vì sợ học viên làm đúng hết.","Tiêu chí minh bạch biến việc kiểm tra thành công cụ định hướng học tập."],
  ["Một câu hỏi trắc nghiệm kiểm tra Đọc hiểu có 2 đáp án đều đúng nếu suy luận ngoài văn bản. Lỗi này thuộc về tiêu chí nào của đề thi?","Độ rõ ràng & khách quan (Objektivität / Eindeutigkeit) — đáp án phải căn cứ duy nhất vào văn bản.","Đề càng gây tranh cãi càng hay.","Câu hỏi tốt chỉ có một đáp án đúng duy nhất dựa trên bằng chứng trong bài."],
  ["Cách hiệu quả nhất để tự nâng tay nghề mà không cần dự lớp offline 15 triệu sau khóa này là gì?","Định kỳ tự ghi âm 10 phút giờ dạy, chấm bằng phiếu tự quan sát Goethe và làm 1 PEP nhỏ mỗi tháng.","Đọc thuộc lòng lý thuyết một lần rồi cất đi không áp dụng.","Triết lý cốt lõi của Goethe DLL là vòng lặp Thực hành → Quan sát → Phản tư → Điều chỉnh."]
];

// 18 hoạt động tương tác đa dạng (mix 3 loại: spot = Soi lỗi lớp học, sort = Phân loại nhanh, order = Sắp xếp quy trình)
window.METHODIK_ACTIVITIES = [
  {
    type: "sort", title: "Phân loại nhanh: Lỗi hiểu cảnh hay Lỗi biến cách?",
    instruction: "Bấm chọn nhóm đúng cho từng biểu hiện của học viên ở bài Wo / Wohin:",
    groups: ["Lỗi hiểu cảnh (Wo/Wohin)", "Lỗi hình thức (Mạo từ/Cách)"],
    items: [
      ["Đề cho người chạy vòng bên trong công viên, nhưng học viên lại vẽ đường chạy từ ngoài cổng đi vào", 0],
      ["Chỉ đúng chạy bên trong công viên, nói Dativ nhưng viết “in den Park”", 1],
      ["Hễ thấy động từ laufen/gehen là tự động chọn Akkusativ", 0],
      ["Biết là Wohin + Akkusativ nhưng nhầm giống thành “in die Park”", 1]
    ],
    feedback: "Tách đúng hai nhóm giúp Quang không tốn thời gian ôn lại bảng mạo từ khi học viên thực ra đang hiểu sai đường chạy (và ngược lại)."
  },
  {
    type: "order", title: "Sắp xếp trình tự kiểm tra trí nhớ chủ động",
    instruction: "Sắp xếp 4 bước kiểm tra khả năng tự tạo câu với động từ tách anfangen theo đúng thứ tự:",
    steps: [
      "Đưa tín hiệu tối giản (chỉ đồng hồ 06:45, chưa hiện khung câu)",
      "Chờ 3–5 giây cho học viên tự thử nói trọn câu",
      "Nếu thiếu “an”, chỉ gợi nhẹ phần cuối rồi mới mở mẫu đầy đủ",
      "Ghi mức hỗ trợ và hẹn gọi lại ở giờ mới sau 1–3–7 buổi"
    ],
    feedback: "Cho tự thử trước khi lộ mẫu (Retrieval Practice) và ghi mức hỗ trợ mới đo được trí nhớ thật."
  },
  {
    type: "sort", title: "Phân loại cụm từ Termin theo hành động trên lịch",
    instruction: "Xếp từng câu tiếng Đức vào đúng ý định giao tiếp:",
    groups: ["Đặt lịch (Vereinbaren)", "Dời lịch (Verschieben)", "Hủy lịch (Absagen)"],
    items: [
      ["Kann ich einen Termin für Freitag bekommen?", 0],
      ["Können wir den Termin auf Mittwoch legen?", 1],
      ["Ich muss den Termin leider absagen.", 2],
      ["Geht es statt Montag auch am Donnerstag?", 1]
    ],
    feedback: "Khi học viên gắn mỗi cụm với thao tác cụ thể trên lịch, các em sẽ không nhầm absagen (xóa) với verschieben (chuyển ngày)."
  },
  {
    type: "spot", title: "Soi lỗi lớp học: Dạy quy tắc V2",
    instruction: "Đọc đoạn hội thoại lớp A1 dưới đây và bấm vào DÒNG xử lý chưa chuẩn phương pháp Goethe:",
    lines: [
      { role: "HV", text: "Morgen ich arbeite im Krankenhaus." },
      { role: "GV", text: "Sai rồi! Trong tiếng Đức phải đảo ngữ. Em nhớ quy tắc: từ thứ nhất là trạng từ thì từ thứ hai luôn là động từ." },
      { role: "HV", text: "Vậy “Am arbeite Montag ich” đúng không thầy?" },
      { role: "GV", text: "Ồ không, Am Montag đi liền nhau..." }
    ],
    target: 1,
    feedback: "Dòng 2 mắc lỗi giải thích “từ thứ nhất / từ thứ hai” thay vì “thành phần (Satzglied)”. Điều đó khiến học viên đếm từng từ và tách nhầm “Am” khỏi “Montag”."
  },
  {
    type: "sort", title: "Phân loại chi tiết hình minh họa legen / liegen",
    instruction: "Chi tiết nào NÊN GIỮ và chi tiết nào NÊN BỎ trong cặp hình minh họa bài học?",
    groups: ["Nên giữ (Tín hiệu cốt lõi)", "Nên bỏ (Gây nhiễu / Lộ đáp án)"],
    items: [
      ["Cùng chiếc khăn, cùng mặt bàn và cùng góc nhìn", 0],
      ["Tô màu đỏ cho Akkusativ và màu xanh cho Dativ ngay từ lượt đoán", 1],
      ["Bàn tay đang hạ khăn xuống (cảnh 1) vs khăn nằm yên (cảnh 2)", 0],
      ["Đổi phòng bếp màu vàng ở ảnh 1 sang phòng khách màu xanh ở ảnh 2", 1]
    ],
    feedback: "Giữ cố định bối cảnh và bỏ dấu hiệu màu lộ đáp án buộc học viên thực sự quan sát hành động vs trạng thái."
  },
  {
    type: "spot", title: "Soi lỗi lớp học: Hoạt động hội thoại đổi ca",
    instruction: "Bấm vào DÒNG khiến hoạt động cặp mất hoàn toàn tính giao tiếp thật (Information Gap):",
    lines: [
      { role: "GV", text: "Hôm nay hai bạn sẽ đóng vai đồng nghiệp đổi ca làm việc nhé." },
      { role: "GV", text: "Các em mở cùng trang 48, nhìn chung bảng lịch màu xanh và đọc theo hội thoại mẫu A–B." },
      { role: "HV A", text: "Kannst du am Dienstag meine Schicht übernehmen?" },
      { role: "HV B", text: "Ja, am Dienstag habe ich Zeit." }
    ],
    target: 1,
    feedback: "Khi cả hai nhìn chung một bảng lịch và đọc hội thoại in sẵn, không bên nào cần lắng nghe câu trả lời của bạn. Phải tách 2 phiếu lịch riêng có ràng buộc khác nhau."
  },
  {
    type: "order", title: "Sắp xếp quy trình dạy nghe 2 lượt có đính chính",
    instruction: "Xếp đúng thứ tự 4 bước để học viên tự bắt được thông tin đính chính khi nghe:",
    steps: [
      "Cho nghe lượt 1 để xác định ý chính (người gọi cần làm gì?)",
      "Cho nghe lượt 2 để ghi con số cuối cùng sau từ báo hiệu “nein”",
      "Yêu cầu học viên nhắc lại giờ xác nhận trước khi mở đáp án",
      "Mở transcript và phát lại đúng đoạn sau “nein” nếu còn nghe nhầm"
    ],
    feedback: "Luôn cho tự nghe và chốt dự đoán trước; transcript chỉ là công cụ đối chiếu ở bước cuối."
  },
  {
    type: "sort", title: "Phân loại phản ứng khi cuộc gọi báo trễ đổi hướng",
    instruction: "Câu nào giúp đối phương lập kế hoạch ca làm, câu nào còn thiếu thông tin điều phối?",
    groups: ["Giúp đối phương điều phối được", "Chưa đủ thông tin hành động"],
    items: [
      ["Ich weiß es noch nicht genau. Ich rufe Sie in 10 Minuten wieder an.", 0],
      ["Mein Zug hat Verspätung, es tut mir sehr leid.", 1],
      ["Ich schaffe es gegen 8:30 Uhr. Kann Lena kurz übernehmen?", 0],
      ["Der Bus ist leider ausgefallen.", 1]
    ],
    feedback: "Báo lý do chỉ là bước mở đầu; cuộc gọi đạt yêu cầu khi có giờ dự kiến hoặc cam kết thời điểm cập nhật."
  },
  {
    type: "sort", title: "Bảng quyết định Fehlerkorrektur (Sửa ngay vs Sửa sau)",
    instruction: "Phân loại tình huống nào cần làm rõ NGAY LẬP TỨC, tình huống nào ghi lại sửa SAU lượt nói:",
    groups: ["Làm rõ ngay (Ảnh hưởng nghĩa/việc)", "Ghi lại, gợi tự sửa sau lượt nói"],
    items: [
      ["Đang đặt đơn hàng, học viên nói nhầm 15 thành 50 thùng", 0],
      ["Đang kể chuyện cuối tuần (pha trôi chảy), nói sai đuôi tính từ", 1],
      ["Học viên hẹn nhầm 14:00 thay vì 16:00 trong vai lễ tân", 0],
      ["Đang báo lý do đi muộn rất rõ ý nhưng nói “weil ich habe…”", 1]
    ],
    feedback: "Nguyên tắc DLL 4: ưu tiên thông điệp giao tiếp trước, bảo vệ mạch nói ở pha Fluency rồi mới sửa hình thức."
  },
  {
    type: "sort", title: "Phân biệt động từ lệnh (Operatoren) ở Berufsschule",
    instruction: "Ghép yêu cầu đề bài vào đúng dạng câu trả lời cần thiết:",
    groups: ["Chỉ cần liệt kê (Nennen)", "Phải nối quyết định + lý do (Begründen)"],
    items: [
      ["Nennen Sie zwei Vorteile von Anbieter A.", 0],
      ["Begründen Sie Ihre Entscheidung für Lieferant B.", 1],
      ["Warum passt dieser Schichtplan besser? Erklären Sie.", 1],
      ["Welche zwei Dokumente fehlen? Nennen Sie sie.", 0]
    ],
    feedback: "Tách động từ lệnh trước khi đọc bảng số liệu giúp học viên không trả lời cụt khi đề đòi giải thích."
  },
  {
    type: "order", title: "Sắp xếp thứ tự Soạn ngược (Backward Design · DLL 6)",
    instruction: "Xếp đúng thứ tự 4 bước khi bắt đầu soạn một tiết dạy 90 phút:",
    steps: [
      "Chốt tình huống vận dụng cuối buổi (Transfer 15 phút) và bằng chứng đạt",
      "Xác định đúng từ vựng & cấu trúc tối thiểu phục vụ tình huống cuối",
      "Chọn các bước chuẩn bị và luyện tập (Erarbeitung → Übung) dẫn tới đầu ra",
      "Đánh dấu sẵn phần luyện lặp có thể cắt nếu lớp bị thiếu 15 phút"
    ],
    feedback: "Soạn ngược từ đầu ra đảm bảo dù thiếu giờ, học viên vẫn có đất để tự dùng tiếng Đức ở cuối buổi."
  },
  {
    type: "spot", title: "Soi lỗi đánh giá: Kiểm định một bài DL (PEP)",
    instruction: "Đọc báo cáo thử nghiệm dưới đây và bấm vào DÒNG kết luận vội vàng chưa có đủ bằng chứng:",
    lines: [
      { role: "GV", text: "Tuần trước mình thêm mũi tên màu đỏ vào bài Wo/Wohin cho 5 học viên thử." },
      { role: "GV", text: "Ngay sau khi bấm thử trên app, 5/5 em đều đạt 9/10 điểm." },
      { role: "GV", text: "Vậy là thiết kế mới chắc chắn giúp mọi học viên nhớ sâu lâu dài, mình nhân rộng hết cho toàn bộ khóa A2 luôn!" },
      { role: "Đồng nghiệp", text: "Khoan, tuần sau bỏ mũi tên màu và đổi đồ vật thì các em còn nói đúng không?" }
    ],
    target: 2,
    feedback: "Dòng 3 kết luận quá sớm: điểm tức thì khi còn mũi tên màu và cỡ mẫu 5 người chưa chứng minh hiểu sâu hay chuyển giao sau 7 ngày."
  },
  {
    type: "spot", title: "Soi lỗi lớp học (DLL 1): Giao việc & Redeanteil",
    instruction: "Bấm vào DÒNG giáo viên đang giao việc kém hiệu quả nhất trong lớp A1:",
    lines: [
      { role: "GV", text: "Bây giờ các em nhìn vào bảng nhé." },
      { role: "GV", text: "Hôm nay mình làm bài nhóm, các em cứ quay sang hỏi nhau về lịch làm việc rồi nhớ dùng đúng động từ tách, chia đúng ngôi, đừng quên giờ giấc rồi lát nữa ai xong trước thì nói thêm cuối tuần làm gì nữa nhé. Verstanden? Bắt đầu đi!" },
      { role: "HV A", text: "(Quay sang bạn thì thầm bằng tiếng Việt) Ủa thầy bảo làm gì vậy mày?" },
      { role: "HV B", text: "Chịu, hình như đọc bài..." }
    ],
    target: 1,
    feedback: "Câu giao việc nhồi quá nhiều ý trong 1 hơi, không chia bước, không làm mẫu (Vormachen) và chỉ hỏi “Verstanden?” thay vì kiểm tra hiểu bằng ICQ."
  },
  {
    type: "sort", title: "Phân loại biện pháp Binnendifferenzierung (DLL 2)",
    instruction: "Xếp từng công cụ vào đúng mục đích hỗ trợ trong lớp lệch trình độ:",
    groups: ["Giàn giáo cho nhóm cần hỗ trợ (Scaffolding)", "Mở rộng cho nhóm nhanh (Pufferaufgabe)"],
    items: [
      ["Hilfekarte chứa 4 khung câu Redemittel lật úp trên bàn", 0],
      ["Viết thêm 2 câu hỏi phản biện cho bạn đối thoại khi xong sớm", 1],
      ["Gợi ý sẵn động từ nguyên mẫu bên cạnh ô trống", 0],
      ["Chuyển đổi cùng nội dung từ ngôi “du” thân mật sang “Sie” trang trọng", 1]
    ],
    feedback: "Giữ chung mục tiêu lớp nhưng linh hoạt Hilfekarte và Pufferaufgabe giúp cả hai nhóm đều ở trong vùng phát triển gần."
  },
  {
    type: "order", title: "Sắp xếp quy trình SOS-Modell (DLL 3)",
    instruction: "Sắp xếp 4 bước dạy ngữ pháp quy nạp chuẩn Goethe theo đúng trình tự:",
    steps: [
      "Cho học viên đọc/nghe đoạn hội thoại thật và hiểu ý chính trước",
      "Sammeln: Yêu cầu gạch chân các câu chứa cấu trúc đích trong bài",
      "Ordnen: Học viên tự xếp các câu vừa tìm vào bảng 2 cột theo cặp",
      "Systematisieren: Học viên tự phát biểu quy tắc qua câu hỏi gợi mở trước khi GV chốt"
    ],
    feedback: "Đúng chuẩn SOS của Goethe DLL 3: luôn bắt đầu bằng nghĩa trong ngữ cảnh, rồi mới thu thập – sắp xếp – hệ thống hóa."
  },
  {
    type: "sort", title: "Phân loại lỗi phát âm Việt – Đức (Laute(r) bitte!)",
    instruction: "Xếp từng hiện tượng vào đúng nhóm lỗi để chọn bài tập 5 phút phù hợp:",
    groups: ["Độ dài nguyên âm (Vokallänge)", "Phụ âm cuối (Auslaut/Cluster)", "Ngữ điệu câu (Satzmelodie)"],
    items: [
      ["Đọc “bieten” (đề nghị) nghe giống “bitten” (xin lỗi/nhờ)", 0],
      ["Đọc “kommst” thành “kom”, nuốt mất cụm -st", 1],
      ["Lên giọng gắt ở cuối câu hỏi “Wo wohnst du?”", 2],
      ["Đọc “Staat” (nhà nước) ngắn y như “Stadt” (thành phố)", 0]
    ],
    feedback: "Nhận diện đúng 3 nhóm lỗi cốt lõi của người Việt giúp Quang chọn ngay bài tập Minimalpaar, Rückwärtsaufbau hoặc vẽ đường ngữ điệu ↗/↘."
  },
  {
    type: "order", title: "Sắp xếp 3 pha dạy Đọc / Nghe (DLL 4 & 5)",
    instruction: "Xếp đúng thứ tự 4 bước khi cầm một bài Lesen trong sách Netzwerk neu lên lớp:",
    steps: [
      "Vor dem Lesen: Nhìn tranh/tiêu đề đoán chủ đề, kích hoạt từ quen (chưa mở văn bản)",
      "Während (Global): Đọc lướt lượt 1 để chọn tiêu đề hoặc nắm ý tổng quát",
      "Während (Detail): Đọc lượt 2 tìm đúng thông tin chi tiết cần thiết",
      "Nach dem Lesen: Đóng bài đọc, thảo luận theo cặp liên hệ với bản thân"
    ],
    feedback: "Đi đủ 3 pha Vor → Während (Global rồi Detail) → Nach giúp bài đọc trở thành động cơ giao tiếp thay vì ngồi dịch chữ."
  },
  {
    type: "order", title: "Sắp xếp 5 pha giáo án Lehrskizze chuẩn Goethe (DLL 6)",
    instruction: "Xếp đúng thứ tự 5 pha chuẩn trong một tiết dạy 90 phút:",
    steps: [
      "Einstieg (Dẫn nhập, kích hoạt vốn hiểu biết sẵn có)",
      "Erarbeitung (Tiếp nhận ngữ cảnh, khám phá từ/ngữ pháp theo SOS)",
      "Übung (Luyện tập có hướng dẫn: đóng → nửa mở → mở)",
      "Transfer (Vận dụng tự do trong tình huống giao tiếp thật)",
      "Sicherung & Feedback (Tổng kết, phản hồi lỗi chung và giao ôn 1–3–7)"
    ],
    feedback: "Đây là khung xương chuẩn của mọi giờ dự giờ/Lehrprobe tại Goethe-Institut."
  }
];
