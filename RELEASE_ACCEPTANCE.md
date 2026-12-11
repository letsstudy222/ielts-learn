# RC35 — Nghiệm thu trước khi phát hành v0.5.0 Stable

**Trạng thái: RC30 đã được người dùng triển khai và phản hồi lỗi UI/UX; RC35 chưa nghiệm thu trên website thật.** RC35 là bản ứng viên để thử trên GitHub Pages, không phải Stable. Không cần backend, API, tài khoản hoặc phần mềm build. Mục tiêu Reading 7.5–8.0 là mục tiêu học, không phải cam kết kết quả.

## A. Chuẩn bị và cập nhật
1. Trên website cũ, kết thúc bài thi thử đang làm; mở Sao lưu tiến độ, xuất JSON, dùng Kiểm tra bản sao nhưng **không bấm khôi phục**. Nếu báo lỗi, giữ bản thô và dữ liệu gốc, không xóa dữ liệu hoặc nhập vào máy đang học.
2. Giữ ZIP cũ (và commit đang triển khai) để dự phòng. Giải nén RC35 deploy. Upload nội dung ở gốc (có index.html) vào đúng nhánh/thư mục xuất bản hiện có; không đổi domain hoặc đường dẫn. Không upload source ZIP hay bản sao lưu cá nhân. Chọn Settings → Pages → Deploy from a branch → nhánh/thư mục root hiện có. Nếu site dùng workflow riêng, giữ cấu hình tương ứng.
3. Khi GitHub báo deployment thành công, mở https://letsstudy222.github.io/ielts-learn/ và kiểm tra RC35 trên trang chủ. Hard refresh nếu thấy phiên bản cũ; không xóa dữ liệu trang web. Không dùng hai tab để làm bài hoặc sửa dữ liệu cùng lúc.

## B. Kiểm tra thực tế (đánh dấu chỉ khi đã quan sát)
| Mã | Thao tác | Kết quả mong đợi | Trạng thái |
|---|---|---|---|
| A01 | Trang chủ, mở đủ 13 module | RC35; không 404; không lỗi cản trở thao tác; 7 đề / 12 phiên bản | Chưa kiểm |
| A02 | Trên trình duyệt học hiện tại, mở các trang sau cập nhật | Tiến độ cũ và lịch ôn còn nguyên nếu đã lưu trước đó; không reset | Chưa kiểm |
| A03 | Profile thử riêng: hoàn thành nhóm Practice Library từng làm | Điểm, lời giải, dẫn chứng và bản dịch đúng; tải lại vẫn thấy kết quả | Chưa kiểm |
| A04 | Tạo câu sai trong profile thử, mở Notebook từ kết quả, ôn và quay về Plan | Đúng bộ lọc, cập nhật hàng đợi và thống kê; không thay đổi điểm gốc khi ôn | Chưa kiểm |
| A05 | Context Vocabulary: ôn một thẻ, tải lại, mở review-only, bấm nghe | Lịch ôn được lưu, không trộn thẻ mới vào review-only, âm thanh thực nghe được hoặc có thông báo giới hạn | Chưa kiểm |
| A06 | Mock đã từng xem (profile thử): trả lời, reload, tiếp tục, nộp bài | Giữ phiên bản, đáp án, hạn nộp; chấm điểm, lịch sử và Notebook hoạt động | Chưa kiểm |
| A07 | Xuất bản sao hợp lệ, kiểm tra rồi nhập vào profile khác có dữ liệu thử, chỉ chọn một nhóm | Đúng nhóm được phục hồi; nhóm không chọn không đổi; cảnh báo dữ liệu thay thế | Chưa kiểm |
| A08 | Kho Reading cũ: mở trước/sau xác nhận, thử bộ tạm khóa, tải lại | 38 bộ tham khảo sau xác nhận, 2 bộ khóa; tải lại bỏ xác nhận; không trộn điểm với học chính | Chưa kiểm |
| A09 | Điện thoại thật: đọc, tăng chữ, thu gọn, chuyển câu, zoom, điều hướng và âm thanh | Không tràn ngang/che câu hỏi, thao tác thuận tiện; nội dung không mất | Chưa kiểm |
| A10 | Bàn phím và công nghệ hỗ trợ (nếu có) | Skip link, focus, thao tác biểu mẫu và điều hướng có thể thực hiện | Chưa kiểm |
| A11 | Mở 2 tab của profile thử trong cùng origin: Mock conflict và backup preview stale | Tab cũ cảnh báo; import stale bị từ chối. Không coi đây là khóa ghi nguyên tử | Chưa kiểm |
| A12 | Mạng thực tế, mở Study Plan/Performance và Lab bổ trợ | Không lỗi tải tài nguyên rút gọn; dữ liệu tương đương, không yêu cầu CDN/API; ghi thời gian nếu muốn | Chưa kiểm |

Dùng profile thử hoặc dữ liệu không nhạy cảm cho các bài thử ghi dữ liệu; không làm hỏng dữ liệu học thật và không dùng đề Mock chưa từng xem chỉ để kiểm tra phần mềm. Không gửi JSON chứa ghi chú/tài liệu riêng tư. Nếu báo lỗi, ghi mã Axx, thiết bị/trình duyệt, thao tác và ảnh chụp đã che dữ liệu cá nhân.

## C. Mẫu báo cáo nghiệm thu
Ghi `A01–A12: Đạt / Lỗi / Chưa thử` theo kết quả quan sát, không đánh dấu Đạt nếu chỉ dựa trên kiểm thử tự động. Ghi thiết bị, trình duyệt, phiên bản hiển thị trên trang chủ; nếu có lỗi, ghi thao tác và kết quả mong đợi/thực tế. Nếu không có tiến độ cũ để thử A02, ghi Không áp dụng và lý do. Không gửi dữ liệu học thật hoặc file sao lưu riêng tư.

