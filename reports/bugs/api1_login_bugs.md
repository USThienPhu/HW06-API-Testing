# Bug Report — API 1: `POST /api/login` (`FR-02`)

Dựa trên kết quả chạy thực tế bằng Newman (`reports/newman/api1_login_report.html`) đối chiếu với `eshop-sut/README.md` (`FR-02`, `SEC-01`, `SEC-02`).

---

## BUG-A1-01: Phản hồi đăng nhập làm lộ mật khẩu plaintext (`user.password`) — Vi phạm `SEC-01`
- **GitHub Issue:** [#1](https://github.com/USThienPhu/HW06-API-Testing/issues/1) *(kèm ảnh chụp lỗi)*
- **Mức độ:** Critical (Security)
- **Test Case phát hiện:** `TC-A1-EXT-01` (Human-extended)
- **Mô tả:** Khi đăng nhập thành công (`POST /api/login`), server trả về toàn bộ bản ghi `user` từ SQLite, bao gồm cả trường `password` dạng plaintext (`"Test1234!"`) và `login_attempts`, `locked_until`.
- **Thực tế:** `200 OK`, JSON chứa `user.password: "Test1234!"`.
- **Kỳ vọng:** Theo `SEC-01`, mật khẩu không được lưu/trả về dạng plaintext; response `user` chỉ nên chứa `id`, `name`, `email`, `role`.
- **Vị trí code:** `eshop-sut/backend/server.js` dòng 52 (`res.json({ message: "Login successful", token, user })`).

## BUG-A1-02: Tài khoản bị khóa sớm sau 2 lần sai & thời gian khóa sai đặc tả (`180s` thay vì `30s`) — Vi phạm `FR-02`
- **GitHub Issue:** [#2](https://github.com/USThienPhu/HW06-API-Testing/issues/2) *(kèm ảnh chụp lỗi)*
- **Mức độ:** High (Functional / Logic)
- **Test Case phát hiện:** `TC-A1-EXT-02` (Human-extended)
- **Mô tả:** Theo `FR-02`, mỗi lần đăng nhập sai chỉ tăng bộ đếm lên **đúng 1 đơn vị** và khóa **30 giây** khi sai từ **3 lần trở lên**. Thực tế chỉ sau **2 lần** sai, lần thứ 3 nhập đúng mật khẩu đã bị trả về `403 Forbidden` (`"Tài khoản đã bị khóa. Vui lòng thử lại sau."`).
- **Thực tế:** `newAttempts = user.login_attempts + 2` (tăng 2/lần) và `lockedUntil = Date.now() + 180000` (180 giây).
- **Kỳ vọng:** Tăng đúng `1` đơn vị; khóa đúng `30000` ms (30 giây).
- **Vị trí code:** `eshop-sut/backend/server.js` dòng 54–57.

## BUG-A1-03: JWT Token không có thời hạn (`exp` claim) — Vi phạm `SEC-02` / RFC 7519
- **GitHub Issue:** [#3](https://github.com/USThienPhu/HW06-API-Testing/issues/3) *(kèm ảnh chụp lỗi)*
- **Mức độ:** Medium (Security)
- **Test Case phát hiện:** `TC-A1-EXT-04` (Human-extended)
- **Mô tả:** JWT token sinh ra không chứa trường `exp`, dẫn đến token có hiệu lực vô thời hạn nếu bị lộ.
- **Thực tế:** Payload JWT chỉ có `{ id, role, iat }`.
- **Kỳ vọng:** JWT cần có `expiresIn` (ví dụ `1h` / `24h`) tạo ra claim `exp`.
- **Vị trí code:** `eshop-sut/backend/server.js` dòng 51.

## BUG-A1-04: Không kiểm tra định dạng / thiếu trường đầu vào ở Backend (`401` thay vì `400`)
- **GitHub Issue:** [#4](https://github.com/USThienPhu/HW06-API-Testing/issues/4) *(kèm ảnh chụp lỗi)*
- **Mức độ:** Low (Validation)
- **Test Case phát hiện:** `TC-A1-05`, `TC-A1-07`, `TC-A1-11`
- **Mô tả:** Gửi email sai định dạng (`"testeshop.com"`), chuỗi rỗng `""`, hoặc body rỗng `{}` đều trả về `401 Unauthorized` thay vì `400 Bad Request`.
- **Kỳ vọng:** Trả về `400 Bad Request` kèm thông báo lỗi validation rõ ràng.
