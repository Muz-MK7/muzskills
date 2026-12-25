# Audit domains

## Privacy and data minimization

Inventory data collected, generated, inferred, or observed through
registration, forms, uploads, payments, support, analytics, AI prompts,
and integrations. For each category record purpose, necessity, source,
access, recipients, storage/processing location if known, retention, and
deletion behavior.

Pay particular attention to identity documents, precise location,
financial information, health or other sensitive data, biometric data,
children's information, contact lists, credentials, and confidential
business information. Do not collect high-risk data without a documented
need, legal review, and safeguards.

## Privacy rights and account lifecycle

Map account creation, access, correction, export, deletion, closure, and
support escalation. Test what happens in databases, object storage,
indexes, caches, logs, queued jobs, vendors, and backups. Document
retention exceptions and backup expiry. Do not promise instant deletion
if the system cannot deliver it.

## Cookies and tracking

Inventory cookies, browser storage, analytics, advertising tags, pixels,
session replay, embeds, external fonts, scripts, and SDKs. Determine
which are necessary and which require consent under applicable law.
Where required, block optional technologies until valid consent, avoid
preselected choices, record choices, provide withdrawal, and test actual
network behavior. A banner alone is not proof of compliance.

## Authentication and authorization

Review registration, login, MFA, password reset, recovery, session
expiry, roles, permissions, admin/support access, API authorization, and
organization membership. Test whether changing identifiers or request
parameters exposes another user's resources. Enforce authorization
server-side for every sensitive operation.

## Multi-tenant isolation

If the product has organizations, teams, workspaces, stores, or tenants,
map ownership of every record and file. Inspect database row-level
security, grants, views, functions, service-role access, storage
policies, signed URLs, exports, search, reports, webhooks,
notifications, and background jobs. Test at least two synthetic tenants.
Tenant A must not access Tenant B's data or actions unless explicitly
authorized by a documented sharing feature.

## API security and secrets

Search for privileged keys in frontend bundles, source maps, repository
history, build logs, and configuration. Distinguish public identifiers
from privileged secrets using provider documentation. Verify server-side
secret storage, least privilege, environment separation, rotation, and
revocation. Never print secret values. If exposure is confirmed,
recommend rotation and incident assessment; do not rotate production
keys without approval.

## Application security

Review relevant risks: injection, XSS, CSRF, SSRF, broken object-level
authorization, unsafe file uploads/downloads, path traversal, insecure
deserialization, open redirects, weak sessions, vulnerable dependencies,
insecure headers/TLS, and information leakage. Use safe, authorized
tests and report reproducible evidence. Automated scanners do not prove
security.

## Rate limits and spending controls

Identify costly or abusable actions: login, verification, password
reset, email/SMS, AI calls, file processing, scraping/search, media
generation, exports, payments, and public forms. Consider per-user,
per-tenant, per-IP, and per-destination limits, quotas, spend
alerts/caps, abuse detection, cooldowns, idempotency, timeouts, and safe
retries. Do not rely on IP limits alone.

## AI and automated features

Map AI use cases, prompts, uploads, outputs, provider retention/training
settings, processing locations, subprocessors, and deletion behavior.
Minimize data sent to providers. Prevent fabricated legal rules,
citations, certifications, policies, competitor facts, testimonials, or
guarantees. Label uncertainty and require human review for high-impact
uses. Do not rely on disclaimers instead of safe design.

## Intellectual property and user content

Review user uploads, generated outputs, logos, names, fonts, icons,
templates, stock assets, third-party databases, scraped content,
open-source licenses, and contractor/employee IP assignments. Verify
commercial-use rights and provider restrictions. Do not promise
generated material is unique, trademark-cleared, or infringement-free
without a suitable clearance process. Create a documented IP complaint
and review process.

## Email, SMS, notifications, and marketing

Separate transactional messages from direct marketing. Record recipient
type/location, source of contact data, applicable permission or legal
basis, collection notice, consent evidence where relevant, opt-out,
suppression, and vendor. Do not enable bulk outreach, automated DMs, or
marketing campaigns before reviewing applicable rules. Add rate limits
and abuse reporting.

## Third-party vendors and integrations

Inventory hosting, databases, storage, AI, analytics, ads, payments,
email/SMS, social platforms, maps, support, CRM, authentication, and
monitoring vendors. For each, record data shared, purpose,
terms/contract, processing locations, subprocessors, retention/deletion,
security commitments, transfer considerations, permissions, and exit
plan. Do not treat marketing pages as proof of contractual commitments.

## Payments, subscriptions, and consumer protection

If applicable, review price display, billing frequency, renewals,
trials, usage credits, cancellation, refunds, failed service, duplicate
charges, webhooks, receipts, taxes, chargebacks, and complaints. Explain
material terms before purchase. Avoid hidden fees, misleading urgency,
preselected paid options, or obstructive cancellation. Do not assume
every customer is a business merely because the product is marketed as
B2B.

## Advertising, reviews, and claims

Inspect website, onboarding, ads, generated content, and sales claims.
Flag unsupported claims about earnings, results, savings, performance,
AI accuracy, security, privacy, certifications, or compliance. Remove
fake reviews and fabricated testimonials. Require evidence and approval
for material claims.

## Accessibility

Audit semantic structure, keyboard use, focus, screen-reader labels,
forms and errors, contrast, zoom/reflow, captions, accessible
authentication, and clear labels. Use a recognized standard such as WCAG
as an engineering benchmark, but confirm legal obligations for each
jurisdiction and service type. Automated tests alone are insufficient.

## Children and vulnerable users

Determine whether children or vulnerable people are intended or likely
users. If so, pause and escalate for jurisdiction-specific assessment of
age assurance, design, consent, transparency, profiling, and safeguards.
Do not introduce biometric age estimation or collect parental identity
information without necessity, proportionality, security, and legal
review.

## Incident response and resilience

Verify incident response, privacy-breach escalation, named contacts,
vendor contacts, credential revocation, backups, tested restoration,
monitoring, continuity, evidence preservation, and notification decision
processes. Do not invent breach-notification deadlines; determine them
from applicable law and facts.
