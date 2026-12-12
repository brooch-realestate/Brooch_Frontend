# Brooch Frontend — Bug Audit & Development Plan

Audit date: 2026-12-12 · Commit `4acf393` (main)
Checks run: `tsc --noEmit` ✅ pass · `eslint` ❌ 28 errors / 22 warnings · `next build` ❌ fails on lint

---

## 1. Bugs

### P0 — Blocking / crashes / security
| # | Issue | Location | Fix |
|---|---|---|---|
| B1 | **Production build fails**: 28 ESLint errors (unescaped `'` ×14, `no-explicit-any` ×13, `<a>` instead of `<Link>` ×1) | `lib/api-client.ts`, `components/unregistered-user/*`, `components/messages/ConversationList.tsx:119`, others | Escape entities, type `any`s (`unknown` / generics), use `<Link>` |
| B2 | **`useState` used as an effect** to load the draft, so `localStorage` is read during SSR (`ReferenceError`) and `setState` runs during render | `app/(registered-user)/list-property/page.tsx:242` | Move into `useEffect(() => {...}, [])` |
| B3 | **Env var mismatch**: auth uses `NEXT_PUBLIC_API_URL`, apiClient uses `NEXT_PUBLIC_BACKEND_URL` | `auth.ts:20,74`, `lib/api-client.ts:7` | Use one server var (e.g. `BACKEND_URL`) and add `.env.example` |
| B4 | **Login does nothing**: the form has no `onSubmit`, `signIn()` is never called, and the Google button has no handler | `app/login/page.tsx:66,85` | Make it a client component, call `signIn('credentials')` / `signIn('google')`, handle `returnTo` |
| B5 | **Signup never calls the backend**: validation runs, then `window.location.href = '/email-verification'`. The `?type=` user type from `/user-type` is ignored | `app/(auth-flow)/account-creation/page.tsx:89` | POST `/api/auth/register` with `userType`, then go to OTP step |
| B6 | **No route protection**: there's no `middleware.ts`, so `/buy`, `/rent`, `/messages`, `/list-property` are public and show a fake logged-in user | — | Add Auth.js `middleware.ts` with a matcher for registered routes |
| B7 | **JWT stored in `localStorage`** (XSS-exfiltratable) and duplicated from the session | `lib/auth-context.tsx:52`, `lib/api-client.ts:21` | Read the token from `useSession()` / `getSession()`, or proxy through Next route handlers |

### P1 — Broken functionality
| # | Issue | Location |
|---|---|---|
| B8 | **Property card links 404**: they point to `/property-details/:id` and `/property/:id`, but only the static `/property-details` exists, and it always renders `propertyDetailsData[0]` | `RegisteredPropertyGrid.tsx:176`, `SimilarProperties.tsx:113`, `BuyPropertyListing.tsx:59`, `RentPropertyListing.tsx:59`, `property-details/page.tsx` → needs `app/(registered-user)/property-details/[id]/page.tsx` |
| B9 | **15 dead internal links**: `/about /contact /dashboard /favorites /list /my-properties /offices /profile /sell /services /signin /signup /terms /terms&condition` | `Navbar`, `RegisteredNavbar`, `Footer`, `Get-Started`, `login`, `user-type`, `account-creation` | Point them at real routes (`/contact-us`, `/terms-&-conditions`, `/list-property`, `/user-type`, `/login`) or build the pages |
| B10 | **Buy page shows rentals**: unlike the rent page, it doesn't filter to sale listings | `app/(registered-user)/buy/page.tsx:38` |
| B11 | Location, date-posted and negotiable filters are collected but never applied. The "newest" sort is a no-op | `buy/page.tsx`, `rent/page.tsx` |
| B12 | Contact form POSTs to `/api/contact`, which doesn't exist | `components/unregistered-user/ContactForm.tsx:48` |
| B13 | Chat send only does `console.log`, and conversations are hardcoded | `components/messages/ChatView.tsx:96`, `app/(registered-user)/messages/page.tsx` |
| B14 | OTP / email verification / forgot password: forms have no submit logic, "Resend" is `href="#"`, and "Verify" is a plain link to `/verification-success` | `app/verify-otp`, `app/(auth-flow)/email-verification`, `app/forgot-password` |
| B15 | Notifications load from mock JSON but mark-read/delete hit the real API, so they fail against mock IDs and the UI never updates | `components/registered-user/RegisteredNavbar.tsx:76,88` |
| B16 | Hero search, share, schedule viewing and submit review all only `console.log` | `components/landing/Hero.tsx:52`, `property-details/page.tsx:34-46` |
| B17 | Invalid CSS colour `--accent-500: #fcdf3` (5 hex digits), so every `*-accent-500` class renders nothing | `app/globals.css:30`, README |

