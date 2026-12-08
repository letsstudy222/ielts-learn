# RC30 — Nghiệm thu trước khi phát hành v0.5.0 Stable

**Trạng thái: CHƯA NGHIỆM THU trên website thật.** RC30 là bản ứng viên để thử trên GitHub Pages, không phải Stable. Không cần backend, API, tài khoản hoặc phần mềm build. Mục tiêu Reading 7.5–8.0 là mục tiêu học, không phải cam kết kết quả.

## A. Chuẩn bị và cập nhật
1. Trên website cũ, kết thúc bài thi thử đang làm; mở Sao lưu tiến độ, xuất JSON, dùng Kiểm tra bản sao nhưng **không bấm khôi phục**. Nếu báo lỗi, giữ bản thô và dữ liệu gốc, không xóa dữ liệu hoặc nhập vào máy đang học.
2. Giữ ZIP cũ (và commit đang triển khai) để dự phòng. Giải nén RC30 deploy. Upload nội dung ở gốc (có index.html) vào đúng nhánh/thư mục xuất bản hiện có; không đổi domain hoặc đường dẫn. Không upload source ZIP hay bản sao lưu cá nhân. Chọn Settings → Pages → Deploy from a branch → nhánh/thư mục root hiện có. Nếu site dùng workflow riêng, giữ cấu hình tương ứng.
3. Khi GitHub báo deployment thành công, mở https://letsstudy222.github.io/ielts-learn/ và kiểm tra RC30 trên trang chủ. Hard refresh nếu thấy phiên bản cũ; không xóa dữ liệu trang web. Không dùng hai tab để làm bài hoặc sửa dữ liệu cùng lúc.

## B. Kiểm tra thực tế (đánh dấu chỉ khi đã quan sát)
| Mã | Thao tác | Kết quả mong đợi | Trạng thái |
|---|---|---|---|
| A01 | Trang chủ, mở đủ 13 module | RC30; không 404; không lỗi cản trở thao tác; 7 đề / 12 phiên bản | Chưa kiểm |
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
