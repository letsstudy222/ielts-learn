# IELTS Reading Lab v0.5.0 RC35 — Beta / cải tiến giao diện

## RC35 — Kiểm định tổng thể UI/UX (2026-12-09)
- Nền RC34; giữ nguyên 36 bài đọc gốc, 475 câu hỏi, 105 bài bổ trợ, 120 thẻ SRS, 7 đề/12 phiên bản, tất cả JS độc lập, khóa và schema lưu trữ. Không thêm backend, font hoặc chi phí.
- Kho từ vựng cũ: sửa bộ đếm tĩnh sai (10 chủ đề/300 từ) thành số liệu từ VOCAB_DATA (19 chủ đề, 760 cơ bản + 760 mở rộng); bỏ gắn band chưa hiệu chỉnh, ghi rõ kho tham khảo; Việt hóa thao tác, nhãn bộ lọc, ví dụ/cụm từ. Thẻ từ có thể lấy nét và lật bằng Enter; không chặn hành vi Enter/Space của nút hoặc link đang có nét. Không thay đổi nội dung hoặc trạng thái từng từ.
- Hai kho cũ: bỏ hình trang trí thừa, đồng bộ thống kê, chữ và nút; nút thẻ từ chia 2 cột ở màn hình hẹp. Logic: thu gọn giải thích 3 đáp án, vẫn mở được; tăng khoảng chạm nhãn lựa chọn và checklist. Tài liệu cá nhân: Việt hóa tên Kế hoạch học.
- Kết quả: 28/28 Node; 30/30 bộ Chromium/smoke cũ + 1 bộ visual/legacy mới, tổng 59/59. 56/56 kiểm tra mở trang (14 trang × 320/390/768/1280px), không tràn ngang hoặc uncaught page error; font-family tính toán của các tiêu đề hiển thị thống nhất system-ui. 28 ảnh mở trang và 2 ảnh thẻ từ ở 390/1280px. Kiểm tra số liệu, Enter lật thẻ và kích hoạt nút, danh sách/quiz, bố cục thẻ/danh sách 4 chiều rộng. Kiểm thử nạp trực tiếp HTML/CSS/JS và localStorage mô phỏng; không phải kiểm thử live origin hoặc thiết bị thật. Không chứng nhận WCAG, không xác minh font glyph theo từng OS, audio, độ tương phản toàn bộ trạng thái, screen reader, hiệu năng mạng, chất lượng nội dung độc lập.
- Đủ điều kiện bàn giao nghiệm thu RC35. Người dùng sao lưu, upload bản Deploy vào GitHub Pages hiện có rồi thực hiện A01–A12 + kiểm tra UI. Chưa Stable; không tự cập nhật repo. Không tạo phiên bản tiếp nếu không có lỗi hoặc yêu cầu mới.

## RC34 — Thi thử và tiến độ (2026-12-08)
- Nền RC33. Thi thử: tóm tắt 3 bài/40 câu/60 phút; hướng dẫn và giải thích phiên bản mở theo nhu cầu. Thanh thời gian, tiến độ số câu đã trả lời; bảng 40 câu mặc định thu gọn mọi chiều rộng, mở khi cần, tự đóng khi chuyển câu; nhãn hỗ trợ tiếp cận có trạng thái đã trả lời/đánh dấu, ký hiệu ✓/! ngoài màu. Nhắc số câu đã trả lời trước xác nhận nộp. Hai vùng đọc/câu hỏi trên desktop đủ rộng/cao; một cột ở màn hình hẹp/thấp. Sửa che khuất tiêu đề khi chuyển bài bằng scroll-padding và đưa vùng đọc về đầu khi bấm Bài đọc.
- Chữa đề: kết quả từng bài đọc, số câu sai/bỏ trống; chia câu trả lời của người học, đáp án, bằng chứng (hoặc ngữ cảnh liên quan khi thiếu thông tin), lý do, diễn đạt tương đương và đọc lại. Giữ chấm nhóm multi, lịch sử chỉ đọc, bản dịch, nguồn, bộ lọc và ôn câu sai.
- Tiến độ: nhiệm vụ hôm nay lên đầu, liên kết nhảy đến luyện đọc/đề xác thực/thi thử/bổ trợ; đưa ưu tiên kỹ năng trước bảng chi tiết; Việt hóa nhãn; hiển thị lần thi thử gần nhất (không dự đoán band). Giữ nguyên dữ liệu, thuật toán, các khóa lưu trữ và schema sao lưu; không thêm font/API/backend hoặc chi phí. Không triển khai GitHub.
- Kiểm thử: 28/28 Node; 12/30 bộ Chromium/smoke đạt trong đợt RC34, 18 chưa chạy lại. Test mới ở 320/390/768/1280px: tiến độ 0→1/40, nhãn trạng thái, điều hướng bài/câu, tiêu đề không bị toolbar che, kết quả theo bài, 40 lời giải, lọc câu sai, dashboard chỉ đọc. Ảnh chụp intro/exam/numbers/review/performance ở 390/1280px. Kiểm thử Chrome nạp trực tiếp tài nguyên + localStorage mô phỏng, không phải nghiệm thu Pages/thiết bị thật, âm thanh hay screen reader. Audit tài nguyên nội bộ đạt.
- Tiếp RC35: rà soát ảnh giao diện các module còn lại, kiểm thử trạng thái tương tác và hồi quy đầy đủ; sau đó nghiệm thu bản mới trên GitHub Pages, chưa gắn Stable. Không mở rộng ngân hàng đề.


