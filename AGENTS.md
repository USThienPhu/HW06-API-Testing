# AGENTS.md — Hướng dẫn cho AI Agent thực hiện HW06 (API Testing)

Tài liệu này quy định quy trình, nguyên tắc và chuẩn mực bắt buộc mà mọi AI Agent phải tuân thủ khi hỗ trợ thực hiện bài tập **HW06 – API Testing** trên hệ thống **EShop SUT**.

---

## 1. Thông tin Dự án & Sinh viên
- **Sinh viên:** Thái Thiên Phú
- **MSSV:** `23120327`
- **SUT:** EShop (`eshop-sut/`, Base URL: `http://localhost:3000`)
- **Đặc tả API:** `eshop-sut/api_specification.md`
- **Đặc tả Yêu cầu & Bảo mật (FR-01–FR-19, SEC-01–SEC-07):** `eshop-sut/README.md`
- **Repository nộp bài:** `https://github.com/USThienPhu/HW06-API-Testing`

---

## 2. Nguyên tắc Vận hành Bắt buộc (AI-First & Anti-AI-Cheat)

1. **Không dùng một prompt tổng quát duy nhất ("one-shot"):**
   - Tuyệt đối không yêu cầu AI *"sinh toàn bộ test case cho mọi API rồi chạy luôn"*.
   - Phải dẫn dắt AI theo từng bước tương ứng với từng kỹ thuật kiểm thử:
     1. Phân tích đặc tả & phân vùng tương đương / giá trị biên (Domain Partitions & BVA).
     2. Chuyển đổi trạng thái (State Transitions — đặc biệt `FR-10`).
     3. Kiểm thử bảo mật (`SEC-01`–`SEC-07`, SQLi, IDOR, Broken Access Control, Mass Assignment).
     4. Kiểm thử Schema Validation (cấu trúc JSON, kiểu dữ liệu, trường bắt buộc).
2. **Tách riêng từng Prompt trong AI Audit Log:**
   - Mọi tương tác với AI đều phải được ghi nhận riêng lẻ vào **AI Audit Report** (`Template/[AI-02]...`) và `prompt_log.md`, ghi rõ: Tên công cụ AI, Ngày giờ, Prompt nguyên văn, Output AI, Verdict (`VALID` / `INVALID` / `INCOMPLETE`), Lý do theo ISTQB/RFC, và Bản sinh viên sửa.
3. **Human Review (Audit) & Mở rộng (Extend):**
   - Mục tiêu **≥ 35 test cases / API** do AI sinh theo từng bước.
   - Mọi test case AI sinh ra phải được gắn nhãn `VALID`, `INVALID`, hoặc `INCOMPLETE` kèm lý do kỹ thuật.
   - Bổ sung ít nhất **5 test cases mở rộng** do sinh viên/reviewer phát hiện mà AI bỏ sót (ưu tiên bảo mật & state transition), kèm giải thích nguyên nhân AI bỏ sót.
4. **Header định danh bắt buộc:**
   - Mọi HTTP request trong Postman Collection / Newman đều phải đính kèm header:
     `X-Student-Id: 23120327`
     thông qua Pre-request Script ở cấp Collection.
5. **Quy tắc Anti-AI-Cheat (Những phần KHÔNG được AI làm thay hoặc bịa đặt):**
   - Không bịa đặt kết quả chạy Newman, console log, hoặc ảnh chụp màn hình.
   - Không tự ý sinh ảnh sơ đồ cho phần Agent Skill (Mục 7): AI chỉ được viết pseudocode / mô tả kiến trúc; sơ đồ `.png` phải do sinh viên tự vẽ.
   - Mọi báo cáo lỗi (Bug Report) phải dựa trên kết quả chạy thực tế đối chiếu với `eshop-sut/README.md`.

---

## 3. Quy tắc Git Commit (Bắt buộc)

- **Mỗi công việc/bước riêng lẻ phải là một Git commit độc lập.**
- **KHÔNG** làm xong nhiều task rồi `git add .` và `git commit` gộp chung một lần.
- Quy ước commit cho từng bước:
  - `docs: add AGENTS.md guidelines`
  - `feat(skills): add api-test-generator and ai-audit-logger skills`
  - `chore: setup newman and htmlextra dependencies`
  - `test(api1): generate AI test cases for POST /api/login`
  - `test(api1): audit and fix AI test cases for POST /api/login`
  - `test(api1): extend human-missed test cases for POST /api/login`
  - `test(api1): execute newman tests and save report for POST /api/login`
  - `docs(api1): document bugs found in POST /api/login`
  - *(Tương tự cho `api2` và `api3`)*
  - `ci: add GitHub Actions workflow for Newman API tests`
  - `docs: add AI Audit Report, AI Critique, and main report`
- Cuối bài tập, xuất toàn bộ lịch sử commit ra file text (`git-log.txt`) bằng lệnh `git log --stat > git-log.txt`.

---

## 4. Cấu trúc Thư mục Chuẩn

```text
HW06/
├── AGENTS.md
├── README.md
├── git-log.txt
├── skills/
│   ├── api-test-generator/SKILL.md
│   └── ai-audit-logger/SKILL.md
├── postman/
│   ├── EShop_HW06.postman_collection.json
│   ├── EShop_Local.postman_environment.json
│   └── data/
├── test-cases/
│   ├── api1_login_testcases.md
│   ├── api2_checkout_testcases.md
│   ├── api3_admin_order_status_testcases.md
│   └── HW06_TestCases_Summary.xlsx
├── reports/
│   ├── newman/
│   ├── bugs/
│   ├── cicd_report.md
│   ├── main_report.md
│   ├── ai_audit_report.md
│   ├── ai_disclosure_form.md
│   └── ai_critique.md
└── .github/
    └── workflows/
        └── api-tests.yml
```
