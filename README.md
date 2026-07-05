# viansclothing

Storefront for **Vian’s Clothing** — contemporary everyday & corporate wear for women, Kumasi, Ghana. *Simple • Elegant • Confident.*

Built on a Cimplify **fashion** template — Next.js 16 (App Router), React 19, Tailwind v4. Editorial full-bleed hero, Playfair Display + Inter typography, gold brand palette, lookbook and size-guide pages.

## Run

```bash
bun install
bun dev
```

Open `http://localhost:3000`.

## Demo mode vs live

This storefront ships with a **built-in demo mode** for client previews:

- `.env.local` sets `NEXT_PUBLIC_DEMO_MODE=1` → `/api/v1` is served by an
  **embedded mock API** (`app/api/v1/[[...path]]/route.ts`) seeded with the
  Vian's catalogue in `lib/demo/seed-vians.ts` — 15 women's pieces across
  Office, Suits, Sets, Tops, and Dresses, with size variants XS–2XL, GHS
  pricing, and her own imagery. Browsing, category filtering, add-to-cart,
  and checkout all work with **no backend** — locally and on deployed
  previews alike.
- **Go-live**: set `NEXT_PUBLIC_CIMPLIFY_PUBLIC_KEY=cpk_live_…` (or
  `cpk_test_…`). Demo mode switches itself off and every read/write routes
  to hosted Cimplify automatically — no code changes.

Server Components read through `lib/server-client.ts`, which pipes into the
embedded mock in demo mode and defers to `@cimplify/sdk/server` in live mode.
The catalogue itself is edited in `lib/demo/seed-vians.ts`.

## Rebranding / content edits

- **`lib/brand.ts`** — every visible string (name, contact, hero, policies, FAQ) lives here.
- **`app/globals.css`** `@theme { … }` — palette, radius, fonts.
- See `AGENTS.md` and `.claude/skills/cimplify-storefront/SKILL.md` for the full playbook.

## Checks

```bash
bun run check           # typecheck + all vitest suites
bun run check:brand     # brand config validation
bun run check:cart      # cart-flow suite
bun run check:contract  # SDK ↔ mock contract suite
```

Use `bun run test:run` (vitest), not `bun test`.

## Go live

```diff
# .env.local
- NEXT_PUBLIC_CIMPLIFY_PUBLIC_KEY=mock-dev
+ NEXT_PUBLIC_CIMPLIFY_PUBLIC_KEY=<your tenant key>
```

Deploy with `cimplify deploy --prod` after linking the project. See the [`cimplify` CLI docs](https://www.cimplify.dev/docs/cli).