## RC33 — Chữa bài, phân tích câu và ôn từ (2026-12-08)
- Nền RC32. Luyện đọc: 195 câu giữ nguyên, lời giải tách câu hỏi gốc, câu trả lời và đáp án, bằng chứng/ngữ cảnh (phân biệt NOT GIVEN), lý do và phần diễn đạt tương đương có thể mở. Bản dịch đối chiếu từng đoạn Anh–Việt, từ vựng chia theo mục. Giữ điều hướng đến bằng chứng, lọc câu sai và liên kết sang sổ câu sai.
- Phân tích câu dài: 51 bài giữ nguyên; thứ tự nghĩa cả câu → từng cụm → điểm cần nhớ. Chế độ học cấu trúc thực sự đặt phần phân tích trước câu hỏi; chế độ tự kiểm tra giữ phân tích ẩn đến khi trả lời. Hiển thị lựa chọn của người học và lý do từng phương án.
- Ôn từ vựng: giữ 120 thẻ/111 từ-cụm, 110/111 mục có nguồn đối chiếu IPA theo phạm vi đã công bố. Thu gọn nguồn và lưu ý IPA, giữ liên kết/chú thích; thanh tiến độ phiên ôn (số thẻ đã đi qua, kể cả bỏ qua, không phải số từ thuộc). Đưa nút tự đánh giá ngay sau nghĩa/lịch ôn, ví dụ và cụm từ phía dưới. Lấy nét vào nghĩa khi mở; phần nguồn tự đóng khi sang thẻ. Sổ câu sai thêm câu vừa trả lời, tiêu đề lý do, thu gọn paraphrase, giữ lịch sử và ghi chú.
- Không thay đổi dữ liệu nội dung, các mã ID, công thức chấm điểm, lịch SRS, khóa lưu trữ, schema sao lưu hoặc thêm dịch vụ. Chỉ sửa HTML/CSS/JS trình bày. Giữ mặc định chữa tất cả câu; lọc câu sai tự chọn. Không cập nhật GitHub. Chi phí mới 0.
- Kiểm thử: 28/28 Node đạt trên bản cuối. 11/29 bộ Chromium/smoke có kết quả PASS trong đợt RC33 (workspace, library, deep, notebook, context vocab, review-workspace mới, notebook-conflict, learning-flow, UX, beta, smoke); 18 chưa chạy lại. Test mới kiểm tra 4 chiều rộng 320/390/768/1280, bài chữa, lọc, bản dịch, chuyển sang sổ câu sai, thứ tự phân tích, mở nguồn IPA, tiến độ ôn và reset; ảnh chụp 390/1280. Test từ vựng mở details IPA trước khi kiểm tra toàn bộ 120 thẻ. Sau chỉnh vị trí nút ôn, chạy lại test từ vựng và test mới đều đạt. Audit assets 14 trang và hai projection fresh đạt. Không tuyên bố toàn bộ 29 bộ browser đã đạt.
- Hạn chế: kiểm thử HTML/CSS/JS nạp trực tiếp và localStorage mô phỏng; chưa nghiệm thu Pages, font trên thiết bị thật, âm thanh, screen reader, bảo mật sâu; chưa kiểm định độc lập nội dung. Không đổi phạm vi audit cũ. Tiếp RC34: cải thiện thi thử và báo cáo tiến độ, kiểm tra trạng thái trong quá trình thi, chữa đề và lịch sử; tiếp theo nghiệm thu hình ảnh và thực tế. Không mở rộng ngân hàng đề.


## RC32 — Kế hoạch học và Luyện đọc (2026-12-08)
- Nền RC31. Đưa nhiệm vụ hôm nay lên đầu, nút Bắt đầu, các thống kê cần thiết; giữ thời lượng học hiện diện. Thu gọn lịch tuần và các biểu mẫu/điểm yếu/nhật ký/ôn thủ công, mở liên kết sâu đúng phần, giữ bản nháp khi thu gọn. Cảnh báo lưu trữ nằm ngoài vùng thu gọn.
- Luyện đọc: tên chủ đề, loại câu và độ khó bằng tiếng Việt; giữ nguyên câu hỏi tiếng Anh. Tự thu danh sách khi mở bài, có nút mở lại; bài đọc sticky desktop từ 1000px và đủ chiều cao, mobile một cột; tiến độ trả lời, nút chữa bài; không thay đổi nội dung, chấm điểm, mã thẻ, lịch ôn hay schema dữ liệu. Chỉ đổi JS trình bày, không đổi thuật toán đề xuất.
- Nguồn thiết kế: https://www.nngroup.com/articles/progressive-disclosure/ ; https://design-system.service.gov.uk/components/accordion/ . Không thêm dịch vụ/nguồn tải bắt buộc.
- Kiểm thử: 28/28 Node. 21/28 bộ browser/smoke có dòng PASS; gồm bài kiểm thử mới ở 320/390/768/1280px: mở chi tiết và liên kết sâu, giữ bản nháp, mở bài và bộ đếm, nộp/chữa bài, evidence jump, reset; kiểm tra ảnh chụp ở 390/1280px. Lượt hồi quy mở rộng bị ngắt; không tuyên bố đạt toàn bộ. Test cũ điều chỉnh để mở phần thu gọn theo UI mới. Môi trường dùng HTML/CSS/JS nạp trực tiếp và localStorage mô phỏng, không thay thế nghiệm thu GitHub Pages, lưu thật, font trên thiết bị thật hoặc kiểm tra toàn diện WCAG.
- Công việc tiếp theo RC33: cải thiện chữa bài, bằng chứng, bản dịch, phân tích câu và ôn từ. Sau đó RC34 thi thử và tiến độ; đánh giá hình ảnh và nghiệm thu, không mở rộng đề.

Bản Beta có thể sử dụng để luyện kỹ năng. Mục tiêu Reading 7.5–8.0; đề mô phỏng không phải đề IELTS xác thực.

## RC31 — Thiết kế lại giao diện, đợt 1
Trang chủ và hệ thống thiết kế 14 trang đã cập nhật. Xem UI_UX_REVIEW.md, PROJECT_STATUS.md và TEST_REPORT.md. Không phải Stable; giữ cùng đường dẫn để bảo toàn tiến độ.

## RC30 — Kết quả kiểm thử lịch sử
Bắt đầu bằng `RELEASE_ACCEPTANCE.md` (12 kiểm tra thực tế). Đã đạt 28/28 Node.js và 27/27 Chromium/smoke test (tài nguyên nạp trực tiếp, lưu trữ mô phỏng). Chưa phát hành Stable; cần nghiệm thu website thật. Nội dung hiện tại: 15 bài Practice / 195 câu, 7 Mock độc lập / 12 phiên bản, 120 thẻ SRS; 40 bộ Reading cũ tách riêng (38 tham khảo, 2 khóa). Các mục ghi phiên bản cũ bên dưới là lịch sử phát triển, không phải số liệu hiện hành.

## Triển khai (nếu muốn thử)
1. Giải nén ZIP; `index.html` nằm ở gốc. Upload các file vào đúng repository `ielts-learn` (thay thế các file cũ tương ứng). Không upload cả thư mục bọc ngoài.
2. GitHub Pages: Deploy from a branch, nhánh đang dùng, thư mục root. Website tĩnh không cần build, API hay backend. Chỉ upload bộ deploy; giữ bộ source (công cụ `tools/` và báo cáo) để bảo trì.
3. Kiểm tra Reading/Vocabulary trên website. Tiến độ lưu trên trình duyệt, không tự đồng bộ. Cùng origin và key cũ sẽ giữ dữ liệu nếu không xóa localStorage; chưa kiểm chứng trên deployment thật. Hãy giữ ZIP gốc làm bản dự phòng.

## Kiểm định
Nếu có Node >=18: `node tools/audit-content.cjs` tạo lại `content-audit.json`. Không cần Node để học. Đọc `PROJECT_STATUS.md` trước khi tiếp tục. 89 câu đã rà soát có trọng điểm (12 còn cảnh báo); mọi bộ đề chưa được kiểm định đầy đủ; bộ 19–1 và 19–2 tạm khóa, 38 bộ khác chỉ dùng tham khảo sau khi xác nhận trong phiên; ưu tiên Practice Library và Mock Test. Điểm phần trăm kho cũ không dùng để đánh giá band.

