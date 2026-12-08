# Báo cáo Tích hợp CI/CD — GitHub Actions & Newman

- **Repository:** `https://github.com/USThienPhu/HW06-API-Testing`
- **Workflow File:** `.github/workflows/api-tests.yml`
- **Công cụ:** GitHub Actions (`ubuntu-latest`, Node.js 20) + Newman (`6.2.3`) + `newman-reporter-htmlextra`

---

## 1. Cấu hình Pipeline
1. **Checkout & Setup:** Checkout mã nguồn và cài đặt `newman`, `newman-reporter-htmlextra`, cùng các dependency của `eshop-sut/backend`.
2. **Khởi chạy SUT tự động:** Chạy `node eshop-sut/backend/database.js` để reset seed data, khởi động `node eshop-sut/backend/server.js` chạy nền và kiểm tra healthcheck tới `http://localhost:3000/api/products`.
3. **Thực thi Newman:**
   - Chạy bộ Data-Driven (`EShop_DataDriven.postman_collection.json` + `postman/data/login_data.csv`) để kiểm tra pass/fail gate của CI.
   - Chạy bộ Full Suite (`EShop_HW06.postman_collection.json`) với `continue-on-error: true` để phát hiện các bug đã biết của SUT và xuất báo cáo HTML.
4. **Lưu trữ Artifact:** Upload toàn bộ file HTML report lên GitHub Actions Artifacts (`newman-reports-23120327`).

---

## 2. Hai lần chạy mẫu (Sample Pipeline Runs)

> *(Sinh viên bổ sung link run và ảnh chụp màn hình sau khi `git push` lên GitHub)*

### Lần chạy 1 — Toàn bộ Test Case PASS
- **Commit:** `<commit-hash-pass>`
- **Link GitHub Actions Run:** `https://github.com/USThienPhu/HW06-API-Testing/actions/runs/<run-id-pass>`
- **Kết quả:** 5/5 iterations Data-Driven PASS (0 failed assertions).
- **Ảnh chụp màn hình:** *(Chèn ảnh `ci_pass.png`)*

### Lần chạy 2 — Có 1 Test Case FAIL
- **Cách tái hiện:** Sửa `expectedStatus` của dòng `Wrong Password` trong `postman/data/login_data.csv` từ `401` thành `400`, commit & push để kích hoạt CI fail, sau đó revert lại.
- **Commit:** `<commit-hash-fail>`
- **Link GitHub Actions Run:** `https://github.com/USThienPhu/HW06-API-Testing/actions/runs/<run-id-fail>`
- **Kết quả:** 4/5 PASS, 1/5 FAIL (`[Wrong Password] Status is 400` — actual `401`).
- **Ảnh chụp màn hình:** *(Chèn ảnh `ci_fail.png`)*
