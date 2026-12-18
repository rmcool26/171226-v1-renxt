# Renxt — Technical Architecture Index

Detailed rationale remains in [`docs/10-technical-architecture.md](./10-technical-architecture.md).

## Implemented stack
Next.js App Router, React 19, TypeScript, custom CSS with existing Renxt brand tokens and npm scripts for development, lint, typecheck, build and start.

## Route architecture
Route groups cover public pages, account-entry previews and role-based workspaces. Shared components handle public navigation, footer, preview forms and workspace shells.

## Boundaries
Frontend only. There is no configured database, application API, authentication provider, authorisation layer, KYC, payment, wallet, blockchain, file-storage or transaction-verification integration. Workspace routes are not security boundaries.

## Configuration and dependencies
`NEXT_PUBLIC_SITE_URL` must remain unset until the canonical domain is approved. The sitemap depends on this value. `.env.example` contains variable names only. The baseline tree has no committed package lock; deterministic dependency resolution remains a handoff item. Licensed Inter font files and licence notice are also required before bundling.
