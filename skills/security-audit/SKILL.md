---
name: security-audit
description: Runs a read-only security, privacy and legal-risk audit of a website, app, SaaS, marketplace or other digital product, then produces prioritised findings and a fix plan. Covers secrets, authentication, tenant isolation, API and application security, tracking consent, AI data handling, payments, marketing, IP, accessibility and launch readiness. Use when the user asks whether their product is secure, private, compliant or ready to launch, or asks for a security, privacy or legal audit.
---

# Security, Privacy and Legal-Risk Audit

Give the product owner an accurate, evidence-based view of their exposure, followed by a controlled fix plan.

This is an engineering and planning aid, not legal advice. Qualified lawyers in the relevant jurisdictions must review legal conclusions and public legal documents.

## Rules

1. **Audit only at first.** Do not change code, database policies, production settings, live data or legal copy. The only files you may create are the reports below. Wait for approval before fixing anything.
2. **Only test what the user owns or is authorised to test.** Use synthetic accounts and data. No destructive or production tests without explicit permission.
3. **Never print secrets or personal data.** Report the variable name and file path, with the value redacted. If a live secret is exposed, tell the user immediately and recommend rotation; do not rotate it yourself.
4. **Do not guess.** Identify the real stack and features from the code. Mark unknowns `TBD`. Never invent company details, certifications, retention periods or vendor commitments.
5. **Separate facts from assumptions.** Keep confirmed technical findings apart from legal assumptions and open business questions.
6. **Use primary sources for legal research.** Prefer legislation, regulators and official provider terms. Record the URL and access date.
7. **Do not overclaim.** Never call the product "compliant", "fully secure" or "lawsuit-proof" based on this audit.

## Workflow

1. **Profile the product.** Fill in [references/project-profile.md](references/project-profile.md) from the code. Ask the user only for what the code cannot show.
2. **Map it.** List the features that actually exist, the architecture, the vendors, and how data moves from collection to storage, logs, backups, export and deletion.
3. **Audit the highest risks first,** using [references/audit-domains.md](references/audit-domains.md): secrets, authorisation, tenant isolation, data exposure, consent and tracking, AI and vendor data handling, outreach abuse, and payment or spending abuse. Then cover the remaining domains that apply.
4. **Assess legal documents, jurisdictions, tests and launch readiness** using [references/legal-testing-launch.md](references/legal-testing-launch.md).
5. **Write the reports,** present the summary, then stop and ask for approval.

If the user asks for a narrower check, such as only secrets or only payments, run just that part and say what was not covered.

## Control status

Mark each control as one of: `Present and verified`, `Present but unverified`, `Partially implemented`, `Missing`, `Not applicable` (with a reason), or `Needs business/legal confirmation`.

## Priorities

| Priority | Meaning |
| --- | --- |
| **P0 Critical, stop-ship** | Credible cross-user data exposure, exposed privileged credentials, a severe exploitable vulnerability, unauthorised financial action, or processing that must not continue without urgent review |
| **P1 High, fix before launch** | Significant privacy, security, consumer, IP, consent or abuse risk without adequate controls |
| **P2 Medium, planned fix** | Meaningful risk with an interim safeguard and a dated plan |
| **P3 Improvement** | Lower-risk hardening, resilience, documentation or usability work |

For every risk, record what could happen, who is affected, likelihood and impact with reasoning, jurisdiction, evidence, existing controls, recommended fix, owner, target date, test method and remaining risk. Explain uncertainty instead of guessing severity.

## Reports

Create these in `docs/compliance/` or the project's equivalent. For a small project, combine them into fewer files. Warn the user before the reports are committed to a public repository, because they describe weaknesses.

- `project-profile.md`: completed profile and unknowns
- `architecture-and-data-flows.md`: architecture, features, data flows and vendors
- `data-inventory.md`: data categories, purposes, sources, recipients, retention and deletion
- `audit-findings.md`: evidence-based findings and affected components
- `risk-register.md`: severity, likelihood, owner, mitigation and status
- `policy-requirements.md`: policy needs and questions for legal review, not final legal copy
- `security-test-plan.md`: test cases and expected outcomes
- `remediation-roadmap.md`: staged fixes, dependencies and acceptance criteria
- `legal-review-questions.md`: jurisdiction-specific questions for qualified lawyers

## Final summary

Present, in this order:

1. Critical and high risks, with affected files
2. Confirmed vulnerabilities, separate from unverified concerns
3. Architecture, data-flow and vendor summary
4. Recommended fixes in order, with test cases
5. Questions for lawyers, and decisions needed from the product owner
6. What was not tested

Then ask which fixes to implement.
