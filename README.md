# JLPT N3 Study Hub

**[Mở ứng dụng](https://dntruongkien.github.io/n3-study-app/)** trên điện thoại, máy tính bảng hoặc máy tính. Tiến độ của bản web được lưu trong từng trình duyệt.

Giao diện và chức năng kế thừa từ [medect06/n3-study-app](https://github.com/medect06/n3-study-app). Trang chính dùng chung thanh chọn sách và Unit/Tuần cho Flashcard, Bảng ôn, Bài tập sách và Trang gốc.

- **Goi** gồm Unit 1–12, từ 1–880.
- **Bunpou** gồm Unit 1–10, mẫu 1–110.
- **Kanji** gồm Tuần 1–6, các mục 1–336 theo thứ tự sách. Các chữ bổ sung cuối tuần nằm trong tuần tương ứng.

Goi U6–U12, Bunpou U6–U10 và Kanji 201–336 nằm trong `data_extra_more.js` (`window.EXTRA_UNITS_MORE`). `extension.js` gộp file này vào `extraUnits` và tạo bài luyện tự soạn cho từng unit.

Bộ bài tập giữ 700 câu của repo gốc và thêm 274 câu tự soạn cho các mục bổ sung. Nhãn “Bài luyện tự soạn” nằm trong bộ lọc bài tập. Nút “Ôn cuối tuần 実戦問題” mở 20 câu ôn ngày 7 của từng tuần trong sách Kanji (đủ 6 tuần, 120 câu). Chọn VI, EN hoặc Song ngữ ở đầu trang. Nút loa dùng giọng đọc của thiết bị.

## Chạy trên máy

Trong thư mục repo, dùng Node.js 18 trở lên.

```powershell
$env:HOST = '127.0.0.1'
node server.js
```

Sau khi khởi động máy chủ, mở `http://localhost:3000` trên chính máy tính đang chạy server. Trên điện thoại cùng Wi-Fi, dùng địa chỉ mạng nội bộ ở phần bên dưới. Ảnh trang bài học nằm trong repo. Khi máy chủ tìm thấy PDF trong thư mục sách của dự án, tab Trang gốc có thêm liên kết mở cả cuốn.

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

## Hình minh họa cách nhớ Kanji

Mẹo nhớ trong `data_kanji_mnemonics.js` do dự án tự soạn, chỉ giúp dễ nhớ và không phải nguồn gốc của chữ. Hình trong `mnemonics/` lấy từ [OpenMoji](https://openmoji.org) 17.0.0, giấy phép [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
