This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deployment

The site is a static export served by a Cloudflare Worker, configured in
`wrangler.jsonc`. Cloudflare builds and deploys it on every push to `main`.

Build settings in Cloudflare (**Workers & Pages** > `dibankofarms-website` > **Settings** >
**Builds**):

| Setting | Value |
|---|---|
| Repository | `WemaFlex/dibankofarms_website` |
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

Public build values live in `.env.production`. Do not deploy from a local machine:
`.env.local` overrides those values and can bake a localhost API address into the
live site.

To preview the build on the Workers runtime, run `npm run build`, then
`npx wrangler dev`.

## Contact form and newsletter signup

Both forms post to `/api/forms`, handled by `worker/index.ts`, which emails
`info@dibankofarms.com` through Resend. Every other path is a static file.

The Worker needs a Resend API key with permission to send from `dibankofarms.com`:

- **Production:** run `npx wrangler secret put RESEND_API_KEY`, or add it as a secret
  under the Worker's **Settings** > **Variables and Secrets**.
- **Local:** set `RESEND_API_KEY` in `.env.local`, which git ignores. Do not create a
  `.dev.vars` file: Wrangler would then ignore `.env.local`.

The addresses are `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`, set under `vars` in
`wrangler.jsonc`. The same names in `.env.local` override them locally.

### Spam protection

Both forms show a Cloudflare Turnstile security check, and the Worker verifies it before
sending any email. The Worker also limits each address to about 5 requests a minute, set
under `ratelimits` in `wrangler.jsonc`.

| Name | Production | Local (`.env.local`) |
|---|---|---|
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (public) | `.env.production` | `1x00000000000000000000AA` |
| `TURNSTILE_SECRET_KEY` (secret) | Worker secret, set like `RESEND_API_KEY` | `1x0000000000000000000000000000000AA` |

The local values are Cloudflare's public test keys, which always pass. Never use them in
production. The real pair comes from **Turnstile** in the Cloudflare dashboard, for the
hostname `dibankofarms.com`. The two keys must belong to the same widget, and without the
secret the live forms stop sending.

Never give a secret a `NEXT_PUBLIC_` name or put it in `.env.production`: both end up in
the browser bundle or the repository.

`npm run dev` does not run the Worker, so the forms show their error message there.
Use `npm run build` and `npx wrangler dev` to test them. With a key in `.env.local`,
this sends real email.
