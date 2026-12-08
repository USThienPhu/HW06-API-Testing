# Bug Report — API 2: `POST /api/checkout` (`FR-08`)

Dựa trên kết quả chạy thực tế bằng Newman (`reports/newman/api2_checkout_report.html`) đối chiếu với `eshop-sut/README.md` (`FR-08`).

---

## BUG-A2-01: Backend tin tưởng hoàn toàn `total_amount` từ client (Client-side Price Tampering) — Vi phạm `FR-08`
- **GitHub Issue:** [#5](https://github.com/USThienPhu/HW06-API-Testing/issues/5) *(kèm ảnh chụp lỗi)*
- **Mức độ:** Critical (Business Logic / Security)
- **Test Case phát hiện:** `TC-A2-EXT-01` (Human-extended)
- **Mô tả:** Giỏ hàng của user có tổng tiền `100,000 ₫`, nhưng khi gửi `POST /api/checkout` với `"total_amount": 1`, server vẫn tạo đơn hàng với `total_amount = 1`.
- **Thực tế:** `GET /api/orders/:id` trả về `total_amount: 1`.
- **Kỳ vọng:** Theo `FR-08`: *"Backend phải tự tính lại tổng tiền; không chấp nhận giá trị `total_amount` do client gửi lên."*
- **Vị trí code:** `eshop-sut/backend/server.js` dòng 299–303.

## BUG-A2-02: Giỏ hàng không được xóa sau khi đặt hàng thành công — Vi phạm `FR-08`
- **GitHub Issue:** [#6](https://github.com/USThienPhu/HW06-API-Testing/issues/6) *(kèm ảnh chụp lỗi)*
- **Mức độ:** High (Functional)
- **Test Case phát hiện:** `TC-A2-EXT-02` (Human-extended)
- **Mô tả:** Sau khi `POST /api/checkout` trả về `200 OK`, gọi `GET /api/cart` vẫn thấy sản phẩm cũ nằm trong giỏ.
- **Kỳ vọng:** Theo `FR-08`: *"Sau thanh toán thành công, giỏ hàng được xóa."* (`userCarts[userId] = []`).

## BUG-A2-03: Cho phép Checkout khi giỏ hàng trống — Vi phạm `FR-08`
- **GitHub Issue:** [#7](https://github.com/USThienPhu/HW06-API-Testing/issues/7) *(kèm ảnh chụp lỗi)*
- **Mức độ:** High (Functional / Logic)
- **Test Case phát hiện:** `TC-A2-15`
- **Mô tả:** Khi chưa thêm sản phẩm nào vào giỏ hàng, `POST /api/checkout` vẫn trả về `200 OK` và tạo đơn hàng mới.
- **Kỳ vọng:** Trả về `400 Bad Request` khi giỏ hàng rỗng.

## BUG-A2-04: Chấp nhận `shipping_address` rỗng (`""`) — Thiếu Input Validation
- **GitHub Issue:** [#8](https://github.com/USThienPhu/HW06-API-Testing/issues/8) *(kèm ảnh chụp lỗi)*
- **Mức độ:** Medium (Validation)
- **Test Case phát hiện:** `TC-A2-07`
- **Mô tả:** Gửi `"shipping_address": ""` vẫn tạo đơn hàng thành công `200 OK`.
- **Kỳ vọng:** Trả về `400 Bad Request`.
