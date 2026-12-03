# The live demo

The website's "try it" path opens the app's **one-click public demo**. A visitor taps
once and is inside a full set of books — no account, no password, no Supabase user, no
credentials to type or leak:

```
<app>/demo/enter   ← seeds a sample business, signs them in, lands on /dashboard
<app>/demo         ← static, read-only 1-minute tour (a lighter option)
```

Both are built from `site.appUrl` in [`src/lib/site.ts`](./src/lib/site.ts), which is
`NEXT_PUBLIC_APP_URL` when set. Nothing else on this site knows the app's hostname —
moving the app to a custom domain is one env var, not a hunt through components.

> **This site's entire side of the integration is a link.** The sample books are
> generated inside the visitor's browser and stored in their `localStorage`, so there is
> no API call, no token exchange, no shared secret and nothing to configure in the app's
> Supabase project. See the app repo's own `DEMO.md` for the seeded dataset and the
> in-app guardrails.

## Where the demo is linked from

| Surface | Call to action | Tagged |
|---|---|---|
| Home hero | "Open the live demo" · "watch the 1-minute tour", under the two CTAs | `?ref=hero` |
| Product tour (`/#tour`) | "Open the live demo →" in the "no sign-up, no password" panel | `?ref=product-tour` |
| Pricing (home page and `/pricing`) | "Open the live demo" under the plans | `?ref=pricing` |
| Blog guides | "Open the live demo" beside "Try Ledgr →" | `?ref=blog` |
| Who it's for | "Open the live demo" | `?ref=customers` |
| Win-back email (`src/lib/marketing.ts`) | demo link in the body | `?ref=email` |
| FAQ (`src/lib/faqs.ts`, and its JSON-LD) | "Can I try Ledgr without creating an account?" | — |

The demo is never the *primary* call to action. Since the 2026-09-27 audit the
site keeps one name per action — **"Try Ledgr"** (always `site.registerUrl`) and
**"Talk to us"** — so every demo entry point above is a clearly-labelled
secondary link rather than a competing button. `CtaBand` mentions the demo in
its footnote but does not link to it, which is why there is no `?ref=cta-band`.

Two rules, both structural:

- **Link, never embed.** A cross-origin `<iframe>` of the app is blocked by the app's own
  `frame-ancestors 'self'` CSP, so there is no embeddable widget — every CTA is a plain
  `<a>` opening in the same tab.
- **Tag the surface.** `demo.link("hero")` appends `?ref=hero`; the app preserves query
  parameters on the entry route, so the same mechanism handles campaign links like
  `?ref=instagram-bio`. That is how the demo funnel is measured per placement.

## What the visitor gets

| Surface | Behaviour in demo mode |
|---|---|
| Persistent amber banner | "Demo account — sample data, not your books", time until reset, plus **Reset data**, **Create free account**, **Exit demo** |
| Header | `Demo` badge instead of the plan badge; *Sign out* exits the demo |
| Reads & writes | Fully functional against the seeded books, stored in `localStorage` for this browser only |
| Billing & subscriptions | Replaced by an explanation + **Create free account** |
| Team invitations | Replaced by an explanation (invites would send real email) |
| API keys, webhooks | Replaced by an explanation (they would be inert against a fake tenant) |
| Password change, account deletion | Replaced by an explanation (`demo@ledgr.test` has no password) |
| Idle logout | Disabled, so a visitor walking through screens is never signed out |
| Offline cache (IndexedDB) | Bypassed, so demo data never mixes into a real user's cache |
| AI insights | Work offline against the seeded numbers |

### What the demo does *not* show (checked 2026-11-14, app `7fb872d`)

The site used to describe the demo as "the full app … with an open till shift you
can sell from". Walking through a production build of the app at `7fb872d` showed
that is no longer true, so every demo blurb on the site now promises only what was
seen working: the dashboard, invoices, income, expenses and employees, on six
months of sample history.

