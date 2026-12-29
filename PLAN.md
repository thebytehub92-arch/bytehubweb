# TheByteHub digital service center

## Audit and release gates

GitHub main at 3afb396 has a static homepage, service and product cards, map link and WhatsApp enquiries. The live homepage returned HTTP 200 with two old phone links. The branch uses +91 9704373473, thebytehub92@gmail.com and HMT Swarnapuri Colony, Miyapur, Hyderabad. Check the retained Maps pin and scan the original QR on a phone before launch.

The connected bytehub team is on Hobby. [Vercel pricing](https://vercel.com/pricing) limits Hobby to personal, non-commercial use. Confirm the domain's owning project and approve Pro or a commercial-friendly alternative before launch. Keep DNS, billing and production unchanged until approved. Review preview deployment settings before pushing.

## Phase 1 — local changes completed

- Responsive header, menu, hero crop and actions. Chrome tested at 320, 375, 430, 681, 768, 1024, 1280 and 1440 CSS pixels. Physical phone checks pending.
- Updated contact links, original QR, Sunday promotion and optional preferred date in Hyderabad time. WhatsApp opens a draft. A reply confirms the appointment. No online reservation or automatic notification.
- SmartCare v0.3 already provides local staff login, customer IDs (TBH), health reports (HC), service jobs (SV), history, completion and delivery, consent controls, WhatsApp drafts, PDF exports and catalogue export. Windows diagnostics require permission, local script execution, JSON import and technician review. CPU checks and before/after comparison remain pending.
- Staff workflow in the separate development copy — find the customer by verified number. For a new customer, paste the full draft under Import website request, verify the number and collect consent. In New service job, paste again to fill device and issue. Review before creating the SV record. Shorten long notes if prompted. Never use a reference number alone as proof of identity. No connection from the website to shop SQLite.

## Phase 2 — pending secure registration and booking

Choose a commercial host, managed authentication, private database and storage with a spending limit. Use customer ownership checks, staff roles with MFA, audit logs, backups and restore tests. Add authenticated appointments with conflict checks and cancellation. Map local IDs to private customer and device records through an outbound shop sync with duplicate protection. Test two unrelated accounts for isolation before real data.

## Phase 3 — pending repair workflow

Link booking, device intake and baseline diagnostics. Add CPU and Windows checks with explicit unavailable states, itemised quotes, versioned approval or rejection, repair status, final comparison and private PDF downloads. Add invoices, payments, delivery and warranty history. Extend staff views with appointments, reporting and reconciliation. Require opt-in for updates and verify report recipients.

## Phase 4 — pending private printing pilot

Start with PDF on mobile data. Use short-lived uploads to private quarantine, size and rate limits, malware scanning and isolated page validation. Support colour or B&W, paper size, ranges, copies and duplex. Calculate estimates server-side, issue a unique order ID and require staff approval before a shop agent prints. Delete after printing or expiry with a scheduled reconciliation check. Test rejection, retries, expiry, access isolation and 100 pages/day. Blocked on pricing, retention decision, printer and driver tests and private infrastructure.

## Phase 5 — pending storefront and education

Review the SmartCare public catalogue export against actual products and prices before linking it. Add inventory quantities, verified reviews and approved ByteHub Tech Academy video links. Test catalogue refresh, mobile accessibility and stock accuracy.

## Release

Use synthetic data for staging. Verify real devices, WhatsApp recipient, QR, Maps, private download expiry and rollback. Obtain explicit approval before deployment. Keep all databases, customer documents, credentials and private app code outside the public repository.
