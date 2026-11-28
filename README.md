# Hearth & Herb

A recipe book web app with user accounts and comments, built with **Next.js 16**, **Supabase** and **Cloudflare R2**.

**Live demo:** https://hearth-and-herb.vercel.app

[![CI](https://github.com/batuhanbayburtdev/hearth-and-herb/actions/workflows/ci.yml/badge.svg)](https://github.com/batuhanbayburtdev/hearth-and-herb/actions/workflows/ci.yml)

![Home page](docs/screenshots/home.png)

> Want to try comments? Create an account in under a minute; sign-up is instant and needs no email confirmation.

---

## Features

- **Browse recipes** by category and with live search (name, ingredient or category; case- and accent-insensitive)
- **Recipe pages** with prep/cook times, an interactive ingredient checklist and step-by-step method
- **Photo gallery** listed live from cloud storage
- **Accounts:** sign up, log in, log out, persistent sessions and an account page
- **Comments** on every recipe, showing author and date; users can delete only their own
- **Responsive** layout from phone to desktop

| Comments | Login with CAPTCHA | Mobile |
|---|---|---|
| ![Comments](docs/screenshots/comments.png) | ![Login](docs/screenshots/login.png) | ![Mobile](docs/screenshots/mobile.png) |

## Tech stack

| Area | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Server Components, Server Actions), React 19, TypeScript |
| Styling | Tailwind CSS v4, `next/font` |
| Database | Supabase Postgres with Row Level Security |
| Authentication | Supabase Auth (email + password), cookie sessions via `@supabase/ssr` |
| File storage | Cloudflare R2 (S3-compatible), accessed with `@aws-sdk/client-s3` |
| Bot protection | Cloudflare Turnstile |
| Testing | Vitest (unit), Selenium + pytest (UI/E2E), custom security checks |
| CI/CD | GitHub Actions, Vercel |

## Architecture

```mermaid
flowchart LR
    B[Browser] <-->|HTML, Server Actions| N[Next.js on Vercel<br/>Server Components<br/>proxy.ts refreshes session]
    N <-->|recipes, profiles, comments| DB[(Supabase Postgres<br/>Row Level Security)]
    N <-->|sign-up, login, sessions| A[Supabase Auth]
    N -->|list images| R2[(Cloudflare R2)]
    B -->|photos via next/image| R2
    B -.->|CAPTCHA token| T[Cloudflare Turnstile]
    A -.->|verifies token| T
```

All data access happens on the server. The browser never receives storage credentials; it only sees the public Supabase publishable key and the Turnstile site key, both designed to be public.

## Security

Security is enforced **in the database and auth service**, not only in the UI, so it also holds for requests sent directly to the API.

| Rule | How |
|---|---|
| Only logged-in users can comment | Insert grant and RLS policy only for the `authenticated` role |
| Nobody can post as someone else | Users may only insert `recipe_id` and `body` (column-level grant); `user_id` defaults to `auth.uid()` and the policy requires `auth.uid() = user_id` |
| Users delete only their own comments | RLS delete policy |
| Comment spam | Database trigger: max 5 comments per user per minute |
| Valid input | Check constraints (comment 1–500 characters) plus server-side validation |
| Bots on sign-up and login | Cloudflare Turnstile, verified by Supabase Auth |
| Weak passwords | Min. 8 characters with upper- and lowercase letters, a digit and a symbol, enforced by both the app and Supabase |
| XSS, clickjacking, downgrade | React output escaping, Content Security Policy, `X-Frame-Options: DENY`, HSTS |
| Open redirects | Post-login redirect only accepts internal paths |
| Secrets | R2 keys are server-only; production uses a separate read-only token; tables are not exposed to the API until explicitly granted |

## Testing

| Suite | What it covers | Run |
|---|---|---|
| **Unit** (Vitest, 26 tests) | Search logic: positive, negative, empty input, input variations, boundary values | `npm test` |
| **UI/E2E** (Selenium + pytest, 30 tests) | Search, filters, navigation and 404 in a real browser (Microsoft Edge) | `py -m pytest tests/e2e -v` |
| **Security** | Talks to Supabase directly and attempts anonymous posting, impersonation, deleting others' comments and invalid input | see below |
| **CI** (GitHub Actions) | Type check, lint and unit tests on every push | automatic |

Regression testing caught a real bug during development: Turkish recipe names (`Çorbası`) could not be found when typed without diacritics (`corbasi`), because the dotless `ı` is not removed by Unicode normalization. It was fixed in `normalize()` and is now covered by a unit test.

## Data model

```
profiles   id (= auth user id), display_name, created_at
recipes    id, title, description, image (R2 key), category, difficulty,
           prep_time, cook_time, servings, ingredients[], steps[]
comments   id, recipe_id → recipes, user_id → profiles, body, created_at
```

The database can be rebuilt by running the files in [`supabase/`](supabase) in order.

## Running locally

**Prerequisites:** Node.js 20.9+, a Supabase project, a Cloudflare R2 bucket and a Turnstile widget.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your values.
3. In the Supabase SQL Editor, run `supabase/00_auth_comments.sql`, `01_recipes.sql` and `02_rate_limit.sql` in order. Upload the recipe photos to `images/1.jpg … 9.jpg` in your R2 bucket (`r2-upload/download-images.mjs` downloads them).
4. Start the dev server:
   ```bash
   npm run dev
   ```

**E2E tests** need the dev server running, Microsoft Edge and Python:

```bash
py -m pip install selenium pytest
py -m pytest tests/e2e -v
```

**Security check:** the script logs in as a test user. With CAPTCHA enabled in Supabase, a direct API login is rejected (which proves the CAPTCHA works), so disable CAPTCHA protection temporarily to run it:

```powershell
$env:TEST_EMAIL="you@example.com"; $env:TEST_PASSWORD="..."
node --env-file=.env.local tests/security/rls-check.mjs
```

## Project structure

```
app/
  lib/            supabase client, r2, recipes, comments, auth helpers, search
  auth/           sign-up / login / logout server actions
  comments/       add / delete comment server actions
  components/     UI components (cards, forms, navbar, comments…)
  recipes/[id]/   recipe detail page
  login/ register/ account/ gallery/ about/
proxy.ts          refreshes the Supabase session on every request
supabase/         database schema, policies and seed data
tests/            unit/, e2e/ (Selenium), security/
.github/workflows CI and Supabase keep-alive
```

## Design decisions and trade-offs

- **Email confirmation is disabled** so visitors can try the demo instantly. Production would enable it together with a custom SMTP provider; bots are already stopped by Turnstile.
- **Leaked-password protection** (HaveIBeenPwned) requires a paid Supabase plan.
- **The CSP allows `'unsafe-inline'` scripts**, which Next.js needs for its inline bootstrap code; a nonce-based CSP would be stricter.
- **Photos are served from the R2 development URL** (`r2.dev`), which is rate-limited; a custom domain would remove that limit.
- **Supabase free projects pause** after a week of inactivity; a scheduled GitHub Action reads from the database every three days to keep the demo online.

## Background

The project started as a series of university lab assignments (single-page app, testing, external storage, authentication) and was then extended for production: recipes moved from a JSON file into Postgres, plus deployment, CAPTCHA, a stronger password policy, rate limiting, security headers and CI.

---

Built by **Batuhan Bayburt**: [GitHub](https://github.com/batuhanbayburtdev)
