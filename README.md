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
