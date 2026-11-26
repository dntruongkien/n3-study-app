# Sổ học N3

Bản phát triển từ [medect06/n3-study-app](https://github.com/medect06/n3-study-app). Trang chủ gồm 510 từ Goi (Unit 1–5), 50 mẫu Bunpou (Unit 1–5) và 200 chữ Kanji đầu tiên theo thứ tự So-matome. Mỗi mục có flashcard và một bài nhận diện nghĩa hoặc cách đọc tự soạn. Ví dụ mới cho mẫu 29–50 do dự án biên soạn. Mỗi sách nhớ vị trí riêng trong trình duyệt.

## Chạy local

Yêu cầu Node.js 18 trở lên.

```powershell
$env:HOST = '127.0.0.1'
node server.js
```

Mở [trang học](http://localhost:3000), chọn sách và dùng **Đến mục** để nhảy đến số cần học. **Bộ bài cũ** mở giao diện kế thừa với 700 câu luyện Unit/Tuần 1–3 và nội dung song ngữ.

Trong giao diện bộ bài cũ, ở **Trang gốc**, dùng **Mở sách PDF đầy đủ** để đọc tiếp trong trình xem PDF của trình duyệt. Máy chủ tìm bản scan qua `../books/manifest.json` và các tệp PDF ở cùng thư mục với manifest. Khi chạy trên GitHub Pages, mục Trang gốc dùng các ảnh đã có trong repo.

## API

- `GET /api/health` - kiểm tra server.
- `GET /api/study` - metadata các phần học và endpoint dữ liệu chung.
- `GET /api/books/{goi|bunpou|kanji}.pdf` - đọc sách có trên máy chủ, hỗ trợ HEAD và byte range.
- `GET /api/shared-state` - đọc trạng thái dùng chung.
- `PUT /api/shared-state` hoặc `POST /api/shared-state` - ghi một JSON object trạng thái dùng chung (tối đa 250 KiB).

Trình duyệt lưu đáp án và thẻ cần ôn trong localStorage. Khi chạy máy chủ Node.js, ứng dụng còn gửi bản sao tới `data/shared-state.json` dùng chung. Các chat học trong dự án quản lý tiến độ riêng tại `../progress/`.

## Cho bạn bè truy cập trong cùng mạng

Để chia sẻ cả ứng dụng và các PDF đã kết nối trong mạng nội bộ, đặt `$env:HOST = '0.0.0.0'` trước khi chạy máy chủ. Mở địa chỉ IPv4 nội bộ của máy, ví dụ

```text
http://192.168.1.20:3000
```

Nếu Windows Firewall hỏi, cho phép Node.js trên mạng Private. Không mở cổng này ra Internet công cộng nếu chưa bổ sung xác thực, phân quyền và bảo vệ dữ liệu.

## Triển khai sau này

Có thể chạy cùng `npm start` trên máy chủ/container Node.js. Dữ liệu chung hiện là JSON nhẹ, phù hợp nhóm nhỏ và một server duy nhất; nếu cần nhiều người ghi đồng thời hoặc lịch sử tiến độ, nên chuyển lớp lưu trữ sang SQLite/PostgreSQL và thêm kiểm soát truy cập.
