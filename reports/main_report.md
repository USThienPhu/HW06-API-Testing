# Báo cáo Chính — HW06: API Testing (EShop SUT)

- **Môn học:** CS423 / CSC13003 – Kiểm chứng Phần mềm (AI-augmented · 2026)
- **Sinh viên thực hiện:** Thái Thiên Phú
- **MSSV:** `23120327`
- **Lớp / Khoá:** Kiểm thử phần mềm - CQ2023/3
- **Giảng viên:** Lâm Quan Vũ
- **Ngày hoàn thành:** 08/12/2026
- **Hệ thống kiểm thử (SUT):** EShop (`eshop-sut/`, Base URL: `http://localhost:3000`)
- **Repository GitHub:** `https://github.com/USThienPhu/HW06-API-Testing`

---

## 1. Bảng Tự đánh giá & Tóm tắt Kết quả Kiểm thử

### 1.1 Bảng Tự đánh giá (Assessment Template)

| No. | Criteria | Max Grade | Self-Assessed Grade |
| :--- | :--- | :---: | :---: |
| 1 | API 1 (`POST /api/login` — `FR-02`) — full pipeline (generate + audit + extend + execute + bugs) | 30 | 28 |
| 2 | API 2 (`POST /api/checkout` — `FR-08`) — full pipeline (same criteria) | 30 | 28 |
| 3 | API 3 (`PUT /api/admin/orders/:id/status` — `FR-18` & `FR-10`) — full pipeline (same criteria) | 30 | 28 |
| 4 | Agent Skills (AI-driven test generator) | 10 | 9 |
| | **Total** | **100** | **93** |

### 1.2 Báo cáo Tóm tắt Kiểm thử (Test Summary Report)

- **Số lượng API kiểm thử:** 3 APIs (đại diện 3 Pool A, B, C của EShop SUT).
- **Tổng số Test Cases AI sinh (step-by-step):** **108** (`36` test cases / API).
  - Kết quả Human Audit: **`87` VALID** (80.6%) | **`20` INCOMPLETE** (18.5%, đã sửa) | **`1` INVALID** (0.9%, đã sửa).
- **Tổng số Test Cases Sinh viên mở rộng:** **16** (`6` API 1 + `5` API 2 + `5` API 3).
- **Tổng số Test Cases thiết kế hoàn chỉnh:** **124** (chi tiết tại `test-cases/HW06_TestCases_Summary.xlsx`).
- **Kết quả thực thi Newman trên `http://localhost:3000`:**
  - **Main Suite (`postman/EShop_HW06.postman_collection.json`):** `33` requests, `34` assertions (`22` passed, `12` failed do phát hiện **10 bugs thực tế** trong SUT).
  - **Data-Driven Suite (`postman/EShop_DataDriven.postman_collection.json` + `postman/data/login_data.csv`):** `5` iterations, `5/5` assertions **PASSED**.
- **Tổng số Bug phát hiện:** **10 bugs** (`4` ở API 1, `4` ở API 2, `2` ở API 3).

---

## 2. Lựa chọn API, Tính năng Postman & Bằng chứng `X-Student-Id`

### 2.1 Danh sách 3 API được chọn

| Pool | Feature | Endpoint | Yêu cầu liên quan |
| :--- | :--- | :--- | :--- |
| **Pool A** | Đăng nhập & Khóa tài khoản (`FR-02`) | `POST /api/login` | `FR-02`, `SEC-01`, `SEC-02`, `SEC-05` |
| **Pool B** | Thanh toán / Tạo đơn hàng (`FR-08`) | `POST /api/checkout` | `FR-07`, `FR-08`, `FR-10`, `SEC-02`, `SEC-04`–`06` |
| **Pool C** | Cập nhật trạng thái đơn hàng Admin (`FR-18` & `FR-10`) | `PUT /api/admin/orders/:id/status` | `FR-10`, `FR-12`, `FR-18`, `SEC-02`, `SEC-03`, `SEC-05` |

### 2.2 Các tính năng Postman / Newman đã sử dụng

