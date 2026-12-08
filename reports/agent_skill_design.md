# Thiết kế Agent Skill — AI-Driven API Test Generator (Mục 7, Bloom-AI G9.5)

- **Skill Implementation:** `skills/api-test-generator/SKILL.md` & `skills/ai-audit-logger/SKILL.md`
- **Sơ đồ kiến trúc (Self-drawn PNG):** *(Sinh viên tự vẽ và chèn file `reports/agent_skill_architecture.png` vào đây — không dùng AI vẽ trực tiếp)*

---

## 1. Kiến trúc tổng thể (Pipeline 7 bước)
1. **Input Parser:** Đọc đặc tả API (`eshop-sut/api_specification.md`) và yêu cầu nghiệp vụ/bảo mật (`eshop-sut/README.md`).
2. **Domain & BVA Generator:** Sinh ca kiểm thử phân vùng tương đương và giá trị biên cho từng tham số.
3. **State Transition Generator:** Trích xuất máy trạng thái (`FR-02` lockout, `FR-10` order lifecycle) và sinh cả chuyển đổi hợp lệ lẫn cạnh cấm.
4. **Security & Schema Generator:** Sinh ca kiểm thử `SEC-01`–`SEC-07` (JWT, RBAC, SQLi, Mass Assignment, Data Exposure) và JSON Schema.
5. **Human Audit Gate:** Gắn nhãn `VALID` / `INVALID` / `INCOMPLETE`, sửa oracle, và bổ sung các ca kiểm thử AI bỏ sót.
6. **Postman/Newman Emitter:** Xuất Collection v2.1 kèm Pre-request Script (`X-Student-Id: 23120327`) và `pm.test()` assertions.
7. **Audit Logger:** Tự động ghi nhận từng prompt, output, verdict và lý do ISTQB vào `ai_audit_report.md`.

---

## 2. Pseudocode

```python
def generate_api_test_suite(api_spec_path: str, srs_path: str, endpoint: str, student_id: str):
    # Step 1: Parse specification & security requirements
    spec = parse_markdown_endpoint(api_spec_path, endpoint)
    reqs = extract_requirements(srs_path, endpoint)  # FR-xx, SEC-01..SEC-07

    test_cases = []

    # Step 2: Domain Partitioning & Boundary Value Analysis (Prompt #1)
    domain_cases = llm_prompt(
        "Generate Equivalence Partitioning & BVA test cases",
        context={"spec": spec.params, "rules": reqs.validation}
    )
    log_ai_interaction("Domain & BVA", domain_cases)
    test_cases.extend(domain_cases)

    # Step 3: State Transition Testing (Prompt #2)
    if reqs.has_state_machine:
        state_cases = llm_prompt(
            "Generate valid & invalid state transitions including final states",
            context={"states": reqs.state_machine}
        )
        log_ai_interaction("State Transitions", state_cases)
        test_cases.extend(state_cases)

    # Step 4: Security & Schema Validation (Prompt #3)
    sec_schema_cases = llm_prompt(
        "Generate Security (SEC-01..07) and JSON Schema validation cases",
        context={"security": reqs.security, "response_schema": spec.response}
    )
    log_ai_interaction("Security & Schema", sec_schema_cases)
    test_cases.extend(sec_schema_cases)

    # Step 5: Mandatory Human Audit & Extension Gate
    audited_cases = human_audit_and_fix(test_cases)  # Label VALID / INVALID / INCOMPLETE
    extended_cases = human_extend_edge_cases(audited_cases, min_count=5)
    final_suite = audited_cases + extended_cases

    # Step 6: Emit Postman Collection v2.1 + Pre-request Header Injection
    collection = build_postman_collection(
        suite=final_suite,
        pre_request_script=f"pm.request.headers.upsert({{ key: 'X-Student-Id', value: '{student_id}' }});"
    )
    return collection
```

---

## 3. Mã Mermaid (Dùng để vẽ & chỉnh sửa sơ đồ kiến trúc)

```mermaid
flowchart TD
    A["Input: api_specification.md + README.md (FR/SEC)"] --> B["Step 1: Endpoint & Constraint Parser"]
    B --> C["Step 2: Domain Partitions & BVA Prompt"]
    B --> D["Step 3: State Transition Prompt (FR-02 / FR-10)"]
    B --> E["Step 4: Security & Schema Prompt (SEC-01..SEC-07)"]
    C & D & E --> F["Step 5: Human Audit Gate (VALID / INVALID / INCOMPLETE)"]
    F --> G["Step 6: Human Extension (>= 5 Missed Edge Cases)"]
    G --> H["Step 7: Postman Collection v2.1 + Pre-request (X-Student-Id)"]
    H --> I["Newman Execution + HTML Report + Bug Reports"]
    C & D & E --> J["AI Audit Logger -> ai_audit_report.md"]
```
