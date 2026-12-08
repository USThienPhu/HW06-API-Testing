---
name: api-test-generator
description: >-
  AI-driven API test case generator and auditor for EShop SUT.
  Generates structured API test suites step-by-step covering Domain Partitions & BVA,
  State Transitions (FR-10), Security (SEC-01 to SEC-07), and JSON Schema Validation,
  then outputs Postman/Newman compatible assertions with mandatory X-Student-Id header.
---

# API Test Generator Skill (HW06 - EShop SUT)

This skill guides an AI agent through a disciplined, multi-step API testing pipeline instead of a single generic prompt.

## Inputs Required
1. Target endpoint from `eshop-sut/api_specification.md` (Method, Path, Headers, Request Body, Expected Status/Schema).
2. Corresponding Functional & Security Requirements from `eshop-sut/README.md` (`FR-xx`, `SEC-01`–`SEC-07`).
3. Student ID (e.g., `23120327`) for `X-Student-Id` header injection.

---

## Step-by-Step Generation Pipeline

### Step 1: Specification & Parameter Extraction
- Parse endpoint method, path params, query params, headers, auth requirement (`JWT` / `role=admin`), and JSON body fields.
- Identify all domain constraints (types, min/max lengths, numeric bounds, regex formats, enum values).

### Step 2: Domain Partitioning & Boundary Value Analysis (BVA)
- For each parameter, generate equivalence classes (Valid, Invalid Type, Empty/Null, Boundary Min-1, Min, Max, Max+1, Special Characters).
- Target: **12–15 test cases** per API.

### Step 3: State Transition Testing
- If the endpoint participates in a stateful workflow (e.g., Login lockout `FR-02` after 3 failures, Cart → Checkout `FR-08`, Order State Machine `FR-10`: `pending → confirmed → shipping → delivered` / `canceled`):
  - Generate valid transition sequences.
  - Generate invalid transitions (skipping states, backward transitions, mutating final states `delivered`/`canceled`).
- Target: **8–10 test cases** per API.

### Step 4: Security Testing (`SEC-01`–`SEC-07`)
- Generate negative security test cases:
  - Missing / malformed / expired JWT token (`SEC-02`).
  - Privilege escalation / Broken Access Control: normal user token calling admin endpoint (`SEC-03`).
  - SQL Injection payloads in string fields / path params (`SEC-05`).
  - Mass assignment / parameter tampering (e.g., injecting `role: "admin"` or `total_amount: 0`) (`SEC-06`, `FR-08`).
  - Sensitive data exposure checks (no plaintext passwords or stack traces in response) (`SEC-01`).
- Target: **8–10 test cases** per API.

### Step 5: Schema & Contract Validation
- Verify HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `423`).
- Verify `Content-Type: application/json`.
- Verify exact response JSON keys, data types, and absence of unexpected sensitive fields.
- Target: **5–7 test cases** per API.

### Step 6: Human Audit & Extension Gate
- Output all generated test cases (`>= 35` total per API) in structured Markdown + Excel-ready table.
- Require human reviewer to label each case: `VALID`, `INVALID`, or `INCOMPLETE` with ISTQB/RFC reasoning.
- Require `>= 5` human-extended edge cases that AI missed.

### Step 7: Postman / Newman Script Emission
- Emit Postman Collection v2.1 JSON with:
  - Collection-level Pre-request Script injecting `X-Student-Id: <StudentID>`.
  - `pm.test(...)` assertions for status code, schema, and business rules.
  - Environment variables (`baseUrl`, `userToken`, `adminToken`, `studentId`).