1. **Collections & Folders:** Tổ chức phân cấp theo 3 API (`EShop_HW06.postman_collection.json`) và bộ Data-Driven (`EShop_DataDriven.postman_collection.json`).
2. **Environment & Variables:** `EShop_Local.postman_environment.json` quản lý `baseUrl`, `studentId`, `userEmail`, `userToken`, `adminToken`, `orderId`, `tamperedOrderId`, `cancelOrderId`.
3. **Collection-level Pre-request Script:** Tự động chèn header `X-Student-Id: 23120327` vào mọi HTTP request và log ra Console.
4. **Test Scripts (`pm.test` & Chai `pm.expect`):** Kiểm tra HTTP status, JSON Schema, cấu trúc & `exp` claim của JWT, kiểm tra phủ định (`user.password`), và đối chiếu dữ liệu CSDL.
5. **Request Chaining:** Lưu `userToken`, `adminToken`, `orderId`, `tamperedOrderId` từ response trước để truyền cho request sau (ví dụ `POST /api/checkout` → `GET /api/orders/:id`).
6. **Data-Driven Testing:** Chạy Collection với file CSV (`postman/data/login_data.csv`) qua `pm.iterationData`.
7. **Newman CLI & HTML Reporter:** Chạy tự động qua CLI và xuất báo cáo HTML chi tiết bằng `newman-reporter-htmlextra` tại `reports/newman/`.

### 2.3 Bằng chứng Header `X-Student-Id: 23120327` (Anti-AI-Cheat)

Ảnh chụp Postman Console xác nhận Pre-request Script chèn header `X-Student-Id: 23120327` cho mọi request:

![Postman Console X-Student-Id 23120327](screenshots/postman_console_header.jpg)

---

## 3. Quy trình & Kết quả Kiểm thử Chi tiết theo từng API

Mỗi API được thực hiện theo đúng quy trình 5 bước (không dùng one-shot prompt): **(1) Generate step-by-step với AI** (Domain/BVA → State Transitions → Security & Schema) → **(2) Human Audit** → **(3) Human Extend** → **(4) Execute bằng Postman/Newman** → **(5) Report Bugs**.

### 3.1 API 1: `POST /api/login` (`FR-02`)
- **Tài liệu chi tiết:** `test-cases/api1_login_testcases.md`, `reports/newman/api1_login_report.html`, `reports/newman/datadriven_login_report.html`.
- **Sinh & Audit (36 AI cases):**
  - `14` Domain & BVA (`TC-A1-01`..`14`), `10` State Transitions (`TC-A1-15`..`24`), `12` Security & Schema (`TC-A1-25`..`36`).
  - **Audit:** `24 VALID`, `11 INCOMPLETE` (sửa `TC-A1-05`–`12` oracle 400 vs 401; `TC-A1-15`–`16` bổ sung probe sau lần sai thứ 2; `TC-A1-29` thêm kiểm tra `exp`; `TC-A1-33` thêm kiểm tra phủ định `user.password`), `1 INVALID` (`TC-A1-13` oracle mơ hồ, sửa theo RFC 5322).
- **Mở rộng (6 Human cases: `TC-A1-EXT-01`..`06`):** Tập trung vào các điểm AI bỏ sót: lộ `user.password` (`SEC-01`), probe lần sai thứ 2 phát hiện cộng dồn `+2` (`FR-02`), thời gian khóa thực tế 180s thay vì 30s (`FR-02`), thiếu `exp` trong JWT (`SEC-02`), email hoa/thường, và body `{}`/`[]`.
- **Bugs phát hiện (4 bugs):**
  - `BUG-A1-01` (Critical — `SEC-01`): Response trả về `user.password` dạng plaintext (`eshop-sut/backend/server.js:52`).
  - `BUG-A1-02` (High — `FR-02`): Sai 2 lần đã bị khóa (tăng `+2` thay vì `+1`) và khóa `180s` thay vì `30s` (`server.js:54–57`).
  - `BUG-A1-03` (Medium — `SEC-02`): JWT token không có `exp` claim (`server.js:51`).
  - `BUG-A1-04` (Low — Validation): Email sai định dạng hoặc body rỗng trả `401` thay vì `400`.

### 3.2 API 2: `POST /api/checkout` (`FR-08`)
- **Tài liệu chi tiết:** `test-cases/api2_checkout_testcases.md`, `reports/newman/api2_checkout_report.html`.
- **Sinh & Audit (36 AI cases):**
  - `14` Domain & BVA (`TC-A2-01`..`14`), `8` State & Cart Workflow (`TC-A2-15`..`22`), `14` Security & Schema (`TC-A2-23`..`36`).
  - **Audit:** `30 VALID`, `6 INCOMPLETE` (cập nhật oracle `TC-A2-03`–`06` theo `FR-08` backend phải tự tính lại `total_amount`; bổ sung chaining `GET /api/orders/:id` cho `TC-A2-26`–`27`).