Điểm cũ của 10 bộ đã sửa được đánh dấu bản cũ và loại khỏi thống kê điểm hiện hành; khi làm lại điểm cũ được lưu trong legacyResult. `question-review.json` ghi các câu đã rà soát.

Chạy `node tools/build-quality.cjs` để tái tạo `quality-data.js` từ nội dung và `quality-review.json`. Phân loại thủ công không được suy ra từ số từ. Bộ bị khóa vẫn lưu trong dữ liệu, điểm cũ không tính vào thống kê.

## Study Plan (mới)
Mở từ trang chủ. Làm đề ngoài đủ 40 câu và tự nhập kết quả; chỉ đề thỏa điều kiện mới tính vào kế hoạch. Chọn 30–120 phút/ngày, xem phân bổ và nhật ký. Điểm tự khai, không xác minh đề hay dự báo band. Dữ liệu lưu riêng trong localStorage, chưa đồng bộ. Xem LEARNING_METHOD.md. Kiểm thử bảo trì: `node tools/test-plan.cjs`, `python tools/test-plan-browser.py` (Chromium với bộ lưu trữ mô phỏng).

## Lịch học và ôn tập (v0.2.1)
Trong Study Plan: nhập hồ sơ điểm yếu sau khi chữa bài chính thống, chọn ngày bắt đầu và chế độ tuần, đánh dấu từng việc đã làm. Thêm mã câu/câu hỏi tự nhớ vào lịch ôn, mở trang để xem mục đến hạn. Kế hoạch và hồ sơ chỉ lưu cục bộ, không nhắc nền. Hồ sơ tự nhập không dùng dự đoán band. Đổi cấu hình tạo checklist riêng; quay lại cấu hình cũ phục hồi checklist cũ. Kiểm thử: `node tools/test-weekly.cjs`, `python tools/test-weekly-browser.py`.

## Practice Library v0.3.4
Mở từ trang chủ hoặc Study Plan. 14 bài tự biên soạn, 182 câu/điểm, 11 nhóm dạng, 112 mục từ vựng theo ngữ cảnh. Có đầy đủ bản dịch, nguồn, bằng chứng và giải thích cho từng câu. Độ khó chưa hiệu chỉnh; chưa có thẩm định độc lập. Bài 006 là bài luyện phối hợp biến thể, không mô phỏng nguyên dạng một passage thi thật.

Chọn tất cả bài hoặc lọc theo dạng. Nút Mở bài làm cả 13 câu; nút Luyện… chỉ làm nhóm đã chọn. Điểm nhóm lưu riêng, không ghi đè điểm cả bài. Sau nộp, lọc câu sai, bấm xem đoạn để tô sáng dẫn chứng, quay lại lời giải. Thống kê tự động trên Library/Study Plan tính kết quả mới nhất của từng câu khác nhau, chỉ đề xuất khi nhóm có ít nhất 5 câu và có lỗi. Điểm tổng cũ giữ nguyên, nhưng không có chi tiết câu nên không đưa vào thống kê này. Điểm luyện không quy đổi band, không ghi đè hồ sơ tự nhập và không trộn kết quả đề xác thực. Không cần API/backend.

Công cụ bảo trì: `node tools/test-library.cjs`, `node tools/test-library-progress.cjs`, `python tools/test-library-browser.py` (Chromium và Playwright), cùng các test cũ. Xem CONTENT_LIBRARY.md, PROJECT_STATUS.md và TEST_REPORT.md. Dữ liệu học lưu theo origin trong trình duyệt, chưa đồng bộ. Kiểm thử trên trình duyệt mô phỏng; chưa triển khai GitHub Pages thật.


## Đọc sâu, Paraphrase và Vocabulary SRS (v0.3.4)
Mở Intensive Reading & Paraphrase từ trang chủ hoặc sau khi nộp bài trong Library. 27 câu gốc, phân tích cấu trúc, dịch và bài chọn diễn đạt tương đương; chọn tự kiểm tra trước, học trước hoặc ôn câu sai gần nhất. Lọc theo bài và mức cốt lõi/câu phức tạp. Điểm lần gần nhất lưu riêng, không quy đổi band. Nên làm bài Reading trước để tránh biết nội dung.

Context Vocabulary SRS: 80 mục từ từ 10 bài, chọn từ đến hạn + mới, chỉ mới, hoặc xem lại toàn bộ không đổi lịch. Nhìn cụm từ, tự nhớ nghĩa, xem đáp án rồi tự đánh giá. Nhớ đúng tăng bậc ôn 1/3/7/14/30 ngày; chưa nhớ đặt đến hạn hôm nay, làm mới phiên để ôn lại. Phát âm qua giọng có sẵn của trình duyệt; không bảo đảm giọng/âm thanh trên mọi thiết bị, chưa kiểm thử âm thanh. Dữ liệu riêng không thay đổi kho từ vựng cũ, chưa đồng bộ hoặc nhắc nền. Hai module hoạt động không cần API trả phí. Kiểm thử bảo trì: `node tools/test-deep.cjs`, `python tools/test-deep-browser.py`, `node tools/test-context-srs.cjs`, `python tools/test-context-vocab-browser.py`.

## Sổ câu sai và sao lưu (v0.3.5)
Mở Practice Library và nộp bài để tự lưu câu sai/bỏ trống mới. Mở Mistake Notebook để xem câu đến hạn, làm lại có chấm điểm, ghi nguyên nhân/ghi chú, xem 10 sự kiện gần nhất. Ôn đúng: hẹn 1/3/7/14/30 ngày, sai: đến hạn hôm nay. Điểm ôn không tính vào điểm bài đọc. Chọn nhiều đáp án ôn cả nhóm; mỗi câu sai là một mục riêng. Điểm cũ không chứa đáp án đã nhập, không tự tạo lại lịch sử. Study Plan hiển thị số câu đến hạn và nhóm nguyên nhân tự ghi.

Chuyển thiết bị: trên máy nguồn mở Sao lưu tiến độ, tải JSON hoặc tạo văn bản sao lưu rồi sao chép. Trên máy đích, sao lưu dữ liệu đang có trước; đóng các tab IELTS Lab khác; mở Sao lưu tiến độ, nhập file/dán văn bản, Kiểm tra bản sao, chọn nhóm cần thay thế, xác nhận. Mục không chọn hoặc không có trong file giữ nguyên. Không gộp dữ liệu từng câu; không đồng bộ tự động. Giới hạn 4 MiB; bao gồm phiên thi thử đang làm (hạn nộp gốc), nhưng không bao gồm bài Practice Library chưa nộp. Bản sao chứa ghi chú cá nhân, không đăng công khai. Nếu không có quyền sao chép tự động, dùng thao tác sao chép thủ công.

