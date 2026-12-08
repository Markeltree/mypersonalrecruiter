# mypersonalrecruiter

Client portal frontend for My Personal Recruiter: the job seeker's portal and a staff console.

Built with Next.js 16 (App Router), TypeScript and Mantine UI 9. All data is demo data in `src/lib/mock.ts`; there is no backend yet.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Sign in goes straight to the dashboard; the account menu has a link to the staff console.

## Structure

- `src/app/(auth)` — login and signup (account, email verification, plan, payment)
- `src/app/(portal)` — client portal: dashboard, onboarding, job approvals, applications, companies & outreach, documents, coaching, interviews, offers, messages, reports, billing, settings, help
- `src/app/staff` — staff console: overview, clients, job sourcing
- `src/components` — app shell, shared UI
- `src/lib/mock.ts` — demo data
- `src/theme` — Mantine theme

## Notes

- Mantine v9: `Grid` uses `gap`, not `gutter`.
- Cache Components is on: a component that reads the current time while rendering (for example Mantine `Calendar`) must be wrapped in `src/components/ClientOnly.tsx`, or the build fails.