- **Mở rộng (5 Human cases: `TC-A2-EXT-01`..`05`):** Chaining `POST /api/checkout` (`total_amount: 1`) → `GET /api/orders/:id` kiểm tra price tampering, kiểm tra `GET /api/cart` sau checkout, mass assignment `status: "delivered"`, SQLi trong `shipping_address`, và duplicate checkout.
- **Bugs phát hiện (4 bugs):**
  - `BUG-A2-01` (Critical — `FR-08`): Backend tin tưởng `total_amount` từ client gửi lên (`1` ₫ được lưu thẳng vào DB, `server.js:299–303`).
  - `BUG-A2-02` (High — `FR-08`): Giỏ hàng không được xóa sau khi đặt hàng thành công.
  - `BUG-A2-03` (High — `FR-08`): Cho phép checkout thành công `200 OK` khi giỏ hàng trống.
  - `BUG-A2-04` (Medium — Validation): Chấp nhận `shipping_address` rỗng `""` trả về `200 OK`.

### 3.3 API 3: `PUT /api/admin/orders/:id/status` (`FR-18` & `FR-10`)
- **Tài liệu chi tiết:** `test-cases/api3_admin_order_status_testcases.md`, `reports/newman/api3_admin_order_status_report.html`.
- **Sinh & Audit (36 AI cases):**
  - `10` Domain & BVA (`TC-A3-01`..`10`), `13` State Machine `FR-10` (`TC-A3-11`..`23`), `13` Security & Schema (`TC-A3-24`..`36`).
  - **Audit:** `33 VALID`, `3 INCOMPLETE` (bổ sung đầy đủ các cạnh cấm của ma trận 5×5 trạng thái `FR-10`, đặc biệt từ `canceled` và `delivered`).
- **Mở rộng (5 Human cases: `TC-A3-EXT-01`..`05`):** Kiểm tra chuyển trạng thái `canceled → delivered`, `delivered → shipping`, customer token đổi trạng thái đơn của người khác (IDOR + Broken Access Control), đồng bộ timestamp sau cập nhật, và ảnh hưởng sai lệch doanh thu Dashboard (`FR-13`) khi đơn `canceled` bị chuyển thành `delivered`.
- **Bugs phát hiện (2 bugs):**
  - `BUG-A3-01` (Critical — `FR-12` & `SEC-03`): Broken Access Control — endpoint chỉ dùng `authenticateToken`, không kiểm tra `role === 'admin'`, nên token customer vẫn gọi thành công `200 OK` (`server.js:525`).
  - `BUG-A3-02` (High — `FR-10` & `FR-13`): Cho phép chuyển từ trạng thái kết thúc `canceled` sang `delivered` (`server.js:550–551`), gây sai lệch doanh thu Dashboard.

---

## 4. Tổng hợp Báo cáo Lỗi & GitHub Issues

