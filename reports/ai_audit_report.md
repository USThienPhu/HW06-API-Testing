**Khoa Công nghệ Thông tin (FIT) – Trường Đại học Khoa học Tự nhiên (HCMUS)**
**CS423 / CSC13003 – Kiểm chứng Phần mềm (AI-augmented · 2026)**
**CHÍNH SÁCH AI · BIỂU MẪU — 2026 v1.0**

# **AI Audit Report — Mẫu 5 mục cho mỗi Artifact (HW06)**

## **1. Thông tin Sinh viên**

| Mục | Giá trị |
| :--- | :--- |
| **Họ tên sinh viên (in hoa):** | THÁI THIÊN PHÚ |
| **MSSV:** | 23120327 |
| **Lớp / Khoá:** | Kiểm thử phần mềm - CQ2023/3 |
| **Giảng viên:** | Lâm Quan Vũ |
| **Mã bài tập:** | HW06-AI (API Testing) |
| **Ngày làm bài:** | 08/12/2026 |
| **Công cụ AI đã dùng:** | Gemini (Antigravity Agent) |
| **Có sử dụng AI:** | [x] Có  [ ] Không |

---

## **2. Bảng Audit — Tách riêng từng Prompt theo từng bước kỹ thuật**

| (1) Prompt + Công cụ | (2) Output AI | (3) Verdict | (4) Lý do (ISTQB / RFC / Spec) | (5) Bản SV sửa |
| :--- | :--- | :--- | :--- | :--- |
| **Artifact #1 — API 1 Domain & BVA**<br>Tool: Gemini (Antigravity)<br>Thời gian: 16:31 08/12/2026<br>Prompt: *"Dựa trên `api_specification.md` mục 1.2 (`POST /api/login`), hãy phân tích phân vùng tương đương và giá trị biên (BVA) cho `email` và `password`, sinh 14 test cases (`TC-A1-01` đến `TC-A1-14`)."* | Sinh `TC-A1-01`–`TC-A1-14` (valid login, wrong pass, non-existent email, invalid email format, empty/null, BVA 256 chars). | `INCOMPLETE` | `TC-A1-13` (leading/trailing spaces) ghi oracle mơ hồ ("Fails or trims consistently") — vi phạm ISTQB FL §1.1 (oracle phải tất định). | Sửa oracle `TC-A1-13` thành `401 / 400` theo RFC 5322; bổ sung `TC-A1-EXT-05`, `TC-A1-EXT-06`. |
| **Artifact #2 — API 1 State Transitions**<br>Tool: Gemini (Antigravity)<br>Thời gian: 16:31 08/12/2026<br>Prompt: *"Dựa trên `FR-02` trong `eshop-sut/README.md` (sai >= 3 lần liên tiếp khóa 30 giây, tăng đúng 1 đơn vị), hãy sinh 10 test cases chuyển đổi trạng thái (`TC-A1-15` đến `TC-A1-24`)."* | Sinh `TC-A1-15`–`TC-A1-24` kiểm tra lần sai 1, 2, 3, khóa 30s, reset counter, cô lập giữa user. | `INCOMPLETE` | ISTQB FL §4.2.4: AI chỉ kiểm tra HTTP 401 ở lần sai 1 và 2 nhưng không chèn probe đăng nhập đúng ngay sau lần sai thứ 2 để phát hiện lỗi tăng bộ đếm `+2`. | Bổ sung `TC-A1-EXT-02` (2 lần sai → đăng nhập đúng phải `200`) và `TC-A1-EXT-03` (kiểm tra mở khóa sau đúng 30s). Nhờ đó phát hiện `BUG-A1-02`. |
| **Artifact #3 — API 1 Security & Schema**<br>Tool: Gemini (Antigravity)<br>Thời gian: 16:31 08/12/2026<br>Prompt: *"Dựa trên `SEC-01`, `SEC-02`, `SEC-05`, hãy sinh 12 test cases bảo mật (SQLi, Info Leak, JWT) và Schema Validation cho `POST /api/login` (`TC-A1-25` đến `TC-A1-36`)."* | Sinh `TC-A1-25`–`TC-A1-36` kiểm tra SQLi, generic error, cấu trúc `message/token/user`. | `INCOMPLETE` | `TC-A1-33` chỉ kiểm tra sự tồn tại của `user.id`, `user.email`, `user.role` mà bỏ sót kiểm tra phủ định `user.password` (`SEC-01`) và `exp` claim trong JWT (RFC 7519). | Bổ sung `TC-A1-EXT-01` (assert không có `user.password`) và `TC-A1-EXT-04` (assert có `exp`). Phát hiện `BUG-A1-01` & `BUG-A1-03`. |
| **Artifact #4 — API 2 Domain & BVA**<br>Tool: Gemini (Antigravity)<br>Thời gian: 16:34 08/12/2026<br>Prompt: *"Dựa trên `api_specification.md` mục 4.3 (`POST /api/checkout`) và `FR-08`, hãy phân tích phân vùng tương đương & BVA cho `total_amount` và `shipping_address`, sinh 14 test cases (`TC-A2-01` đến `TC-A2-14`)."* | Sinh `TC-A2-01`–`TC-A2-14` với các phân vùng `0`, âm, string, null, địa chỉ rỗng/Unicode. | `INCOMPLETE` | AI xem `total_amount` như một tham số cần validate đầu vào, chưa nhấn mạnh yêu cầu `FR-08`: backend phải tự tính lại tổng tiền từ giỏ hàng, bỏ qua giá trị client gửi. | Cập nhật oracle `TC-A2-03`–`06` theo `FR-08`: không bao giờ lưu `0` hoặc số âm vào DB. |
| **Artifact #5 — API 2 State Transitions**<br>Tool: Gemini (Antigravity)<br>Thời gian: 16:34 08/12/2026<br>Prompt: *"Sinh 8 test cases kiểm thử luồng trạng thái Giỏ hàng → Thanh toán → Đơn hàng (`FR-07`, `FR-08`, `FR-10`) cho `POST /api/checkout` (`TC-A2-15` đến `TC-A2-22`)."* | Sinh `TC-A2-15`–`TC-A2-22` (giỏ trống, xóa giỏ sau checkout, double checkout, trạng thái khởi tạo `pending`). | `VALID` | Bao phủ đầy đủ chuyển đổi trạng thái theo ISTQB FL §4.2.4 và `FR-08`. | Giữ nguyên và đưa vào Newman (`TC-A2-15`, `TC-A2-EXT-02`), phát hiện `BUG-A2-02` & `BUG-A2-03`. |
| **Artifact #6 — API 2 Security & Schema**<br>Tool: Gemini (Antigravity)<br>Thời gian: 16:34 08/12/2026<br>Prompt: *"Dựa trên `SEC-02`, `SEC-04`, `SEC-05`, `SEC-06`, hãy sinh 14 test cases bảo mật (JWT, price tampering, mass assignment, SQLi, XSS) và Schema Validation cho `POST /api/checkout` (`TC-A2-23` đến `TC-A2-36`)."* | Sinh `TC-A2-23`–`TC-A2-36`. | `INCOMPLETE` | `TC-A2-26`, `27` chỉ kiểm tra status `200/400` khi gửi `total_amount: 1`, không chain với `GET /api/orders/:id` để kiểm tra giá trị thực sự lưu trong CSDL. | Bổ sung `TC-A2-EXT-01a/b` truy vấn lại đơn hàng vừa tạo, phát hiện `BUG-A2-01` (`total_amount` bị lưu thành `1`). |
| **Artifact #7 — API 3 Domain & BVA**<br>Tool: Gemini (Antigravity)<br>Thời gian: 16:36 08/12/2026<br>Prompt: *"Dựa trên `api_specification.md` mục 6.2 (`PUT /api/admin/orders/:id/status`), sinh 10 test cases phân vùng tương đương và giá trị biên cho `:id` và `status` (`TC-A3-01` đến `TC-A3-10`)."* | Sinh `TC-A3-01`–`TC-A3-10` (5 enum hợp lệ, enum lạ, rỗng, null, ID `999999`, `abc`). | `VALID` | Đầy đủ phân vùng hợp lệ/không hợp lệ và biên ID theo ISTQB FL §4.2.1–§4.2.2. | Giữ nguyên. |
| **Artifact #8 — API 3 State Machine (`FR-10`)**<br>Tool: Gemini (Antigravity)<br>Thời gian: 16:36 08/12/2026<br>Prompt: *"Dựa trên sơ đồ State Machine `FR-10` (`pending → confirmed → shipping → delivered` và `canceled`), hãy sinh 13 test cases chuyển đổi trạng thái hợp lệ và không hợp lệ cho `PUT /api/admin/orders/:id/status` (`TC-A3-11` đến `TC-A3-23`)."* | Sinh `TC-A3-11`–`TC-A3-23` (happy path, skip state, backward, final states). | `INCOMPLETE` | AI kiểm tra `delivered → canceled` và `canceled → confirmed`, nhưng **bỏ sót cạnh `canceled → delivered`** trong ma trận 5×5 các trạng thái kết thúc! | Bổ sung `TC-A3-EXT-01` (`canceled → delivered`), phát hiện trực tiếp `BUG-A3-02`! |
| **Artifact #9 — API 3 Security & Schema**<br>Tool: Gemini (Antigravity)<br>Thời gian: 16:36 08/12/2026<br>Prompt: *"Dựa trên `FR-12`, `SEC-02`, `SEC-03`, `SEC-05`, sinh 13 test cases bảo mật (Broken Access Control, forged JWT, SQLi) và Schema Validation cho `PUT /api/admin/orders/:id/status` (`TC-A3-24` đến `TC-A3-36`)."* | Sinh `TC-A3-24`–`TC-A3-36` bao gồm `TC-A3-26` (dùng token customer gọi API admin). | `VALID` | Kiểm tra đúng `SEC-03` & `FR-12`. Khi chạy Newman phát hiện ngay `BUG-A3-01` (customer token trả về `200` thay vì `403`). | Bổ sung thêm `TC-A3-EXT-03` (cross-user order tampering). |
| **Artifact #10 — Postman Collection & Pre-request Script**<br>Tool: Gemini (Antigravity)<br>Thời gian: 16:33 08/12/2026<br>Prompt: *"Chuyển các test cases đã audit thành Postman Collection v2.1 (`EShop_HW06.postman_collection.json`), kèm Pre-request Script gắn header `X-Student-Id: 23120327` cho mọi request."* | Sinh JSON Collection v2.1 + Environment + Pre-request Script. | `VALID` | Chạy thực tế bằng Newman 6.2.3 thành công, log console xác nhận header `X-Student-Id: 23120327` trên mọi request. | Giữ nguyên. |
| **Artifact #11 — Data-Driven CSV & Collection**<br>Tool: Gemini (Antigravity)<br>Thời gian: 16:39 08/12/2026<br>Prompt: *"Tạo file dữ liệu `postman/data/login_data.csv` và collection `EShop_DataDriven.postman_collection.json` để chạy Collection Runner / Newman với nhiều bộ dữ liệu."* | Sinh CSV 5 dòng + Collection dùng `pm.iterationData`. | `VALID` | Chạy thực tế Newman với `-d postman/data/login_data.csv` đạt 5/5 PASS. | Giữ nguyên. |
| **Artifact #12 — Agent Skill (`SKILL.md`)**<br>Tool: Gemini (Antigravity)<br>Thời gian: 16:29 08/12/2026<br>Prompt: *"Thiết kế Agent Skill chuẩn `SKILL.md` đặt tại `skills/api-test-generator/SKILL.md` mô tả quy trình sinh test case từng bước cho EShop SUT."* | Sinh `skills/api-test-generator/SKILL.md` & `skills/ai-audit-logger/SKILL.md`. | `VALID` | Đáp ứng cấu trúc Agent Skill tái sử dụng được (Mục 7). | Sinh viên tự vẽ sơ đồ kiến trúc `.png` (không dùng AI vẽ). |

