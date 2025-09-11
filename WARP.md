# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## High-level code architecture

Next.js App Router project with a small API layer backed by MongoDB (via Mongoose) and Stripe payments.

- App shell: `src/app/layout.tsx` provides global styles and the `<Toaster/>` for notifications; `src/app/page.tsx` renders the Profile page by default.
- API layer: request handlers in `src/app/api/*/route.ts` (per App Router conventions).
  - Auth: `api/login` issues a JWT; helper `src/lib/authenticateUser.ts` validates Bearer tokens on protected routes.
  - Data: `api/degrees` and `api/courses` query the `Degree` collection with optional filters and detail-by-id.
  - Payments: `api/create-payment-intent` creates Stripe payment intents; client-side checkout lives in `src/app/components/CheckOutPage.tsx` using `@stripe/react-stripe-js`.
- Data access: `src/dbConfig/dbConfig.ts` maintains a cached Mongoose connection; `src/models/*.js` define `User` and `Degree` models.
- Client utilities: `src/lib/axiosintance.ts` sets `baseURL: /api` and injects `Authorization: Bearer <token>` from `localStorage` for browser-side requests. TypeScript path alias `@/*` maps to `src/*` (see `tsconfig.json`).
- UI: component pages under `src/app/**/page.tsx` and smaller components under `src/app/components/*` and `src/components/ui/*` (shadcn/ui + Radix primitives).

Notable quirks worth knowing:
- Token payload mismatch: `api/login` signs `{ userId }` while `authenticateUser.ts` expects a token with `{ email }`. Protected endpoints using `authenticateUser` will reject tokens from `login` unless aligned.
- Stripe settings: `apiVersion` and `return_url` in checkout are hard-coded; verify they match your Stripe account and deployment URL. `http://www.localhost` should typically be `http://localhost`.
- API endpoint paths: Since `axiosInstance` has `baseURL: "/api"`, endpoint calls should use paths like `/login` and `/create-account`, NOT `/api/login` (which would result in `/api/api/login`).

## Environment

Create a local env file and provide the following variables (values managed securely in your environment):

- `MONGO_URI` (used by `src/dbConfig/dbConfig.ts`)
- `JWT_SECRET` (used by `api/login` and `src/lib/authenticateUser.ts`)
- `STRIPE_SECRET_KEY` (used by `api/create-payment-intent`)

On Next.js, prefer `.env.local` for local development (not committed).

## Commands you’ll commonly use

- Install dependencies
```bash path=null start=null
npm install
```

- Run the dev server (http://localhost:3000)
```bash path=null start=null
npm run dev
```

- Build for production
```bash path=null start=null
npm run build
```

- Start the production server (after build)
```bash path=null start=null
npm start
```

- Lint
```bash path=null start=null
npm run lint
```

Testing
- No test runner is configured in package.json. If/when tests are added, include how to run a single test here (e.g., Vitest or Jest filter flags).

## Working with the API locally

Bearer auth (browser) is attached via `axiosInstance`; for direct calls from terminal, include the header yourself.

- Example: degrees list
```bash path=null start=null
curl -s http://localhost:3000/api/degrees
```

- Example: courses with filters
```bash path=null start=null
curl -G -s http://localhost:3000/api/courses \
  --data-urlencode "q=engineering" \
  --data-urlencode "university=ABC University" \
  --data-urlencode "checkeddegreetypes=BSc,BE"
```

- Example: login (returns accessToken)
```bash path=null start=null
curl -s -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"********"}'
```

- Example: Stripe payment intent (amount in smallest currency unit)
```bash path=null start=null
curl -s -X POST http://localhost:3000/api/create-payment-intent \
  -H "Content-Type: application/json" \
  -d '{"amount": 5000}'
```

## What to read first

- `src/dbConfig/dbConfig.ts` for connection lifecycle and env usage
- `src/lib/authenticateUser.ts` and `src/app/api/login/route.ts` to align token format/claims
- `src/app/api/courses/route.ts` and `src/app/api/degrees/route.ts` for query filtering shape
- `src/app/components/CheckOutPage.tsx` with `src/app/api/create-payment-intent/route.ts` for end-to-end Stripe flow

