# Private beta and waitlist (yillee.com)

**Status (2026-12-03):** yillee.com presents Yillee as a private beta with a waitlist. The site collects and stores nothing; sign-up and access requests happen in the app at app.yillee.com.

## What the site shows

- Navbar, hero, footer and the `#early-access` section: **Join the waitlist**.
- The section's primary button opens `meta.waitlistSignUpUrl` (`https://app.yillee.com`) in a new tab and tells visitors to choose "Sign up".
- "How the waitlist works": create your account → request access during setup → get approved.
- Note for invited team members and clients (use the invitation link; join right away) and `help@rainbyte.studio` for questions.
- Hero kicker "Private Beta", beta notices and FAQ ("Is Yillee available now?", "How do I join the waitlist?") match the flow.

Copy lives in `src/i18n/content.ts` (English only); the section is `src/components/EarlyAccessSection.tsx`.

## Dependencies on the app

The wording assumes the app's sign-up mode is `waitlist` (see `Rainbyte-Studio/yillee` → `docs/PRIVATE_BETA.md`). If the operator switches to `invite` or `open`, update this copy.

## History

| Date | Change | Evidence |
|---|---|---|
| 2026-12-03 | PR #1 (`abd140f`): replaced the email (mailto) early-access request with the waitlist flow | `tsc --noEmit`, `vite build`; visual check at 1280 px and 375 px. No CI in this repo. Merged; deploy pending (owner) |

## Notes

- No lockfile; `npm install` currently needs `--legacy-peer-deps` (existing esbuild/vite peer conflict).
- Suggested: add a CI workflow (typecheck + build).
