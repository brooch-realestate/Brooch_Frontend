# Brooch Frontend — AI Agent Index

Real-estate marketplace frontend (buy / rent / list properties, agent messaging, notifications) for the Nigerian/West-African market. Brand: Royal Purple `#74006F`, Teal, Sun Gold, Blush Pink.

> Bug list and roadmap: see `docs/DEVELOPMENT_PLAN.md`. Read it before starting work.

## Stack
- Next.js 15.5 (App Router, Turbopack) · React 19 · TypeScript (strict) · Tailwind CSS v4 (tokens in `app/globals.css`)
- Auth: `next-auth@5.0.0-beta.30` (Auth.js v5) — Google + Credentials providers, JWT sessions
- UI: shadcn-style primitives in `components/ui/` (button, card, carousel, slider), Radix, embla-carousel, react-paginate
- Package manager: **pnpm** (lockfile v9). If pnpm is not installed: `npx pnpm@9 install --frozen-lockfile`. Do not use `npm install` (would create a competing lockfile).

## Commands
```bash
pnpm dev          # next dev --turbopack (http://localhost:3000)
pnpm build        # next build --turbopack — runs ESLint; lint ERRORS fail the build
pnpm lint         # eslint
npx tsc --noEmit  # type check (via ./node_modules/.bin/tsc)
```
No test framework is set up.

## Environment variables (no `.env.example` exists yet)
| Var | Used in | Notes |
|---|---|---|
| `AUTH_SECRET` | Auth.js | required in production |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | `auth.ts` | Google OAuth |
| `NEXT_PUBLIC_API_URL` | `auth.ts` (login, google) | backend base URL |
| `NEXT_PUBLIC_BACKEND_URL` | `lib/api-client.ts` | **same backend, different name** — falls back to `http://localhost:5000` |

## Backend
A separate Node/Express REST API (not in this repo, not on this machine). Endpoints the frontend currently calls:
- `POST /api/auth/login` → `{ success, token, user{id,email,firstName,lastName,userType}, needsUserType }`
- `POST /api/auth/google` → `{ success, token, user, isNewUser }`
- `POST /properties` (multipart: fields + `amenities` JSON + `images[]` + `videos[]`)
- `POST /messages`, `POST /notifications/mark-all-read`, `DELETE /notifications/:id`

Note the inconsistency: auth calls are prefixed `/api/...`, apiClient calls are not.

## Directory map
```
auth.ts                      Auth.js config (providers, jwt/session callbacks)
types/next-auth.d.ts         Session/User/JWT augmentation (id, accessToken, userType, needsUserType, isNewUser)
lib/api-client.ts            Singleton fetch wrapper; reads Bearer token from localStorage('token')
lib/auth-context.tsx         AuthProvider + useAuth(): mirrors session into context AND localStorage
hooks/useAuth.ts             A second, different useAuth() built directly on useSession (unused)
components/auth/AuthProvider.tsx  SessionProvider + custom AuthProvider (mounted in app/layout.tsx)
data/*.json                  Mock data: properties, property-details, agents, faqs, notifications, testimonials

app/
  page.tsx                   Landing (components/landing/*)
  login/, forgot-password/, verify-otp/      Auth screens (UI only)
  (auth-flow)/               Signup: user-type → account-creation → email-verification → verification-success
  (unregistered-user)/       Public: unregistered-user-buy, unregistered-user-rent, unregistered-user-sell,
                             contact-us, faqs, terms-&-conditions
  (registered-user)/         buy, rent, property-details, messages, list-property
  api/auth/[...nextauth]/    Auth.js route handler

components/
  landing/            Navbar, Hero, Featured-Properties, Footer, ...
  registered-user/    RegisteredNavbar (notifications, user menu), filters, PropertyGrid, PageHeading
  unregistered-user/  public listing/filter/pagination, FAQ, contact, terms
  property-details/   gallery, info, agent, amenities, reviews, map, SendMessageModal
  messages/           ConversationList, ChatView
  notifications/      NotificationDropdown, NotificationModal
  forms/              FormInput/Select/Textarea/Checkbox, FileUpload
  modals/             SuccessModal
```

## Current state (as of 2026-12-12)
- Mostly a **UI shell over mock JSON**. Pages that look "registered" use a hardcoded `mockUser` ("Aramide Lawal").
- Only `list-property`, `SendMessageModal` and `RegisteredNavbar` call the backend.
- Login/signup/OTP/forgot-password forms are **not wired** to Auth.js or the backend.
- No `middleware.ts` → "registered" routes are not protected.
- `pnpm build` currently **fails** (28 ESLint errors). `tsc` passes.

## Conventions
- Path alias `@/*` → repo root.
- Client components start with `'use client'`; most pages are client components.
- Use Tailwind brand tokens (`bg-primary-500`, `text-secondary-700`, `border-tertiary-300`, `accent-*`), not raw hex.
- Use `next/link` and `next/image` (not `<a>` / `<img>`).
- Call the backend through `apiClient` (`lib/api-client.ts`), not raw `fetch`.
- Auth hook: use `useAuth` from `@/lib/auth-context` (the `hooks/useAuth.ts` duplicate should be removed).
- Branches: feature work on a branch → PR into `main` (org: `brooch-realestate`).