## D. Điều kiện chốt Stable
- Các luồng cốt lõi A01–A12 được nghiệm thu hoặc có giới hạn được ghi rõ; không còn lỗi nghiêm trọng về mất dữ liệu/chấm điểm/điều hướng; chạy xong toàn bộ bộ hồi quy của phiên bản ứng viên. Nếu phát hiện lỗi thì sửa và kiểm thử lại, không nâng nhãn Stable trước khi có bằng chứng.
- Giữ các giới hạn nội dung: 195/195 Practice đã rà soát nội bộ, 110/111 IPA có đối chiếu nguồn, 126/126 đoạn dịch Mock đã rà soát nội bộ, 89/1087 câu kho cũ rà soát có trọng điểm; chưa độc lập thẩm định, chưa hiệu chỉnh độ khó, không phải đề IELTS thật. Không bắt buộc kiểm định toàn bộ kho tham khảo để phát hành phần học chính.
- Không cam kết tuân thủ toàn bộ WCAG, bảo mật chuyên sâu, offline hoặc đồng bộ cloud. Tính năng lưu trữ phụ thuộc trình duyệt; giữ bản sao ngoài trình duyệt.

Nguồn: https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository ; https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site ; https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading


## C. Nghiệm thu bổ sung UI/UX RC32
- 320–390 px: chữ tiếng Việt/IPA, menu phụ, phông thay thế, nút không che nhau; kiểm tra cả trạng thái bài đang làm và chữa bài.
- Desktop: bố cục bài đọc/câu hỏi, khoảng cách và chiều dài dòng.
- Người mới: tìm được việc học hôm nay, bắt đầu bài luyện, chữa bài và ôn từ mà không phải đọc tài liệu kỹ thuật.
- Ghi lại thiết bị, trình duyệt, kích thước màn hình và ảnh chụp lỗi; chưa đánh dấu đạt nếu chỉ kiểm tra tự động.

## RC32 bổ sung
- Kiểm tra biểu mẫu thu gọn, liên kết #baseline / #week, giữ bản nháp.
- Kiểm tra mở bài tự thu danh sách, mở lại, số câu đã trả lời, cuộn desktop/mobile, nút Xem lời giải, evidence jump.

## RC34 bổ sung
- [ ] Chữa bài: so sánh hai câu trả lời, mở paraphrase, xem bằng chứng và quay lại đúng câu; lọc câu sai.
- [ ] Bản dịch: đối chiếu từng đoạn Anh/Việt, không tràn màn hình.
- [ ] Phân tích câu: chế độ học cấu trúc trước và tự kiểm tra trước thực sự hiển thị đúng thứ tự.
- [ ] SRS: xem nguồn IPA, mở nghĩa, kiểm tra nút đánh giá ngay dưới nghĩa, chuyển thẻ và lịch ôn sau reload thật.
- [ ] Sổ câu sai: xem câu vừa trả lời, bằng chứng, lịch sử và lưu ghi chú.

## RC35 — Kiểm định tổng thể UI/UX (2026-12-09)
- Nền RC34; giữ nguyên 36 bài đọc gốc, 475 câu hỏi, 105 bài bổ trợ, 120 thẻ SRS, 7 đề/12 phiên bản, tất cả JS độc lập, khóa và schema lưu trữ. Không thêm backend, font hoặc chi phí.
- Kho từ vựng cũ: sửa bộ đếm tĩnh sai (10 chủ đề/300 từ) thành số liệu từ VOCAB_DATA (19 chủ đề, 760 cơ bản + 760 mở rộng); bỏ gắn band chưa hiệu chỉnh, ghi rõ kho tham khảo; Việt hóa thao tác, nhãn bộ lọc, ví dụ/cụm từ. Thẻ từ có thể lấy nét và lật bằng Enter; không chặn hành vi Enter/Space của nút hoặc link đang có nét. Không thay đổi nội dung hoặc trạng thái từng từ.
- Hai kho cũ: bỏ hình trang trí thừa, đồng bộ thống kê, chữ và nút; nút thẻ từ chia 2 cột ở màn hình hẹp. Logic: thu gọn giải thích 3 đáp án, vẫn mở được; tăng khoảng chạm nhãn lựa chọn và checklist. Tài liệu cá nhân: Việt hóa tên Kế hoạch học.
- Kết quả: 28/28 Node; 30/30 bộ Chromium/smoke cũ + 1 bộ visual/legacy mới, tổng 59/59. 56/56 kiểm tra mở trang (14 trang × 320/390/768/1280px), không tràn ngang hoặc uncaught page error; font-family tính toán của các tiêu đề hiển thị thống nhất system-ui. 28 ảnh mở trang và 2 ảnh thẻ từ ở 390/1280px. Kiểm tra số liệu, Enter lật thẻ và kích hoạt nút, danh sách/quiz, bố cục thẻ/danh sách 4 chiều rộng. Kiểm thử nạp trực tiếp HTML/CSS/JS và localStorage mô phỏng; không phải kiểm thử live origin hoặc thiết bị thật. Không chứng nhận WCAG, không xác minh font glyph theo từng OS, audio, độ tương phản toàn bộ trạng thái, screen reader, hiệu năng mạng, chất lượng nội dung độc lập.
- Đủ điều kiện bàn giao nghiệm thu RC35. Người dùng sao lưu, upload bản Deploy vào GitHub Pages hiện có rồi thực hiện A01–A12 + kiểm tra UI. Chưa Stable; không tự cập nhật repo. Không tạo phiên bản tiếp nếu không có lỗi hoặc yêu cầu mới.