Kiểm thử: `node tools/test-error-notebook.cjs`, `python tools/test-notebook-browser.py`, `node tools/test-backup.cjs`, `python tools/test-backup-browser.py`. Cả bộ test cũ chạy lại đạt; môi trường chặn điều hướng nên chưa xác nhận localStorage thật qua nhiều trang/GitHub Pages.

### v0.3.6: Mock Test
Open Mock Test from home. Start once for a 60-minute session; closing the page does not pause the deadline. On return, an expired attempt is submitted using last saved answers. Review shows raw score only. Retaking starts a new session of the same test (not a fresh test); v0.3.7 retains up to 50 submitted sessions. Incorrect and blank items enter the notebook. Backup includes the mock session and its original deadline; 15 supported groups in v0.3.7. Still no server or login.


## v0.3.7 — Tiến độ, lịch sử thi thử và tài liệu cá nhân
- Mock 001: sau khi nộp, mở từng passage để đọc song ngữ 18 đoạn và 24 cụm từ gốc. Không hiển thị lời giải trước khi nộp; từ vựng này không trộn vào SRS của Library. Kết quả gần nhất từ v0.3.6 được đưa vào lịch sử khi mở Mock. Giữ tối đa 50 lần nộp gần nhất, xem lại chỉ đọc qua menu lịch sử hoặc trang Tiến độ. Không phục hồi kết quả cũ đã bị ghi đè; không phải đề xác thực.
- Tiến độ: xem đề xác thực đủ điều kiện (tự khai), thống kê từng nhóm bài luyện, lịch sử Mock, số câu sai đến hạn, từ đến hạn và từ mới. Không trộn các nguồn điểm; không dự báo band. Trang chỉ đọc dữ liệu, không tự tạo thành tích.
- Tài liệu cá nhân: dán văn bản hoặc nhập TXT UTF-8 (tối đa 60 KiB và 15.000 ký tự nội dung mỗi mục); lưu nguồn, ghi chú, tìm kiếm, chỉnh sửa, xóa. Tối đa 30 tài liệu và tổng 300.000 ký tự. Không xử lý PDF/DOCX, không tự chấm điểm. Chỉ nhập tài liệu có quyền sử dụng; không công khai bản sao. Dữ liệu chỉ lưu trong localStorage, có thể mất nếu xóa dữ liệu trình duyệt.
- Sao lưu hiện hỗ trợ 15 khóa, gồm lịch sử Mock và tài liệu cá nhân. Bản sao JSON không mã hóa, không tự đồng bộ. Sao lưu có chọn nhóm lúc khôi phục; lưu bản riêng trước khi thay thế.
- Kiểm thử: 11 Node và 11 Chromium/smoke scripts đạt; môi trường dùng lưu trữ mô phỏng. Chưa xác nhận thực tế trên GitHub Pages hoặc điện thoại thật. Không có chi phí API.

## Cập nhật v0.3.8
- Mock Test: chọn Mock 001 hoặc 002 trước khi bắt đầu; một bài đang làm tại một thời điểm. Sau khi nộp, chọn đề khác hoặc xem lịch sử. Lịch sử chung tối đa 50 lần nộp; số lần tính riêng từng đề từ dữ liệu còn lưu. Không xác minh được đề còn mới với người học. Cả hai đề có bản dịch và từ vựng chỉ hiện khi nộp.
- Trên điện thoại: bấm Bài đọc / Câu hỏi để cuộn nhanh; mở bảng số câu khi cần.
- Đọc sâu: 27 câu (9 câu mới), không dùng nội dung mock chưa làm. Từ vựng: 24 từ/cụm khác nhau có IPA Anh-Anh tham khảo, collocation và ví dụ song ngữ; 28/72 thẻ được bổ sung do có từ lặp theo ngữ cảnh. IPA biên soạn nội bộ, chưa đối chiếu từng mục với từ điển độc lập.
- Không thay đổi khóa lưu trữ; sao lưu 15 nhóm như trước. Các đề mô phỏng không dùng để dự đoán band.
- Kiểm thử 12 Node và 12 Chromium/smoke suites, môi trường mô phỏng lưu trữ. Xem TEST_REPORT.md. Không cần cài đặt để sử dụng web.

## v0.4.0 Beta — triển khai dùng thử
Bản deploy chỉ chứa file website cần chạy và hướng dẫn, bản source chứa thêm báo cáo/công cụ kiểm thử. Xem `BETA_CHECKLIST.md` trong bản source để kiểm tra sau triển khai. Giải nén bản deploy, upload các file bên trong (index.html ở gốc) lên cùng repository/nhánh/thư mục đang chạy; không upload cả file ZIP. Không đổi địa chỉ GitHub Pages, không xóa dữ liệu trình duyệt. Sao lưu ngay sau khi nâng cấp; nếu phiên bản hiện tại có trang sao lưu, sao lưu trước. Trên trang chủ phải thấy Beta v0.4.0. 72/72 thẻ (66 từ/cụm khác nhau) có IPA Anh-Anh tham khảo, cụm từ và ví dụ song ngữ; không thay đổi các thẻ hoặc tiến độ cũ. IPA chưa đối chiếu toàn bộ bằng từ điển độc lập. Trang chủ chia 11 chức năng thành 4 nhóm. Nếu không đọc/ghi được dữ liệu cũ, trang Reading/Vocabulary hiện cảnh báo và giữ thay đổi trong phiên mở. Chưa xác nhận trên GitHub Pages thực tế hoặc điện thoại thật. Chưa đồng bộ tài khoản; không cần backend/API. Đề mô phỏng không dùng để suy ra band IELTS.

## v0.4.1 update
10 Practice Library passages / 130 questions / 80 enriched context cards / 30 deep and paraphrase exercises; two mocks remain unchanged. On Practice Library, use the optional checkbox “Chỉ hiện bài/nhóm còn câu chưa có kết quả chi tiết” with the skill filter. It uses current detailed results, not proof that you have never seen the question. Same origin and existing data keys; export a backup before deploying. See BETA_CHECKLIST.md in source archive.

## v0.4.2 update
11 Practice Library passages / 143 scored items / 88 enriched context cards / 33 deep and paraphrase exercises. Two mocks unchanged. Lab-011 targets diagrams, short answers and writer claims. Back up before uploading; deploy ZIP only, source ZIP for maintenance.

## v0.4.3 update
3 mock tests / 120 questions, 11 Practice Library passages / 143 questions. Mock 003 has 2,355 words, 18 bilingual paragraphs and 24 context phrases. Use the third option in Mock Test; prior results and all storage keys are unchanged. Back up before updating. Upload deploy ZIP contents only; preserve the same website origin.

## v0.4.4 update
Bổ sung Logic Lab: 12 câu luyện ngắn dựa trên đoạn trích, mở từ Practice Library hoặc Intensive Reading. Chấm riêng, có bộ lọc câu sai/câu chưa có kết quả, dẫn chứng và giải thích. Sửa phương án nhiễu của bốn câu thuộc bài 003 và 005; điểm cũ của hai bài được đánh dấu phiên bản cũ và giữ lại khi làm lại. Lịch từ vựng và paraphrase giữ nguyên. Đã sửa bảng Tiến độ đọc kết quả paraphrase. Sao lưu trước khi cập nhật; chỉ upload nội dung ZIP deploy vào thư mục đang chạy và giữ nguyên URL. Website vẫn là Beta; đề xác thực dùng để đánh giá band.