---

## **3. Tổng kết Độ chính xác AI**

| Chỉ số | Số lượng | Tỉ lệ |
| :--- | :--- | :--- |
| **Tổng artifact AI sinh đã audit** | 12 | 100% |
| **VALID (đúng, dùng nguyên)** | 6 | 50.0% |
| **INVALID (sai; loại bỏ)** | 0 | 0.0% |
| **INCOMPLETE (chấp nhận sau khi sửa)** | 6 | 50.0% |

*(Trên tổng số 108 test cases AI sinh: 87 `VALID` = 80.6%, 20 `INCOMPLETE` = 18.5%, 1 `INVALID` = 0.9%, cộng thêm 16 test cases do sinh viên mở rộng = 124 test cases).*

---

## **4. Kết luận — Khi nào nên / không nên dùng AI?**

AI rất mạnh ở việc phân rã đặc tả thành các phân vùng tương đương, sinh nhanh khung test case và viết boilerplate script cho Postman/Newman. Tuy nhiên, AI thường bỏ sót các **assertion phủ định** (như kiểm tra response *không* chứa `user.password` theo `SEC-01`), các **cạnh chéo trong ma trận chuyển đổi trạng thái** (như `canceled → delivered`), và các kịch bản **chain nhiều API** để kiểm chứng dữ liệu thực sự lưu trong CSDL (như kiểm tra `total_amount` sau `POST /api/checkout`). Do đó, cần dùng AI theo từng bước kỹ thuật rõ ràng và luôn kết hợp Human Audit + chạy thực tế trên SUT.

