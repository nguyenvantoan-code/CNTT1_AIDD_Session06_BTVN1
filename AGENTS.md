# Quy ước dự án Đặt phòng họp

Tham khảo giao diện mẫu tại `docs/design/rooms.png` và `docs/design/my-bookings.png`. Mọi quyết định dưới đây đều phải kiểm tra được trên giao diện web.

1. **Màu chủ đạo `#b3121b`**: Tên app trên thanh điều hướng, mục điều hướng đang chọn (chữ và gạch chân), nút chính (`Đặt phòng`, `Đặt phòng này`), và viền/chữ nút `Hủy lịch` dùng màu `#b3121b`.
2. **Thanh điều hướng**: Đầu trang có tên `Đặt phòng họp` và đúng 3 mục: `Đặt phòng`, `Phòng họp`, `Lịch của tôi`.
3. **Định dạng ngày hiển thị**: Mọi ngày hiển thị cho người dùng viết dạng `DD/MM/YYYY` (ví dụ `14/12/2026`), không để `<input type="date">` hiển thị chuỗi `MM/DD/YYYY` mặc định của trình duyệt cạnh ngày đã định dạng; API và SQLite vẫn lưu dạng `YYYY-MM-DD` (ví dụ `2026-12-14`).
4. **Trình bày dạng thẻ**: Mọi danh sách (danh sách phòng, danh sách lịch đặt) phải hiển thị bằng lưới thẻ (card), không dùng `<table>`.
5. **Màn "Phòng họp" (`docs/design/rooms.png`)**: Có bộ chọn ngày hiển thị dạng `Ngày: DD/MM/YYYY` (mặc định `14/12/2026`). Mỗi thẻ phòng hiển thị tên phòng, `Sức chứa: X người`, các khung giờ đã đặt trong ngày (`HH:MM–HH:MM đã đặt`) hoặc `Còn trống cả ngày`, và nút `Đặt phòng này` (bấm vào sẽ mở màn `Đặt phòng` với phòng và ngày đó được chọn sẵn).
6. **Không quản lý phòng**: Không thêm nút hay API tạo, sửa, xóa phòng họp.
7. **Người dùng thử cố định là `Nam`**: Không làm màn đăng nhập. Màn `Lịch của tôi` chỉ hiển thị các lịch từ database của `owner = 'Nam'`, không hiển thị lịch của người khác và không chép dữ liệu giả từ ảnh mockup.
8. **Màn "Lịch của tôi" (`docs/design/my-bookings.png`)**: Mỗi thẻ hiển thị tiêu đề cuộc họp, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn trạng thái (`Đã đặt` hoặc `Đã hủy`), và nút viền đỏ `Hủy lịch` (chỉ hiện khi trạng thái là `Đã đặt`).
9. **Xác nhận trước khi hủy**: Khi bấm `Hủy lịch`, phải hiện hộp thoại/bước hỏi xác nhận lại trước khi gửi yêu cầu hủy.
10. **Hủy lịch bằng đổi trạng thái**: Hủy lịch chỉ cập nhật trạng thái sang `Đã hủy` trong database chứ không xóa dòng; tải lại trang vẫn thấy thẻ với nhãn `Đã hủy` và không còn nút `Hủy lịch`. Lịch đã hủy không còn tính là đang đặt trên màn `Phòng họp` và không chặn đặt trùng giờ.
11. **Ngôn ngữ tiếng Việt**: Mọi nhãn, nút, thông báo thành công/lỗi và hộp thoại xác nhận đều dùng tiếng Việt.
