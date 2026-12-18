# Renxt — User Journeys

Detailed route maps and diagrams remain in `docs/05-sitemap-and-ux-architecture.md` and `docs/07-ux-wireframes-and-states.md`.

1. **Visitor/investor:** Home → Properties → property detail → review property information/documents/terms → investment-review preview. The current route cannot place an investment.
2. **Owner/agent:** List Your Property → account-entry preview → account type → owner/agent workspace → seven-step property wizard → local review summary. Submission, uploads and status persistence are disconnected.
3. **Admin/reviewer:** Admin workspace → review queue → property/SPV/token record → review interface. Decisions, role changes and distributions cannot be saved.
4. **Public transaction lookup:** Verify Transaction → enter ID → local validation → explicit disconnected-service response. No authoritative source is queried.

Keep submission, review, approval, publication, investment and transaction verification distinct. A listing approval is not legal diligence or investment approval; a Transaction ID is not proof of title, identity, settlement or performance.