| Area | What happens in the demo today |
|---|---|
| Point of sale | Not in the sidebar; `/pos` redirects to `/income`. The demo business has no `operating_models`, and the till now requires Retail |
| Products, Warehouse, Transfers | The page crashes ("Something went wrong") — `useInventoryPageLabels` returns a new `[]` on every render when `operating_models` is undefined |
| Profit or loss, balance sheet, trial balance, cash flow | Render empty: the demo client does not emulate the `get_trial_balance` RPC |
| VAT return, pay runs | Render with zeros / no runs |
| AI diagnostics (`/ai`) | Shows the Enterprise upgrade gate — the demo tenant is on Pro |

These are application issues, not site issues. When they are fixed, put the till
and stock back into the copy — search the site for `demo.link(` to find each blurb.
See `docs/PRODUCT-AUDIT-2026-11.md` §4.

The seeded snapshot regenerates automatically once it is more than 24 hours old
(`DEMO_RESET_AFTER_MS` in the app), so the books always look current, and *Reset data* in
the banner reseeds immediately. Because state is per browser, two visitors never see each
other's changes.

## Turning the demo off

```
NEXT_PUBLIC_DEMO_ENABLED=false
```

Redeploy and every demo call to action disappears: the hero's "Open the live demo"
line, the tour's panel, and the pricing escape hatch all stop rendering, and no demo
copy or identity appears anywhere. The primary CTA is unaffected — "Try Ledgr" points
at `site.registerUrl` whether or not the demo is switched on. Use this if the demo
route ever breaks; it needs no code change.

## Pointing the demo elsewhere

```
NEXT_PUBLIC_APP_URL=https://app.ledgr.com   # moves demo + register + login + dashboard
NEXT_PUBLIC_DEMO_URL=https://…/demo/enter   # overrides just the demo entry point
```

`NEXT_PUBLIC_DEMO_EMAIL` only changes the identity shown in the copy (default
`demo@ledgr.test`, matching the app's demo login). `NEXT_PUBLIC_*` values are inlined at
build time, so any change here needs a redeploy.

## Verified, and worth re-checking

Checked from this repo on 2026-09-17 against the deployed app:

- `<app>/demo` renders the static tour and links to `<app>/demo/enter`.
- `<app>/demo/enter` lands on `/dashboard` in demo mode: the amber "Demo account — sample
  data, not your books" banner, `demo@ledgr.test`, "Saved in this browser only · resets in
  24h", and **Reset data** / **Create free account** / **Exit demo** all present.
- The demo business runs the app's `DEMO_PLAN_TIER = 'pro'` tier, so the tour's copy may
  promise what Pro unlocks (AI assistant, API, webhooks) but **not** Enterprise-only
  surfaces: `/ai` shows its Enterprise upgrade gate, and construction/manufacturing only
  appear if the seeded profile selects those operating models. The homepage and pricing
  copy keep the same split — assistant on Pro, AI Financial Intelligence on Enterprise.
- The app's own login page links to the demo too ("Or try the public demo"), so the
  sign-in route does not dead-end a curious visitor.

Not verified from here, and worth a look before relying on it:

- **The custom domain.** `app.ledgr.com` did not resolve from this sandbox (neither did
  `ledgr.mw`), so the committed default is the Vercel domain above. If the app is already
  served on `app.ledgr.com`, set `NEXT_PUBLIC_APP_URL` and every link follows.
- **The sample business name.** The deployed demo currently opens *Lilongwe Trading Ltd*,
  while the app's demo notes describe *Zikomo Foods Ltd*. No website copy names the
  business, deliberately — pricing, FAQ and hero copy say "a sample business".
- **The old password login.** This site no longer publishes a demo password and
  `NEXT_PUBLIC_DEMO_PASSWORD` is no longer read anywhere. If the Supabase user
  `demo@ledgr.test` still exists from the earlier password-based demo, it is now unused
  by the website and can be deleted or disabled — but check it holds no real books first,
  in case anything else still signs in as it.
