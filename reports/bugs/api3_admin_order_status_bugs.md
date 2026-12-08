# Bug Report — API 3: `PUT /api/admin/orders/:id/status` (`FR-18` & `FR-10`)

Dựa trên kết quả chạy thực tế bằng Newman (`reports/newman/api3_admin_order_status_report.html`) đối chiếu với `eshop-sut/README.md` (`FR-10`, `FR-12`, `FR-18`, `SEC-03`).

---

## BUG-A3-01: Broken Access Control — Customer thường có thể đổi trạng thái đơn hàng qua API Admin — Vi phạm `FR-12` & `SEC-03`
- **GitHub Issue:** [#9](https://github.com/USThienPhu/HW06-API-Testing/issues/9) *(kèm ảnh chụp lỗi)*
- **Mức độ:** Critical (Security)
- **Test Case phát hiện:** `TC-A3-26` & `TC-A3-EXT-03`
- **Mô tả:** Endpoint `PUT /api/admin/orders/:id/status` chỉ dùng middleware `authenticateToken` mà không kiểm tra `req.user.role === 'admin'`. Khi gửi JWT của tài khoản khách hàng (`test@eshop.com`), hệ thống vẫn trả về `200 OK` và cập nhật trạng thái đơn hàng.
- **Kỳ vọng:** Theo `FR-12` và `SEC-03`, phải kiểm tra `role === 'admin'` trong Token và trả về `403 Forbidden` nếu không phải Admin.
- **Vị trí code:** `eshop-sut/backend/server.js` dòng 525.

## BUG-A3-02: Cho phép chuyển từ trạng thái kết thúc `canceled` sang `delivered` — Vi phạm `FR-10` & `FR-13`
- **GitHub Issue:** [#10](https://github.com/USThienPhu/HW06-API-Testing/issues/10) *(kèm ảnh chụp lỗi)*
- **Mức độ:** High (State Machine / Business Logic)
- **Test Case phát hiện:** `TC-A3-EXT-01` & `TC-A3-EXT-05` (Human-extended)
- **Mô tả:** Theo `FR-10`, `delivered` và `canceled` là các **trạng thái kết thúc (Final States)** — không được chuyển sang bất kỳ trạng thái nào khác. Tuy nhiên, backend cho phép chuyển `canceled → delivered` (`200 OK`), làm sai lệch luôn tổng doanh thu Dashboard (`FR-13`).
- **Kỳ vọng:** Trả về `400 Bad Request` (`Invalid state transition from canceled to delivered`).
- **Vị trí code:** `eshop-sut/backend/server.js` dòng 550–551 (`if (currentStatus === "canceled" && status === "delivered") isValidTransition = true;`).