## v0.4.5 update
- Sửa phương án nhiễu và giải thích của lab-002 q05–q08; điểm phiên bản cũ giữ riêng, nội dung bài đọc, đáp án đúng, từ vựng và tiến độ đọc sâu không đổi.
- 39 bài đọc sâu/paraphrase, bộ lọc câu chưa có kết quả; 18 Logic Lab. Không dùng đề Mock chưa làm.
- Study Plan và Tiến độ: gợi ý tối đa 3 nhóm bài bổ trợ từ nguyên nhân do người học tự ghi ở câu sai đến hạn. Gợi ý có mẫu dưới 3 câu được đánh dấu tạm thời. Không chẩn đoán tự động, không thay điểm hoặc lịch ôn.
- 20 bài đọc mới / 263 câu theo định dạng IELTS, 3 Mock, 160 thẻ/cụm từ ngữ cảnh. Không thêm khóa lưu trữ. Sao lưu trước khi nâng cấp; chỉ giải nén và upload bộ deploy, giữ nguyên địa chỉ website. Gói source dùng bảo trì, không phải để upload GitHub.

## v0.4.6 — Paragraph Lab
Mở `argument.html` từ trang chủ, Đọc sâu, Logic Lab hoặc Practice Library. 12 bài luyện: 6 ý chính/heading và 6 chức năng chi tiết. Đọc đoạn tiếng Anh, tự tóm tắt nếu muốn, chọn đáp án rồi xem giải thích từng lựa chọn, bản đồ lập luận và bản dịch. Ghi chú nháp không lưu hoặc chấm điểm. Chọn toàn bộ, chưa có kết quả hoặc câu sai gần nhất. Điểm riêng trong nhóm sao lưu Đọc sâu, không trộn vào Reading hoặc band. Hai bài lab-003/005 có phiên bản đánh giá 3; giữ điểm/ghi chú bản cũ và tiến độ từ vựng. Bộ deploy dùng để upload; bộ source có thêm các bài kiểm thử, không upload cả source.

## v0.4.7 — Matching và Paragraph Lab
Paragraph Lab có 16 bài luyện (8 ý chính, 8 chức năng), dùng cùng dữ liệu Đọc sâu của bản sao lưu. Ba nhóm Matching Sentence Endings được chỉnh sửa; lab-005 hiện phiên bản đánh giá 4, lab-008/009 phiên bản 2. Điểm và ghi chú cũ giữ riêng theo phiên bản; ôn từ và đọc sâu không bị đặt lại. Tổng 263 câu Reading và 73 bài luyện chuyên sâu (39 paraphrase, 18 logic, 16 paragraph). Bản Beta chưa được kiểm chứng trên GitHub Pages thực tế; xem BETA_CHECKLIST.md trong bộ source.

## v0.4.8 — Matching Headings và kiểm định
Ba nhóm Matching Headings được biên tập lại tiêu đề nhiễu, giữ nguyên đáp án. lab-001/007/010 hiện có phiên bản đánh giá 2, phiên bản văn bản 1. Điểm và ghi chú phiên bản trước giữ riêng; ôn từ và đọc sâu không bị đặt lại. Không tăng số lượng bài luyện trong bản này. Kiểm thử nội bộ 18 Node và 16 Chromium/smoke; chưa xác nhận trên GitHub Pages thật. Xem BETA_CHECKLIST.md trước khi nâng cấp.

## v0.4.9 — Hoàn tất vòng rà soát Practice Library
- 143/143 câu trong thư viện đã qua rà soát ngữ nghĩa nội bộ có trọng điểm, chưa phải kiểm định độc lập hoặc hiệu chỉnh độ khó.
- Bài 006: sửa phương án nhiễu chọn hai đáp án, giữ B/D. Bài 011: làm rõ câu 5, chấp nhận biological fouling hoặc fouling. Hai bài lên phiên bản đánh giá 2; điểm/ghi chú cũ giữ riêng, lịch ôn từ vựng và paraphrase không đặt lại.
- 19 bộ kiểm thử Node và 16 bộ Chromium/smoke đạt với lưu trữ mô phỏng. Chưa xác nhận trên địa chỉ triển khai hoặc điện thoại thật.
- Dùng ZIP deploy, không dùng ZIP source để upload. Sao lưu trước khi cập nhật, giữ nguyên địa chỉ Pages và làm các bước trong BETA_CHECKLIST.md. Vẫn là Beta cho đến khi kiểm thử triển khai thực tế.

## v0.5.0 RC1
Bản ứng viên nghiệm thu, chưa phải bản ổn định chính thức. Đã rà soát nội bộ 120 câu Mock; bổ sung lời giải và chỉnh cách diễn đạt bản dịch Mock 001, không đổi điểm. Nếu mở Mock ở nhiều tab hoặc khôi phục dữ liệu từ trang Sao lưu, tab thi cũ có thể bị khóa; bấm Tải lại bài thi để dùng tiến độ mới nhất. Đồng hồ vẫn tính theo hạn nộp ban đầu. Nên chỉ dùng một tab thi; kiểm tra chống ghi đè không phải khóa giao dịch tuyệt đối. Xem BETA_CHECKLIST.md để kiểm tra trên website thật.

## v0.5.0 RC2
Đã đọc đối chiếu và chỉnh diễn đạt 36 đoạn dịch Mock 002/003; cùng RC1, cả 54 đoạn Mock đã được rà soát song ngữ nội bộ. Không thay đổi đề, đáp án, mã bài, điểm hoặc lịch sử. Chưa có thẩm định độc lập. Trang sao lưu kiểm tra lại dữ liệu đích đã chọn trước khi ghi; nếu đã đổi sau lúc xem trước, cần kiểm tra bản sao và xác nhận lại. Vẫn phải đóng các tab khác vì kiểm tra này không phải khóa giao dịch. Kiểm thử 19 Node và 17 Chromium/smoke đạt với lưu trữ mô phỏng. Hãy xem BETA_CHECKLIST.md, thử trên Pages thật trước khi coi bản này là ổn định.

## v0.5.0 RC3
Đã đọc đối chiếu và chỉnh diễn đạt 66 đoạn dịch Practice Library; cộng với 54 đoạn Mock, toàn bộ 120 đoạn văn mới đã qua rà soát song ngữ nội bộ. Không đổi câu hỏi, đáp án, văn bản tiếng Anh hoặc phiên bản chấm điểm. Khi nộp Practice Library, website đọc lại dữ liệu lưu mới nhất để giữ kết quả bài khác đã lưu; nếu dữ liệu đích không đọc được, hiển thị cảnh báo và giữ kết quả trong phiên hiện tại, không ghi đè dữ liệu lỗi. Đây không phải khóa giao dịch nhiều tab. 19 bộ Node và 17 Chromium/smoke đạt với lưu trữ mô phỏng. Chưa xác nhận trên Pages thực tế; dùng ZIP deploy và làm checklist trước khi coi bản này ổn định.