### P2 — Quality / tech debt
- Two `useAuth` hooks: `hooks/useAuth.ts` (unused) and `lib/auth-context.tsx`. Delete one.
- Auth endpoints use the `/api/...` prefix but apiClient calls don't. Confirm the backend's routes.
- Draft save drops images/videos, and the `pendingPropertyListing` sessionStorage is never restored after login.
- `alert()` and a hand-made DOM toast (`SendMessageModal.tsx:70`) instead of a toast component. Failed message sends show the user nothing.
- Hardcoded `mockUser` in `buy`, `rent`, `messages`, `property-details`; `RegisteredNavbar` should read the session.
- Duplicate page trees for logged-in and logged-out users (`/buy` vs `/unregistered-user-buy`, etc.). Merge them into one route with auth-aware UI.
- `react-hooks/exhaustive-deps` warning in `PriceRangeSlider.tsx:93`; 13 `key={index}` usages; several `<img>` tags.
- Filenames with spaces (`Brooch logo.png`, `play button.svg`). Rename to kebab-case.
- No tests, no CI, no `.env.example`, and the README is still mostly the create-next-app template.

---

## 2. Development plan

### Phase 0 — Stabilise (½–1 day)
1. Fix lint errors so `pnpm build` passes (B1).
2. Fix the list-property draft effect (B2) and the accent colour (B17).
3. Unify the backend URL env var, add `.env.example` (B3), and document the backend API contract.
4. Add CI (GitHub Actions: install → lint → tsc → build) on PRs.

### Phase 1 — Real authentication (2–3 days)
1. Wire login to `signIn('credentials' | 'google')` with error display and `returnTo` redirect (B4).
2. Signup flow: user-type → register API → OTP verify → success (B5, B14). Handle `needsUserType` for Google users.
3. Forgot password and reset password flow.
4. `middleware.ts` route protection (B6). Get the token from the session instead of localStorage (B7). Handle refresh/expiry (the backend has `/api/auth/refresh`-style needs).
5. Replace every `mockUser` with session data and remove the duplicate `useAuth`.

### Phase 2 — Live property data (3–5 days)
1. Add a typed API layer (`lib/api/properties.ts`, etc.) with shared `types/` for Property, Agent, Message, Notification.
2. `/property-details/[id]` dynamic route that fetches by id (B8).
3. Buy/rent/list pages: server-side filtering, sorting and pagination using URL search params (B10, B11). Hero search should go to `/buy?…`.
4. Merge the unregistered and registered listing pages into single routes.
5. Fix every dead link (B9) and create the missing pages: profile, my-properties, favorites, dashboard, about, services.
6. Persist favourites through the API.

### Phase 3 — Engagement features (3–5 days)
1. Messaging: conversations list and thread from the API, sending messages, real-time updates (WebSocket/SSE or polling) (B13).
2. Notifications from the API with an unread count and working mark-read/delete (B15).
3. Reviews, inspection/viewing scheduling, share (Web Share API) (B16).
4. Contact form: a Next route handler or backend endpoint (B12).
5. List-property: upload progress (`apiClient.uploadWithProgress`), drafts kept on the server, edit and delete listings.

### Phase 4 — Hardening & launch
- Testing: Vitest + React Testing Library for components, Playwright for auth/listing/messaging flows.
- Toast system, error boundaries (`error.tsx`), `loading.tsx` skeletons, `not-found.tsx`.
- SEO metadata per page, `sitemap.ts`, OG images for listings.
- Accessibility pass (modals, focus trap, labels), image optimisation, Lighthouse.
- Role-based UI for user types (seeker / agent / developer).

---

## 3. Open questions
- Where is the Brooch backend repo, and is there an API spec (OpenAPI/Postman)? Are its routes prefixed with `/api`?
- Which user types exist exactly (`user-type` page has 3 icons: property seekers, realtors/agents, owners/developers)?
- Messaging transport: is real-time required?
- Map provider for `LocationMap` (currently a static image)?
