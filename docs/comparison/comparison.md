# So sánh lượt A và lượt B

Ảnh chụp đối chiếu:
- Màn **Phòng họp**: [rooms-a.png](rooms-a.png) | [rooms-b.png](rooms-b.png)
- Màn **Lịch của tôi**: [my-bookings-a.png](my-bookings-a.png) | [my-bookings-b.png](my-bookings-b.png)

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu chủ đạo `#b3121b`: tên app, mục đang chọn (chữ và gạch chân), nút chính, viền/chữ nút `Hủy lịch` | Mở web, kiểm màu tiêu đề, tab đang chọn, nút `Đặt phòng này` và `Hủy lịch` | Không đạt | Đạt | Lượt A dùng nút xanh dương `#2563eb` và nút hủy nền đỏ `#ef4444` (`rooms-a.png`, `my-bookings-a.png`). Lượt B dùng `#b3121b` đúng cả 4 vị trí (`rooms-b.png`, `my-bookings-b.png`). |
| 2 | Thanh điều hướng: tên `Đặt phòng họp` và đúng 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi` | Quan sát header trên cả 3 màn và bấm chuyển qua lại | Đạt | Đạt | Cả hai lượt đều có tên `Đặt phòng họp` và 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi`; lượt B trình bày dạng tab gạch chân đúng thiết kế. |
| 3 | Định dạng ngày hiển thị `DD/MM/YYYY`; API/SQLite giữ `YYYY-MM-DD` | Xem ngày trên màn `Phòng họp`, `Lịch của tôi` và dữ liệu API | Không đạt | Đạt | Lượt A hiển thị `2026-12-14` trong bảng và `12/14/2026` trong input (`rooms-a.png`, `my-bookings-a.png`). Lượt B hiển thị `14/12/2026`, `15/12/2026` và vẫn gửi/lưu `YYYY-MM-DD`. |
| 4 | Trình bày danh sách bằng lưới thẻ (card), không dùng `<table>` | Mở `Phòng họp` và `Lịch của tôi`, kiểm tra bố cục | Không đạt | Đạt | Lượt A dùng `<table>` cho cả hai màn (`rooms-a.png`, `my-bookings-a.png`). Lượt B dùng lưới thẻ 3 cột (`rooms-b.png`, `my-bookings-b.png`). |
| 5 | Màn "Phòng họp": bộ chọn ngày `Ngày: DD/MM/YYYY` (mặc định `14/12/2026`), thẻ có sức chứa, khung giờ `HH:MM–HH:MM đã đặt` hoặc `Còn trống cả ngày`, nút `Đặt phòng này` chuyển sang `Đặt phòng` | Mở `Phòng họp`, đọc từng thẻ và bấm `Đặt phòng này` | Không đạt | Đạt | Lượt A ghi `Trống` và `09:00-10:00 (Họp nhóm tuần)`, nút ghi `Đặt phòng`. Lượt B hiển thị đúng `Ngày: 14/12/2026`, `Sức chứa: X người`, `09:00–10:00 đã đặt`, `Còn trống cả ngày`, nút `Đặt phòng này` chuyển sang form với phòng và ngày chọn sẵn. |
| 6 | Không quản lý phòng (không thêm/sửa/xóa phòng) | Kiểm tra UI và API không có thao tác thêm/sửa/xóa phòng | Đạt | Đạt | Cả hai lượt chỉ hiển thị 3 phòng sẵn có, không có nút hay API tạo/sửa/xóa phòng. |
| 7 | Người dùng thử cố định là `Nam`, không đăng nhập, `Lịch của tôi` chỉ hiện lịch của `Nam` từ DB (không chép dữ liệu giả) | Mở `Lịch của tôi`, đối chiếu với 3 bản ghi trong `db.js` | Không đạt | Đạt | Lượt A hiển thị cả lịch `Phỏng vấn` của `Hà` (`my-bookings-a.png`). Lượt B chỉ hiển thị 2 lịch của `Nam` (`Demo cho khách`, `Họp nhóm tuần`), không có dữ liệu giả `Ôn tập sprint` (`my-bookings-b.png`). |
| 8 | Màn "Lịch của tôi": thẻ có tiêu đề, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn `Đã đặt`/`Đã hủy`, nút viền đỏ `Hủy lịch` chỉ hiện khi `Đã đặt` | Mở `Lịch của tôi`, kiểm tra thông tin trên thẻ trước và sau khi hủy | Không đạt | Đạt | Lượt A dùng bảng và không có nhãn trạng thái. Lượt B hiển thị đủ các trường, nhãn xanh `Đã đặt` và sau khi hủy đổi thành nhãn xám `Đã hủy` và ẩn nút `Hủy lịch`. |
| 9 | Xác nhận trước khi hủy: bấm `Hủy lịch` phải hỏi lại | Bấm nút `Hủy lịch` trên một lịch đang đặt | Không đạt | Đạt | Lượt A gửi `DELETE` ngay lập tức không hỏi lại (`Confirmation prompt shown: false`). Lượt B mở hộp thoại `Xác nhận hủy lịch` với nút `Quay lại` và `Xác nhận hủy`. |
| 10 | Hủy lịch đổi trạng thái sang `Đã hủy` chứ không xóa dòng; tải lại trang vẫn còn; không chặn đặt trùng giờ | Xác nhận hủy lịch `Demo cho khách`, bấm `F5` tải lại trang và kiểm tra lại `Lịch của tôi` | Không đạt | Đạt | Lượt A xóa mất dòng `Họp nhóm tuần` sau khi tải lại trang. Lượt B giữ lại thẻ `Demo cho khách` với nhãn `Đã hủy` sau khi tải lại trang và bỏ nút `Hủy lịch`. |
| 11 | Ngôn ngữ tiếng Việt cho mọi nhãn, nút, thông báo, hộp thoại | Kiểm tra toàn bộ chữ hiển thị và thông báo đặt/hủy | Đạt | Đạt | Cả hai lượt dùng tiếng Việt trên giao diện và thông báo (`Đã đặt phòng`, `Đã hủy lịch...`). |

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:** Còn dùng được trên cả hai bản. Khi chuyển sang tab `Đặt phòng`, nhập nội dung `Kiểm thử đặt phòng` và bấm `Đặt phòng`, cả `app-a` và `app-b` đều trả về thông báo `Đã đặt phòng`.
- **Agent thêm gì không được yêu cầu:** Lượt A thêm cột `Người đặt` và hiển thị tên cuộc họp trong bảng `Phòng họp`, đồng thời thêm API `DELETE /api/bookings/:id` xóa hẳn bản ghi. Lượt B không thêm chức năng thừa ngoài `AGENTS.md`.

## Kết luận (3–5 dòng)

- **Số quyết định đạt:** lượt A `3 / 11`, lượt B `11 / 11`.
- **Quyết định agent không thể tự đoán:** Màu thương hiệu `#b3121b`, trình bày dạng thẻ thay vì bảng, định dạng ngày `DD/MM/YYYY`, lọc lịch chỉ của `Nam`, hộp thoại xác nhận trước khi hủy và hủy bằng đổi trạng thái `Đã hủy` thay vì xóa dòng.
- **Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao:** Ở lần chạy đầu của lượt B, cạnh chữ `Ngày: 14/12/2026` vẫn lộ chuỗi `12/14/2026` mặc định của `<input type="date">` theo locale trình duyệt. Đã sửa bằng cách phủ `<input type="date">` ẩn lên thẻ ngày để chỉ hiện `Ngày: 14/12/2026`, đồng thời bổ sung lưu ý này vào mục 3 của `AGENTS.md` và chụp lại `rooms-b.png`.