## v0.5.0 RC4
Thêm bài 012 về bản đồ lớp phủ đất, 13 câu, 6 đoạn dịch, 8 thẻ từ vựng và 3 bài đọc sâu. Tổng 12 bài Practice / 156 câu, 3 Mock / 120 câu, 42 bài paraphrase, 96 thẻ SRS. Mọi điểm, khóa và phiên bản nội dung cũ giữ nguyên. 19/19 Node, 16/17 Chromium/smoke đã xác nhận; kịch bản notebook riêng bị hết thời gian. Chưa nghiệm thu thực tế. Sao lưu trước khi upload bộ deploy.

## v0.5.0 RC5
Thêm bài 013 về lao động không hưởng lương, 900 từ, 13 câu, 6 bản dịch, 8 thẻ SRS, 3 bài đọc sâu; thêm 6 Logic Lab và 4 Paragraph Lab từ bài 012–013. Tổng 13 bài Practice/169 câu, 3 Mock/120 câu, 45 paraphrase, 24 logic, 20 paragraph, 104 thẻ SRS. Dữ liệu và phiên bản điểm cũ giữ nguyên. Xem TEST_REPORT.md trong gói source về phạm vi kiểm thử và BETA_CHECKLIST.md trước khi upload.

## v0.5.0 RC6
Mock 001 và 002 có bản v2 với phương án nhiễu và lời giải được cải thiện. Bản v1 vẫn mở được; bài đang làm tiếp tục đúng phiên bản. Lịch sử và số lần làm phân biệt v1/v2, sổ câu sai tách riêng. Không coi v2 là đề mới nếu đã tiếp xúc v1 vì dùng chung văn bản. Ba đề độc lập, năm lựa chọn phiên bản. Sao lưu trước khi cập nhật; không hạ xuống RC5 khi đã lưu bài v2 vì phiên bản cũ chưa hỗ trợ. Chỉ upload bộ deploy (index.html ở gốc). RC6 chưa nghiệm thu Pages/điện thoại/âm thanh thực tế.

## v0.5.0 RC7
Mock 004 là đề mới độc lập, gồm 3 passage / 40 câu / 60 phút; 2.396 từ, 18 đoạn dịch, 24 cụm từ sau khi nộp. Tổng cộng 4 đề độc lập, 6 lựa chọn phiên bản (v1/v2 của Mock 001/002 dùng chung bài đọc). Có 25 bài đọc độc lập và 329 câu Reading. Sao lưu trước khi cập nhật; không hạ về RC6 nếu đã lưu Mock 004. Chỉ upload bộ deploy. Chưa nghiệm thu Pages/điện thoại/âm thanh thực tế.

## v0.5.0 RC8
Bài 014: When memories become historical evidence, 843 từ, 13 câu, 6 bản dịch, 8 thẻ SRS, 3 bài phân tích câu/paraphrase, 6 Logic Lab và 4 Paragraph Lab. Tổng 14 bài Practice/182 câu, 4 đề Mock/160 câu, 48 paraphrase, 30 logic, 24 paragraph, 112 thẻ SRS. Chủ đề lịch sử truyền khẩu; ví dụ thị trấn/xưởng là giả định. Giữ nguyên nội dung và phiên bản điểm cũ. Đọc TEST_REPORT.md và checklist trước khi upload; chưa nghiệm thu thực tế.

## v0.5.0 RC9
Mock 005 v1: kỹ thuật thu âm, địa y và chất lượng không khí, độ tin cậy thời gian di chuyển. 2.450 từ, 40 câu, 60 phút, 18 đoạn dịch, 24 cụm từ. Tổng 5 đề độc lập / 200 câu Mock, 7 lựa chọn phiên bản; 29 bài đọc độc lập / 382 câu Reading. Giữ nguyên điểm và nội dung cũ. Sao lưu trước khi nâng cấp; không hạ về RC8 hoặc cũ hơn sau khi đã ghi kết quả Mock 005. Chỉ upload bộ deploy. Chưa nghiệm thu thực tế trên Pages.

## v0.5.0 RC10
Study Plan / Tiến độ có mục **Luyện tiếp để mở rộng độ phủ** và liên kết luyện bù bốn nhóm chưa có trong đề Mock. Gợi ý chỉ dựa vào kết quả lưu hiện hành, không dự báo band. Bộ lọc nhóm chưa có kết quả vẫn có thể chứa câu đã làm. Danh sách Mock sinh từ `mock-registry.js`; không đổi khóa lưu hoặc điểm. Kiểm tra bảo trì: `node tools/test-coverage.cjs`, `python tools/test-coverage-browser.py`.


## v0.5.0 RC11 — Mock 006 và độ phủ 11/11
Mock 006 v1: xử lý nước thải (805 từ), định hướng của chim di cư (782 từ), đánh giá chương trình xã hội (833 từ). Tổng 2.420 từ, 40 câu, 60 phút, 18 bản dịch, 24 cụm từ. Bốn nhóm mới của ngân hàng Mock: 4 diagram, 4 summary, 5 features, 4 endings. Sơ đồ tự biên soạn có bản văn bản tương đương, hiển thị khi thi, trong phần đọc lại sau nộp và khi ôn câu sai. Hiện có 6 đề độc lập / 240 câu Mock, 8 phiên bản, 32 bài đọc độc lập / 422 câu Reading, 524 bài tập tính cả Lab; không tính trùng đề phiên bản. Giữ nguyên đề cũ và dữ liệu lưu; không hạ xuống RC10 hoặc cũ hơn nếu đã ghi kết quả Mock 006. 21 bộ Node + 20 bộ Chromium/smoke đã đạt (lưu trữ mô phỏng). Nghiệm thu thực tế còn mở. Chỉ upload bộ deploy.


## v0.5.0 RC12 — Mock 007 và các dạng Completion
Mock 007 v1: tái chế giấy, lịch sử sở hữu hiện vật, đánh giá dự báo xác suất; 2.546 từ, 40 câu, 18 bản dịch, 24 cụm từ. Bổ sung Flow-chart (5), Note (4), Table (4), Word Bank (5), Matching Features (5), Matching Sentence Endings (4). Tổng 7 đề độc lập / 280 câu Mock, 9 phiên bản, 35 bài độc lập / 462 câu Reading và 564 bài tập tính cả Lab. Chỉ tải bộ deploy lên GitHub. Sao lưu trước khi nâng cấp; không hạ xuống RC11 hoặc cũ hơn sau khi lưu Mock 007. 21 bộ Node + 21 bộ Chromium/smoke đã đạt trong môi trường mô phỏng lưu trữ. Chưa nghiệm thu thiết bị thật, độ khó chưa hiệu chỉnh độc lập.