Toàn bộ **10 bugs** đều được ghi nhận chi tiết kèm vị trí code trong báo cáo Markdown (`reports/bugs/api1_login_bugs.md`, `reports/bugs/api2_checkout_bugs.md`, `reports/bugs/api3_admin_order_status_bugs.md`) và được tạo Issue kèm ảnh chụp lỗi thực tế trên trang [GitHub Issues](https://github.com/USThienPhu/HW06-API-Testing/issues):

| Bug ID | API | Mô tả ngắn | Mức độ | GitHub Issue (kèm ảnh lỗi) |
| :--- | :--- | :--- | :---: | :--- |
| `BUG-A1-01` | `POST /api/login` | Lộ mật khẩu plaintext `user.password` (`SEC-01`) | Critical | [Issue #1](https://github.com/USThienPhu/HW06-API-Testing/issues/1) |
| `BUG-A1-02` | `POST /api/login` | Khóa sớm sau 2 lần sai (`+2`) & khóa `180s` thay vì `30s` (`FR-02`) | High | [Issue #2](https://github.com/USThienPhu/HW06-API-Testing/issues/2) |
| `BUG-A1-03` | `POST /api/login` | JWT Token thiếu `exp` claim (`SEC-02`) | Medium | [Issue #3](https://github.com/USThienPhu/HW06-API-Testing/issues/3) |
| `BUG-A1-04` | `POST /api/login` | Email sai định dạng / body rỗng trả `401` thay vì `400` | Low | [Issue #4](https://github.com/USThienPhu/HW06-API-Testing/issues/4) |
| `BUG-A2-01` | `POST /api/checkout` | Client-side price tampering `total_amount` (`FR-08`) | Critical | [Issue #5](https://github.com/USThienPhu/HW06-API-Testing/issues/5) |
| `BUG-A2-02` | `POST /api/checkout` | Giỏ hàng không được xóa sau checkout (`FR-08`) | High | [Issue #6](https://github.com/USThienPhu/HW06-API-Testing/issues/6) |
| `BUG-A2-03` | `POST /api/checkout` | Cho phép checkout khi giỏ hàng trống (`FR-08`) | High | [Issue #7](https://github.com/USThienPhu/HW06-API-Testing/issues/7) |
| `BUG-A2-04` | `POST /api/checkout` | Chấp nhận `shipping_address` rỗng `""` | Medium | [Issue #8](https://github.com/USThienPhu/HW06-API-Testing/issues/8) |
| `BUG-A3-01` | `PUT /api/admin/orders/:id/status` | Broken Access Control — customer gọi được API Admin (`FR-12`, `SEC-03`) | Critical | [Issue #9](https://github.com/USThienPhu/HW06-API-Testing/issues/9) |
| `BUG-A3-02` | `PUT /api/admin/orders/:id/status` | Cho phép chuyển `canceled → delivered` (`FR-10`, `FR-13`) | High | [Issue #10](https://github.com/USThienPhu/HW06-API-Testing/issues/10) |

---

## 5. Báo cáo Tích hợp CI/CD (GitHub Actions + Newman)

Pipeline được cấu hình tại `.github/workflows/api-tests.yml` (`ubuntu-latest`, Node.js 20, Newman `6.2.3`, `newman-reporter-htmlextra`), tự động reset SQLite DB, khởi chạy backend EShop, chạy bộ Data-Driven (gate pass/fail) và Full Suite (`continue-on-error: true`), đồng thời lưu artifact `newman-reports-23120327`. Chi tiết xem `reports/cicd_report.md`.

- **Lần chạy 1 (ALL PASS):** Commit `a12f419` — [Actions Run #48032476881](https://github.com/USThienPhu/HW06-API-Testing/actions/runs/48032476881) (`5/5` iterations PASS).
- **Lần chạy 2 (1 FAIL):** Commit `3f52688` — [Actions Run #48032723484](https://github.com/USThienPhu/HW06-API-Testing/actions/runs/48032723484) (`4/5` PASS, `1/5` FAIL ở case `Wrong Password`), sau đó revert tại `6c90521`.

| Lần chạy 1 — PASS | Lần chạy 2 — 1 Test Case FAIL |
| :---: | :---: |
| ![CI Pass](screenshots/ci_pass.png) | ![CI Fail](screenshots/ci_fail.png) |

---

## 6. Thiết kế Agent Skill (Mục 7 — Bloom-AI G9.5)

Hệ thống Agent Skill tái sử dụng được cài đặt tại `skills/api-test-generator/SKILL.md` và `skills/ai-audit-logger/SKILL.md`, với kiến trúc 7 bước (Input Parser → Domain & BVA → State Transition → Security & Schema → Human Audit Gate → Postman/Newman Emitter → AI Audit Logger). Pseudocode và mã Mermaid được trình bày chi tiết tại `reports/agent_skill_design.md`.

### Sơ đồ Kiến trúc (Self-drawn)

![Agent Skill Architecture](agent_skill_architecture.png)

---

## 7. Phụ lục Bắt buộc: AI Audit Report, AI Critique & AI Disclosure

### 7.1 Tóm tắt AI Audit Report (`reports/ai_audit_report.md`)
Toàn bộ 12 tương tác với AI (**Gemini — Antigravity Agent**) đều được tách riêng từng prompt theo từng bước kỹ thuật và ghi nhận đầy đủ thời gian, prompt nguyên văn, output, verdict, lý do theo ISTQB/RFC/Spec và bản sinh viên sửa tại `reports/ai_audit_report.md`:

| Chỉ số Audit | Số lượng | Tỉ lệ |
| :--- | :---: | :---: |
| **Tổng artifact AI sinh đã audit** | 12 | 100% |
| **VALID (đúng, dùng nguyên)** | 6 | 50.0% |
| **INVALID (sai; loại bỏ)** | 0 | 0.0% |
| **INCOMPLETE (chấp nhận sau khi sửa)** | 6 | 50.0% |
| *Tổng hợp trên 108 test cases AI sinh* | *87 VALID / 20 INCOMPLETE / 1 INVALID* | *80.6% / 18.5% / 0.9%* |

### 7.2 AI Critique (284 từ — `reports/ai_critique.md`)

> Trong quá trình kiểm thử 3 API của hệ thống EShop (`POST /api/login`, `POST /api/checkout`, `PUT /api/admin/orders/:id/status`), AI (Gemini) hỗ trợ hiệu quả khi phân vùng tương đương, giá trị biên và sinh nhanh `pm.test()` cho Postman/Newman. Tuy nhiên, khi đối chiếu đặc tả và kết quả chạy thực tế, AI bộc lộ ba hạn chế rõ rệt.
>
> Thứ nhất, AI có thiên hướng kiểm thử tích cực (positive-bias) với JSON Schema: ở `POST /api/login`, AI kiểm tra các trường cần có (`id`, `email`, `role`) nhưng bỏ sót assertion phủ định để bắt lỗi lộ `user.password` (`SEC-01`) và thiếu claim `exp` trong JWT (`SEC-02`). Thứ hai, với State Transition Testing, AI sinh các ca tuyến tính nên bỏ sót các cạnh bất thường trong ma trận trạng thái — điển hình là phép chuyển `canceled → delivered` (`FR-10`), cũng như không kiểm chứng ngay sau lần đăng nhập sai thứ 2 để phát hiện lỗi cộng dồn `+2` (`FR-02`). Thứ ba, AI ít nối chuỗi nhiều API (API chaining) để kiểm tra dữ liệu lưu trong CSDL, như gọi `GET /api/orders/:id` sau `POST /api/checkout` để bắt lỗi giả mạo `total_amount`.
>
> Nguyên nhân là mô hình ngôn ngữ lớn suy luận theo mẫu phổ biến thay vì mô hình hóa đầy đủ bảng chuyển đổi trạng thái và luồng dữ liệu đầu-cuối. Nguyên tắc rút ra khi cộng tác với AI là: **không dùng một prompt tổng quát**, mà chia nhỏ theo từng kỹ thuật kiểm thử, luôn kiểm tra điều kiện phủ định lẫn trạng thái CSDL, và lấy kết quả chạy thực tế trên SUT làm chuẩn xác minh cuối cùng.

### 7.3 Mandatory AI Disclosure (`reports/ai_disclosure_form.md`)
- **Mức độ sử dụng AI:** Cấp 4 (AI-augmented with mandatory Human Audit & Execution).
- **Công cụ sử dụng:** Gemini (Antigravity Agent).
- **Cam kết:** Sinh viên đã rà soát toàn bộ 108 test cases, sửa 21 test cases (`20 INCOMPLETE` + `1 INVALID`), bổ sung 16 test cases mở rộng, tự chạy Newman trên SUT cục bộ (`http://localhost:3000`), tự vẽ sơ đồ kiến trúc `agent_skill_architecture.png`, và không sử dụng AI để giả lập kết quả chạy hay sinh ảnh sơ đồ tự vẽ.

---

## 8. Danh mục Tài liệu Nộp bài

- **Báo cáo chính & tóm tắt:** `README.md`, `reports/main_report.md` (+ PDF)
- **Test Cases & Excel:** `test-cases/api1_login_testcases.md`, `test-cases/api2_checkout_testcases.md`, `test-cases/api3_admin_order_status_testcases.md`, `test-cases/HW06_TestCases_Summary.xlsx`
- **Postman & Newman:** `postman/EShop_HW06.postman_collection.json`, `postman/EShop_DataDriven.postman_collection.json`, `postman/EShop_Local.postman_environment.json`, `postman/data/login_data.csv`, `reports/newman/*.html`
- **Bug Reports:** `reports/bugs/api1_login_bugs.md`, `reports/bugs/api2_checkout_bugs.md`, `reports/bugs/api3_admin_order_status_bugs.md`
- **CI/CD & Agent Skill:** `.github/workflows/api-tests.yml`, `reports/cicd_report.md`, `skills/*/SKILL.md`, `reports/agent_skill_design.md`, `reports/agent_skill_architecture.png`
- **AI Governance:** `reports/ai_audit_report.md` (+ PDF), `reports/ai_critique.md` (+ PDF), `reports/ai_disclosure_form.md`
- **Git Commit Log:** `git-log.txt`
