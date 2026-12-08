# HW06 – API Testing (EShop SUT)

- **Sinh viên:** Thái Thiên Phú
- **MSSV:** `23120327`
- **Repository:** `https://github.com/USThienPhu/HW06-API-Testing`
- **SUT:** EShop (`eshop-sut/`, Base URL: `http://localhost:3000`)

---

## 1. Bảng Tự đánh giá (Assessment Template)

| No. | Criteria | Max Grade | Self-Assessed Grade |
| :--- | :--- | :---: | :---: |
| 1 | API 1 (`POST /api/login` — `FR-02`) — full pipeline (generate + audit + extend + execute + bugs) | 30 | 28 |
| 2 | API 2 (`POST /api/checkout` — `FR-08`) — full pipeline (same criteria) | 30 | 28 |
| 3 | API 3 (`PUT /api/admin/orders/:id/status` — `FR-18` & `FR-10`) — full pipeline (same criteria) | 30 | 28 |
| 4 | Agent Skills (AI-driven test generator) | 10 | 9 |
| | **Total** | **100** | **93** |

---

## 2. Báo cáo Tóm tắt Kiểm thử (Test Summary Report)

- **Số lượng API kiểm thử:** 3 APIs (đại diện 3 Pool A, B, C)
- **Tổng số Test Cases AI sinh:** 108 (`36` / API)
  - Audit: `87` VALID | `20` INCOMPLETE (đã sửa) | `1` INVALID (đã sửa)
- **Tổng số Test Cases Sinh viên mở rộng:** 16 (`6` API 1 + `5` API 2 + `5` API 3)
- **Tổng số Test Cases thiết kế:** **124**
- **Kết quả thực thi Newman (Actual Execution on `http://localhost:3000`):**
  - **Main Suite (`EShop_HW06.postman_collection.json`):** 33 requests, 34 assertions (22 passed, 12 failed do phát hiện bug thực tế trong SUT).
  - **Data-Driven Suite (`EShop_DataDriven.postman_collection.json` + `login_data.csv`):** 5 iterations, 5/5 assertions PASSED.
- **Tổng số Bug phát hiện:** **10 bugs** (`4` ở API 1, `4` ở API 2, `2` ở API 3)

### Tính năng Postman / Newman đã sử dụng
1. **Collections & Folders:** Tổ chức phân cấp theo 3 API (`EShop_HW06.postman_collection.json`).
2. **Environment & Variables:** `EShop_Local.postman_environment.json` (`baseUrl`, `studentId`, `userToken`, `adminToken`, `orderId`, `cancelOrderId`).
3. **Collection-level Pre-request Script:** Tự động chèn header `X-Student-Id: 23120327` vào mọi request và ghi log console.
4. **Test Scripts (`pm.test` & Chai `pm.expect`):** Kiểm tra HTTP status, JSON schema, JWT payload, và business logic.
5. **Request Chaining:** Lưu `userToken`, `adminToken`, `orderId`, `tamperedOrderId` từ response trước để dùng cho request sau.
6. **Data-Driven Testing:** `EShop_DataDriven.postman_collection.json` chạy với `postman/data/login_data.csv` (`pm.iterationData`).
7. **Newman CLI & HTML Reports:** Xuất báo cáo chi tiết bằng `newman-reporter-htmlextra` tại `reports/newman/`.

### Bằng chứng Header `X-Student-Id: 23120327` (Postman Console)

![Postman Console X-Student-Id 23120327](reports/screenshots/postman_console_header.jpg)

---

## 3. Danh mục Tài liệu Nộp bài
- Hướng dẫn Agent & Skills: [AGENTS.md](file:///d:/Study/Y/Testing/HW06/AGENTS.md), [api-test-generator](file:///d:/Study/Y/Testing/HW06/skills/api-test-generator/SKILL.md), [ai-audit-logger](file:///d:/Study/Y/Testing/HW06/skills/ai-audit-logger/SKILL.md)
- Test Cases & Excel Summary: [api1_login_testcases.md](file:///d:/Study/Y/Testing/HW06/test-cases/api1_login_testcases.md), [api2_checkout_testcases.md](file:///d:/Study/Y/Testing/HW06/test-cases/api2_checkout_testcases.md), [api3_admin_order_status_testcases.md](file:///d:/Study/Y/Testing/HW06/test-cases/api3_admin_order_status_testcases.md), [HW06_TestCases_Summary.xlsx](file:///d:/Study/Y/Testing/HW06/test-cases/HW06_TestCases_Summary.xlsx)
- Postman & Newman Reports: [EShop_HW06.postman_collection.json](file:///d:/Study/Y/Testing/HW06/postman/EShop_HW06.postman_collection.json), [reports/newman/](file:///d:/Study/Y/Testing/HW06/reports/newman/)
- Bug Reports: [api1_login_bugs.md](file:///d:/Study/Y/Testing/HW06/reports/bugs/api1_login_bugs.md), [api2_checkout_bugs.md](file:///d:/Study/Y/Testing/HW06/reports/bugs/api2_checkout_bugs.md), [api3_admin_order_status_bugs.md](file:///d:/Study/Y/Testing/HW06/reports/bugs/api3_admin_order_status_bugs.md)
- CI/CD & Agent Skill Design: [cicd_report.md](file:///d:/Study/Y/Testing/HW06/reports/cicd_report.md), [agent_skill_design.md](file:///d:/Study/Y/Testing/HW06/reports/agent_skill_design.md)
- AI Governance: [ai_audit_report.md](file:///d:/Study/Y/Testing/HW06/reports/ai_audit_report.md), [ai_disclosure_form.md](file:///d:/Study/Y/Testing/HW06/reports/ai_disclosure_form.md), [ai_critique.md](file:///d:/Study/Y/Testing/HW06/reports/ai_critique.md)
- Git Commit Log: [git-log.txt](file:///d:/Study/Y/Testing/HW06/git-log.txt)