## v0.5.0 RC13 — Multiple Choice chọn nhiều đáp án
Mock 007 v2 có nhóm chọn hai đáp án (câu 36–37), tính một điểm cho mỗi chữ cái đúng không phụ thuộc thứ tự; giữ nguyên 40 điểm. Bản v1 vẫn có thể làm và xem lịch sử. Tổng 7 đề độc lập, 10 phiên bản; không coi v2 là đề mới nếu từng xem v1. Sổ câu sai yêu cầu chọn đủ cả nhóm khi ôn lại. Sao lưu trước khi nâng cấp; không hạ xuống RC12 sau khi lưu Mock 007 v2.

## v0.5.0 RC14 — Luyện sơ đồ và dạng Matching
Bài 015: What a wind turbine can deliver (795 từ, 13 câu, sáu đoạn dịch), thêm 4 Diagram, 5 Matching Features và 4 Matching Sentence Endings; tám thẻ SRS và ba bài phân tích câu/paraphrase. Sơ đồ tự vẽ có mô tả văn bản, cũng xuất hiện khi ôn sổ câu sai. Tổng 15 bài Practice Library /195 câu; 7 Mock độc lập /280 câu; 36 bài đọc độc lập /475 câu Reading; 580 bài tập tính cả Lab. Giữ nguyên nội dung, điểm, khóa lưu trữ cũ. Chỉ upload bộ deploy, sao lưu trước khi nâng cấp. 22 Node +22 Chromium/smoke đã đạt trong môi trường mô phỏng; chưa nghiệm thu thực tế.


## RC15 — Bảo vệ tiến độ và nâng cấp lời giải
SRS đọc dữ liệu mới nhất trước khi chấm; nếu thẻ hiện tại đã thay đổi ở nơi khác, phiên ôn được làm mới và đánh giá không ghi đè. Study Plan đọc lại nhật ký trước khi thêm/xóa, từ chối xóa nếu mục đã thay đổi. Dữ liệu hỏng không bị ghi đè; khi không thể lưu, thay đổi chỉ tồn tại trong phiên. Đây là bảo vệ khi lưu lần lượt, không phải giao dịch nguyên tử giữa nhiều tab. 9 lời giải bài 015 được mở rộng; không đổi nội dung chấm điểm. Kiểm thử: `python tools/test-context-vocab-browser.py`, `python tools/test-plan-browser.py`. Không có khóa mới; nên sao lưu trước khi cập nhật.

## RC16 — Chất lượng Mock và bảo vệ Sổ câu sai
Mock 004 v2 làm rõ câu 12–13; v1 giữ khóa chấm điểm và có cảnh báo câu 13 có cách hiểu khác. Bảy đề độc lập, 11 phiên bản; v2 không được tính là bài đọc mới. Nâng cấp 25 lời giải trắc nghiệm của Mock 004–007, không đổi đáp án cũ. Sổ câu sai đọc lại dữ liệu trước khi lưu, giữ các mục khác, từ chối xung đột cùng mục, không ghi đè dữ liệu hỏng và bỏ qua câu đã được ôn ở nơi khác nếu chưa đến hạn. Khi xung đột hãy sao chép ghi chú đang nhập rồi chọn lại câu. 23 Node +23 Chromium/smoke đạt trong môi trường mô phỏng. Sao lưu trước khi nâng cấp; không hạ xuống RC15 sau khi lưu Mock 004 v2. Chưa xác nhận lưu trữ thật, thiết bị, âm thanh, khóa giao dịch đồng thời và thẩm định độc lập.

## RC17 — Hoàn tất vòng rà soát Mock và bảo vệ kế hoạch tuần
Rà soát 103 câu còn lại của Mock 005–007, nâng cấp 53 lời giải; đối chiếu 54 đoạn Anh–Việt, chỉnh 46 đoạn. Mock 007 v3 làm rõ câu 26; v1/v2 giữ nguyên khóa chấm và có cảnh báo khi chọn đề/chữa bài. Bảy đề độc lập, 12 phiên bản. Không tính v3 là bài đọc mới, không quy đổi điểm mô phỏng thành band IELTS. Kế hoạch tuần đọc lại dữ liệu trước khi sửa từng phần, giữ mục khác và từ chối ghi đè mục đã thay đổi. Khi hồ sơ xung đột, sao chép nội dung nháp nếu cần rồi bấm Nạp hồ sơ đã lưu. 24 Node +24 Chromium/smoke đạt, gồm 12 kịch bản ghi xen kẽ mô phỏng; không bảo đảm giao dịch nguyên tử. Sao lưu trước khi cập nhật; không hạ xuống RC16 sau khi lưu kết quả Mock 007 v3. Chưa nghiệm thu thực tế.

## Cập nhật RC18
- Hoàn tất rà soát song ngữ nội bộ Mock 004 (18 đoạn, đồng bộ v1/v2); 12 bài phân tích câu được làm rõ ngữ pháp. Đối chiếu IPA 16 mục (hai cụm từ đối chiếu theo từng từ cấu thành), cập nhật hai ký âm và bốn bản dịch ví dụ; chưa phải kiểm định độc lập toàn bộ từ vựng.
- Tài liệu cá nhân giữ bản nháp khi có xung đột, hợp nhất các tài liệu khác nhau, cho phép lưu thành tài liệu mới nếu tài liệu gốc đã bị sửa/xóa. Không ghi đè dữ liệu hỏng. Cơ chế không bảo đảm giao dịch ghi đồng thời tuyệt đối.
- 49 bộ kiểm thử đạt bằng Chromium mô phỏng và Node; vẫn cần nghiệm thu trên địa chỉ GitHub Pages thật, thiết bị thật và phát âm. 580 bài tập độc lập, không đổi dữ liệu chấm điểm, 15 khóa lưu trữ cũ.

## RC19
Kho cũ: 19–1 và 19–2 tạm khóa do vấn đề dữ kiện, giữ nguyên dữ liệu và điểm lịch sử; 38 bộ khác chưa kiểm định đầy đủ. Ưu tiên Practice Library/Mock Test. Đã đối chiếu thêm 10 IPA (26/111 mục từ), sửa ký âm omission và làm rõ 8 lời giải bài 014. Không thay đổi nội dung chấm điểm hoặc lịch ôn. Chưa nghiệm thu trên Pages thật.


## RC20
Đối chiếu thêm 23 mục IPA, lũy kế 49/111 (gồm hai cụm chỉ đối chiếu thành tố và một biến thể); còn 62 mục. Sửa IPA specimen và expenditure, cải thiện 6 bản dịch ví dụ và 1 ví dụ tiếng Anh. Trang Context Vocabulary hiện nguồn Cambridge cho mục đã đối chiếu, thông báo mục chưa đối chiếu. Không đổi thẻ, điểm, lịch ôn hoặc cấu trúc lưu trữ. Không phát sinh phí. Vẫn là RC, chưa nghiệm thu trên GitHub Pages/thiết bị thật.


