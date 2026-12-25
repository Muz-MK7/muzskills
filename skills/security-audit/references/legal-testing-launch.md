# Legal documents, research, testing and launch readiness

## Legal documents and governance

Determine which documents are needed for the actual product and
jurisdictions. Potential documents include:

-   Privacy Notice / Privacy Policy.
-   Terms of Service / User Agreement.
-   Cookie Notice and consent settings.
-   Subscription, cancellation, and refund terms.
-   Acceptable Use Policy.
-   AI and generated-content disclosures.
-   Community/user-content rules.
-   IP complaint and takedown process.
-   Data Processing Agreement, where relevant.
-   Vendor/subprocessor agreements.
-   International transfer documentation, where relevant.
-   Data retention and deletion schedule.
-   Security incident response plan.
-   Marketing preferences and consent records.
-   Employee/contractor confidentiality and IP agreements.
-   Customer, partner, reseller, or marketplace agreements.
-   Service-level commitments, if offered.

For each document, record its purpose, audience, actual product behavior
it must describe, jurisdictions, unresolved decisions, legal reviewer,
approval status, and publication/versioning process.

Also identify who contracts with users, who owns the code/brand/content,
who controls production access, who handles privacy requests and
incidents, and who approves material policy changes. Consider founder,
employee, contractor, vendor, and insurance arrangements where relevant.

## Jurisdiction-specific legal research

Create a separate assessment for each relevant country or region.
Identify potentially applicable laws and regulators based on actual
features and users. Explain why each may apply or why applicability is
uncertain. Record official source URL, provision, access date, summary,
product impact, and questions for local counsel.

Prioritize official legislation, government sources, data protection and
consumer regulators, advertising regulators, IP offices, and official
provider/platform terms. Do not rely solely on blogs or social posts. Do
not assume one jurisdiction's rules apply globally.

## Testing and evidence

For every control, record test environment, synthetic accounts, steps,
expected behavior, actual result, redacted evidence, pass/fail, and
limitations.

Minimum test themes:

- Cross-user and cross-tenant access.
- Role and permission boundaries.
- Unauthorized API requests.
- Secret exposure in browser/build artifacts.
- Consent before and after choice/withdrawal.
- Account deletion and data lifecycle.
- Rate limits and cost controls.
- Payment webhook authenticity and idempotency.
- Integration authorization and disconnect.
- AI data leakage and unsafe/fabricated claims.
- File upload/download access.
- Accessibility of critical journeys.
- Backup restoration and incident escalation.

Never use real customer data in tests unless explicitly authorized and
appropriately protected.

## Launch readiness checklist

Do not mark launch-ready merely because policies exist. Provide evidence
or mark unresolved:

-   [ ] Product, features, users, and business model documented.
-   [ ] Legal entity and contracting party confirmed.
-   [ ] Launch jurisdictions assessed.
-   [ ] Data and vendor inventories completed.
-   [ ] Privacy roles, purposes, and processing assessed.
-   [ ] Retention and deletion tested.
-   [ ] Consent/tracking tested where required.
-   [ ] Authentication and authorization reviewed.
-   [ ] Tenant isolation tested where applicable.
-   [ ] Privileged secrets protected.
-   [ ] Rate limits and spend controls implemented where needed.
-   [ ] AI and provider terms reviewed.
-   [ ] IP ownership, licensing, and complaints reviewed.
-   [ ] Marketing and lead-generation practices reviewed.
-   [ ] Payments, cancellation, and refunds reviewed where applicable.
-   [ ] Accessibility of critical journeys assessed.
-   [ ] Incident response and recovery documented.
-   [ ] Required legal documents reviewed by qualified counsel.
-   [ ] Open risks have owners, mitigations, and explicit acceptance
    decisions.

Mark an item `Not applicable` only with a reason.