---

## **5. Mandatory Disclosure**

*"Bộ test case, Postman Collection, script Newman và báo cáo này được sinh phiên bản đầu theo từng bước bởi Gemini (Antigravity Agent); tôi đã rà soát, gắn nhãn kiểm định (`VALID`/`INCOMPLETE`/`INVALID`) và chỉnh sửa 21 test cases, đồng thời tự thiết kế bổ sung 16 test cases mở rộng phát hiện các lỗ hổng bảo mật (`SEC-01`, `SEC-03`) và lỗi chuyển đổi trạng thái (`FR-02`, `FR-08`, `FR-10`); sơ đồ kiến trúc Agent Skill và các ảnh chụp bằng chứng thực thi do tôi tự thực hiện. AI Audit Report chi tiết đính kèm ở trên. Tôi cam đoan không dùng AI để sinh bất kỳ artifact nào thuộc danh mục bị cấm."*

| Họ tên sinh viên (in hoa): | THÁI THIÊN PHÚ |
| :--- | :--- |
| **MSSV:** | 23120327 |
| **Lớp / Khoá:** | Kiểm thử phần mềm - CQ2023/3 |
| **Môn học:** | CS423 / CSC13003 – Kiểm chứng Phần mềm |
| **Giảng viên:** | Lâm Quan Vũ |
| **Ngày:** | 08/12/2026 |
| **Chữ ký:** | Thái Thiên Phú |
