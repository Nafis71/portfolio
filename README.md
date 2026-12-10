# Nafis Hasan Tonmoy — Portfolio

Personal portfolio site for a Flutter developer, built with Next.js, TypeScript, Tailwind CSS, Framer Motion, GSAP, and Lenis smooth scrolling.

**Live:** [https://nafishasantonmoy.vercel.app](https://nafishasantonmoy.vercel.app)

## Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command       | Description        |
| ------------- | ------------------ |
| `pnpm dev`    | Development server |
| `pnpm build`  | Production build   |
| `pnpm start`  | Serve production   |
| `pnpm lint`   | ESLint             |

## SEO & entity signals

- `Person` and `WebSite` JSON-LD in `app/layout.tsx`
- `app/sitemap.ts` and `app/robots.ts` for crawlers
- Canonical URL via `metadataBase` on the Vercel domain

## Security

CI runs [.github/workflows/malware-dropper-guard.yml](.github/workflows/malware-dropper-guard.yml) on push and pull requests to block common supply-chain droppers (suspicious `init` hooks, obfuscated entrypoints, poisoned fonts, etc.).