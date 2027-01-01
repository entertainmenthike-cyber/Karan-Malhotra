# Karan Malhotra

Next.js website with a Payload dashboard at `/admin`.

## What is where

- `/admin`: every page, blog post, media article, project, picture, menu, form word, search setting and enquiry.
- `src/app/(frontend)`: the public pages. `src/app/(payload)`: the dashboard.
- `src/collections`, `src/globals`: what can be edited.
- `src/seed`: the original content, added once to an empty database.

## Run it locally

Copy `.env.example` to `.env`, fill in the first group, then:

    npm install
    npm run migrate
    npm run seed
    npm run dev

## Put it on Vercel

1. Connect a Neon Postgres database to the project (Storage tab, Singapore region). It adds `DATABASE_URL`.
2. Connect a public Blob store. It adds `BLOB_READ_WRITE_TOKEN`.
3. Set `PAYLOAD_SECRET`, `ADMIN_EMAIL` and `ADMIN_INITIAL_PASSWORD`.
4. Deploy. The build updates the database, adds the content if it is empty, and creates the first admin.
5. Sign in, change the password, then delete `ADMIN_INITIAL_PASSWORD`.

For email alerts and password resets, add `RESEND_API_KEY` and `EMAIL_FROM`.

## Changing the fields

After editing a collection or global: `npm run generate`, then `npm run migrate:create`, and commit both.

The final address is `NEXT_PUBLIC_SITE_URL` (default `https://www.karanmalhotra.in`). Canonical links, the sitemap, the feed and structured data all use it.
Search engines and AI crawlers may read every public page. The dashboard, the API and preview links are closed to them, and so are test deployments.
