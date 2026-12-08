**Khoa Công nghệ Thông tin (FIT) – Trường Đại học Khoa học Tự nhiên (HCMUS)**
**CS423 / CSC13003 – Kiểm chứng Phần mềm (AI-augmented · 2026)**

# **Biểu mẫu Khai báo Sử dụng AI (AI Disclosure Form)**

## **1. Thông tin Môn học & Sinh viên**

| Mục | Giá trị |
| :--- | :--- |
| **Môn học:** | CS423 / CSC13003 – Kiểm chứng Phần mềm |
| **Mã bài tập:** | HW06-AI |
| **Tên bài tập:** | API Testing on EShop SUT |
| **Cấp độ AI (1–5):** | Cấp 4 (AI-augmented with mandatory Human Audit & Execution) |
| **Ngày:** | 08/12/2026 |
| **Họ tên sinh viên:** | THÁI THIÊN PHÚ |
| **MSSV:** | 23120327 |
| **Lớp / Khoá:** | Kiểm thử phần mềm - CQ2023/3 |
| **Giảng viên:** | Lâm Quan Vũ |
| **Chữ ký:** | Thái Thiên Phú |

## **2. Câu hỏi Khai báo**

1. **Công cụ AI đã dùng:** Gemini (Antigravity Agent).
2. **Giai đoạn có dùng AI:** `[x] brainstorm` `[x] outline` `[x] viết nháp` `[x] sửa chữa` `[x] code` `[x] phân tích dữ liệu`. (Không dùng AI sinh ảnh sơ đồ tự vẽ hay giả lập kết quả chạy).
3. **Prompt / nhiệm vụ chính cho AI:** Tách riêng từng prompt cho từng kỹ thuật kiểm thử (Domain/BVA, State Transitions, Security, Schema Validation) cho 3 API (`POST /api/login`, `POST /api/checkout`, `PUT /api/admin/orders/:id/status`) — xem đầy đủ tại `reports/ai_audit_report.md`.
4. **Phần cụ thể AI đóng góp:** AI sinh 108 test cases ban đầu (36/API), khung Postman Collection & CSV data-driven, cấu hình GitHub Actions CI/CD, và script xuất Excel. Sinh viên audit toàn bộ 108 test cases, sửa 21 test cases, tự bổ sung 16 test cases mở rộng, chạy thực tế Newman trên SUT cục bộ để lập báo cáo lỗi, và tự vẽ sơ đồ kiến trúc Agent Skill.
5. **Cách rà soát / chỉnh sửa / xác minh đầu ra AI:** Đối chiếu từng test case với `eshop-sut/README.md` (`FR-01`–`FR-19`, `SEC-01`–`SEC-07`), ISTQB FL Syllabus §4.2, RFC 5322/7519, và chạy thực thi trực tiếp bằng Newman `6.2.3` trên `http://localhost:3000`.
6. **Trích dẫn (IEEE):** Google DeepMind. (2026). *Gemini / Antigravity* [Large language model].
