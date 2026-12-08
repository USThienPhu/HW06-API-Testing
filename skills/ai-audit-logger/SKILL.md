---
name: ai-audit-logger
description: >-
  Records each individual AI prompt, timestamp, raw output, human audit verdict
  (VALID / INVALID / INCOMPLETE), ISTQB/RFC reasoning, and human corrections
  into the FIT@HCMUS AI Audit Report format ([AI-02]) and prompt_log.md.
---

# AI Audit Logger Skill

Use this skill after every discrete AI generation step (never lump multiple tasks into one log entry).

## Required Fields per Interaction
1. **Tool & Model**: Exact AI tool and model name.
2. **Timestamp**: Exact `YYYY-MM-DD HH:MM` local time.
3. **Verbatim Prompt**: Exact prompt sent to the AI (no paraphrasing).
4. **AI Output Summary / Artifact**: Exact output or reference to generated test IDs.
5. **Human Verdict**: `VALID` | `INVALID` | `INCOMPLETE`.
6. **Reasoning (ISTQB / RFC / Spec)**: Reference ISTQB FL v4.0 sections (e.g., §4.2.1 Equivalence Partitioning, §4.2.2 BVA, §4.2.4 State Transition Testing), RFCs (e.g., RFC 5322, RFC 7519), or `eshop-sut/README.md` (`FR-xx`, `SEC-xx`).
7. **Human Correction**: Exact fix applied by the student.

## Rules
- Never combine multiple steps (e.g., Generate + Audit + Extend) into a single prompt entry.
- Keep separate rows for Domain Partitions, State Transitions, Security, Schema Validation, and Script Generation per API.