## RC21 — Vocabulary audit continued
- 45 new IPA reference records (94/111 cumulative, 17 pending), including three explicitly labeled lemma-derived inflections. 12 IPA changes, 10 example translation refinements. Noun recharge remains unresolved. No content inventory growth, no storage/scoring/ID changes or paid dependencies.
- Next: complete remaining 17 IPA entries, then Practice Library editorial audit and live acceptance.


## RC22 — IPA closure with one explicit exception; Practice Library recheck
- 110/111 distinct terms have reference evidence (16 new component/lemma comparisons); noun recharge remains provisional. Three IPA fields and eight example translations refined; links identify the source headword; phrase and derived-form limitations explicit.
- Rechecked all 13 lab-001 questions against six paragraphs; improved five explanations and two Vietnamese paragraph translations. No assessment revisions, prompts, answer keys, card IDs, storage keys or schedule changes.
- Next: continue lab-002–015 (182 questions), and resolve noun recharge if reliable UK noun evidence becomes available. No independent educational, audio or live Pages acceptance claimed.


## RC23 — Practice Library focused second review (2026-12-08)
- Reread lab-002–006, all 65 questions and 30 English paragraphs; checked answer support, competing choices, exact completion wording, limits, diagram labels, and missing-information claims. Together with RC22 lab-001: 78/195 questions, 6/15 passages in this second review. No key changes warranted by this internal review; not independent validation or a fresh factual source audit.
- Revised 47 explanations (9/9/13/5/11 respectively), 18 Vietnamese paragraph fields (4/3/3/4/4), and two paraphrase fields (lab-002 q12; lab-005 q09). Existing English passages, prompts, options, evidence, answer keys, accepted variants, IDs, revision numbers, storage and scoring unchanged. No new items or dependencies.
- Next: lab-007–015 (117 questions), then targeted legacy triage, learning feedback and real GitHub Pages/device acceptance. IPA unchanged: 110/111 source-compared; noun recharge remains provisional.


## RC24 — Complete Practice Library internal second review (2026-12-08)
- Reread all 54 English paragraphs and 117 scored questions of lab-007–015, including choices, cited evidence, completion limits, accepted variants and whole-passage absence checks. Inspected the solar, tide and wind SVG leader endpoints and text alternatives against paragraph B. Total across RC22–24: 195/195 questions and 15/15 passages internally rechecked.
- Revised 70 Vietnamese explanations and 14 Vietnamese paragraph translations. No answer, prompt, English passage, choice, evidence, accepted variant, ID, revision, grading or storage change. No new dependencies, keys or content inventory growth. All non-library JS/CSS/JSON files byte-identical to RC23; only release labels changed in HTML.
- Internal editorial review, not external subject-matter revalidation, independent educational review, a complete bilingual proofreading pass or empirical difficulty calibration. IPA remains 110/111 source-compared; hydrological noun recharge provisional.
- Next RC25: targeted legacy triage (75/1087 distinct items previously reviewed, 9 flagged); prioritize known risks and safe separation from core learning rather than mass relabeling. Then cross-module learning feedback and live/device acceptance.

## RC25 — Kho Reading cũ
Mặc định chỉ xem danh sách, điểm lịch sử và trạng thái. Đánh dấu ô xác nhận nếu muốn luyện 38 bộ chưa kiểm định; xác nhận chỉ trong trang đang mở, không lưu thành thiết lập lâu dài. Hai bộ 19–1 và 19–2 tiếp tục tạm khóa, không chấm điểm. Tỷ lệ khớp đáp án và điểm tổng hợp tham khảo không phải band; không đưa vào Study Plan/Performance. Không xóa dữ liệu cũ. 89/1087 câu đã rà soát có trọng điểm (77 chưa gắn cờ, 12 có cảnh báo); 6/82 passage đã đọc lại toàn bộ câu hỏi, 76 chưa rà soát cấp passage. Không có bộ nào được duyệt toàn diện.

## RC26 — Hôm nay nên học gì?
Mở Study Plan hoặc Tiến độ để xem hành động ưu tiên và số câu sai/từ đến hạn/từ mới. Gợi ý theo thứ tự: ôn câu sai, ôn từ đã học đến hạn, luyện nhóm Practice còn câu chưa có kết quả, học từ mới, sau đó luyện Mock. Đây là gợi ý linh hoạt, không buộc hoàn thành toàn bộ thư viện trước khi học từ mới; có thể bấm trực tiếp từng hàng đợi. Nếu đang làm Mock hãy hoàn thành bài trước. Bảng chỉ đọc dữ liệu trên trình duyệt và không tự thay đổi điểm hoặc lịch ôn. Chế độ SRS “Chỉ từ đã học đến hạn” không trộn thẻ mới. Sau khi nộp Practice, liên kết ôn câu sai tự chọn đúng bài đọc. Sau khi ôn, mở liên kết “Xem việc nên học tiếp”. Không cần đăng nhập, API hay chi phí mới.

## RC27 — Giao diện học và bàn phím
Trong Practice Library, sau khi mở bài: dùng nút Thu gọn danh sách bài để ẩn danh sách và thống kê, bấm Hiện danh sách bài để khôi phục; câu trả lời và đồng hồ không đổi. Chọn cỡ chữ bài đọc Mặc định/Lớn/Rất lớn. Các nút Đến câu hỏi/Về bài đọc chuyển vị trí lấy nét; Câu chưa trả lời chuyển đến câu trống đầu tiên hoặc nhóm chọn nhiều còn thiếu lựa chọn (không gợi ý đáp án), tắt sau khi nộp hoặc đã đủ câu. Tất cả 14 trang có liên kết bỏ qua điều hướng khi nhấn Tab đầu tiên. Mock Test tăng vùng bấm và sử dụng chiều cao thanh công cụ để tránh che vị trí lấy nét trên màn hình nhỏ. Thiết lập chỉ trong phiên trang, không lưu khóa mới.

## RC28 — Tối ưu tải trang
Study Plan và Performance sử dụng `dashboard-data.js`; Deep/Logic/Paragraph/Context Vocabulary sử dụng `library-support-data.js`. Hai bộ dữ liệu được tạo từ nội dung gốc bằng `node tools/build-dashboard.cjs`; chạy lại khi sửa nội dung, rồi `node tools/build-dashboard.cjs --check` và `node tools/test-dashboard.cjs`. Bản deploy đã chứa file tạo sẵn, không cần build. Dung lượng tải chưa nén của Study Plan giảm 91,2%, Performance giảm 93,3%; không phải số đo tốc độ thực tế. Xem ASSET_AUDIT.md trong source. Kiểm tra mạng và lưu trữ trên Pages/điện thoại thật trước Stable.
