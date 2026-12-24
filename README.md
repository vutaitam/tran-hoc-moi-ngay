# Trăn — Học mỗi ngày, lớn mỗi ngày

Ứng dụng tự học lớp 9–10 chạy thẳng trên trình duyệt (không cần cài đặt): học bài ngắn, luyện nhiều dạng câu hỏi,
ôn cách quãng, thẻ nhớ, đề thử; nhận vàng để nuôi linh vật Trăn.

**Mở app:** https://vutaitam.github.io/tran-hoc-moi-ngay/

| Khóa | Nội dung |
|---|---|
| Lịch sử & Địa lí 9 · cuối HK I | Sử Bài 6, 7; Địa Bài 10, 12 (theo đúng đề cương của cô, đủ số liệu); thẻ nhớ, mẹo nhớ nhanh, bài luyện nhiều dạng, đề cương hỏi–đáp, 6 đề thử câu khó (4 đề 40 câu Sử + Địa, 2 đề riêng từng môn), mỗi bài có phần Luyện khó với đáp án nhiễu sát đáp án đúng, có diễn biến và ý nghĩa |
| KHTN 9 · cuối HK I | Lí Bài 8 (Thấu kính, có hình tia sáng), Hoá Bài 20 (hợp kim, gang, thép), Sinh Bài 38 (nucleic acid, gene); bài toán đổi số mỗi lần; bài nâng cao; 9 đề thử (đề 6–9 đúng cấu trúc 3 phần; đề 9 toàn tình huống thực tế) |
| Lịch sử & Địa lí 9 · giữa HK I | Sử Bài 2, 3; Địa Bài 3, 5; thẻ nhớ, đề cương hỏi–đáp, 2 đề thử 40 câu |
| KHTN 9 · giữa HK I | Bài 4, 5, 19, 37 |
| Python | Tin học 10 |
| Hoá học 9 | KHTN 9 phần Hoá |
| Ngữ văn 9, Ôn thi vào 10 | Ngữ văn |
| Ôn chuyên Tin vào 10 | [`chuyen-tin/`](https://vutaitam.github.io/tran-hoc-moi-ngay/chuyen-tin/bai-giang/index.html): bài giảng trực quan 24 bài, 8 chương và ngân hàng 56 đề thật có lời giải |

Tiến độ lưu trong trình duyệt (localStorage). Gia sư AI chỉ chạy khi mở trong claude.ai.
`nguon/` chứa đề cương ôn tập dùng để soạn các khóa Lịch sử & Địa lí, KHTN.

## Tài khoản & lưu tiến độ

- Nút hồ sơ ở đầu trang: tạo tài khoản bằng tên + mã PIN, mỗi tài khoản có tiến độ riêng (lưu trên trình duyệt của thiết bị).
- Chuyển máy: Hồ sơ → Sao lưu tiến độ (file JSON) → Khôi phục ở máy mới.
- Khóa học ở trang Học được thu gọn thành một thanh có thanh tiến độ; bấm để mở/đóng.

## Cấu trúc thư mục

```
index.html            trang chính của app (chỉ khung HTML, nạp CSS và JS bên dưới)
css/style.css         toàn bộ giao diện và hiệu ứng
js/du-lieu-chung.js   dữ liệu và bộ sinh câu hỏi dùng chung (Python, Hoá, Ngữ văn, đề giữa kì...)
js/ls-dia-cuoi-ki.js  khóa Sử – Địa cuối HK I (Sử 6, 7; Địa 10, 12; Luyện khó; đề thử)
js/khtn-cuoi-ki.js    khóa KHTN cuối HK I (Lí 8, Hoá 20, Sinh 38; bài toán đổi số; đề thử)
js/app.js             logic app: màn hình, tài khoản, lưu tiến độ, các dạng câu hỏi
nguon/                đề cương gốc và ghi chú nguồn khi soạn nội dung
chuyen-tin/           dự án Ôn chuyên Tin: bài giảng (bai-giang/) và ngân hàng đề (luyen-de/)
```

Thứ tự nạp trong `index.html` quan trọng (dữ liệu chung trước, app sau cùng). Mỗi lần sửa file trong `css/` hoặc `js/`,
đổi số sau `?v=` trong `index.html` (ví dụ `?v=20261222`) để trình duyệt tải bản mới.
