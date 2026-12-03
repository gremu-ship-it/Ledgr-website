# Ledgr marketing site — product accuracy re-audit

**Audit date:** 2026-11-16
**Marketing repo:** `gremu-ship-it/Ledgr-website` (this branch)
**Application repo:** `gremu-ship-it/Ledgr-react` @ `7fb872d` (2026-11-12, `main`)
**Supersedes:** the tier and feature statements in
[`PRODUCT-AUDIT-2026-09.md`](./PRODUCT-AUDIT-2026-09.md) §3, §6 and §7. That
document's method and its removals still stand.

Purpose: the September audit described the app as it was then. Since then the
application added pay runs and leave, budgets, depreciation runs, a cash
forecast, FX revaluation, VAT and WHT schedules, data import, approval
workflows, a partner portal, construction and manufacturing workspaces, and an
enterprise AI module — and it moved several features between plan tiers. This
pass re-reads the application source and brings the landing page, `/features`,
`/pricing`, `/customers`, the product tour, the FAQ and the structured data back
in line with it. As before: claims are checked against the application's source,
not its documentation, and nothing is added that the app does not do.

---

## 0. Update, 2026-12-03 — the breadth pass

The app moved again: `Ledgr-react` is now at `2957a39` (2026-12-03), 95 commits
past `7fb872d`. The headline addition is a whole **healthcare vertical**
(clinic hub, patients, triage, consultation, telemedicine, radiology, lab,
pharmacy, wards and beds, inpatient registry, insurance claims, doctor
commissions, medical inventory), plus print/PDF export on the VAT return and
WHT schedule, deep-linked report tabs, payroll journals attributed per branch,
and an offline subscription lease in the desktop shell.

The site had not caught up. Two PRs merged in early December (#16, #19) were
mostly a revert of the November pass — the homepage lost the "Beyond the
counter" band's content and `/features` lost the "Run the business" group — so
the landing page under-described the product badly.

This pass adds, all verified against the app source:

| Where | Added |
| --- | --- |
| Homepage | **"Eight workspaces, one account"** — shop & till, books & tax, people & payroll, statements, construction, manufacturing, clinic & hospital, Ledgr AI. Each card names the plan it starts on and the profile that gates it. |
| Homepage | **"The ladder"** — one line per plan, from `tierSummary` in `lib/pricing.ts`, so the pricing shape is legible before the cards. |
| Homepage | Feature grid gains a **"By trade"** group: construction & projects, manufacturing, clinics & hospitals. |
| Homepage | "Beyond the counter" restored and extended to name the clinic; the offline USP now mentions the offline subscription lease. |
| `/features` | **Clinic & hospital** card in "Run the business". |
| `/customers` | **Clinics & hospitals** segment card. |
| FAQ | "Does Ledgr work for a clinic or hospital?" |
| `lib/pricing.ts` | `planTiers.healthcare = "Enterprise"` and `tierSummary`. |

**Tier note.** Healthcare is Enterprise in the app's navigation
(`navConfig.ts` gates every `/healthcare` route), and the route guard adds the
`HEALTHCARE` operating model. There is deliberately **no** healthcare capability
in `PlanCapability`, so the plan check lives in the nav and the vertical guard,
not in `hasCapability()`. The site says "Enterprise, and only for a healthcare
profile" to reflect both gates.

Since then the annual work also landed in the app (see §3.1), so
`billingSwitchLive` is now `true` and the site prints the yearly totals.

---

## 1. What the homepage now says (and didn't before)

| Section | Change |
| --- | --- |
| Hero | Unchanged hook ("Run your business. Know your numbers.") — still accurate. |
| Flow strip, product tour, "one sale" | Kept; the tour gained a **Payroll & reports** tab. |
| Features | Tier badges on the cards that start above Free, so a reader no longer has to cross-reference the pricing table. |
| **New: "Beyond the counter"** | The six parts of the product that were invisible on the site: several businesses, multi-currency, roles, imports, API/webhooks/Zapier, construction & manufacturing. |
| Pricing | Copy and plan bullets corrected (see §2). No prices changed. |
| FAQ | Replaced/added 8 answers (payroll tier, reports tier, budgets, construction/manufacturing, AI, imports, languages) and corrected 2 (free plan, MRA taxes). |
| Metadata / schema | `description`, OG, Twitter and `SoftwareApplication` now name payroll, budgets, reconciliation, VAT/WHT returns and the AI assistant. |

## 2. Plan/tier statements that were wrong

Checked against `src/lib/billing/plans.ts`, `navConfig.ts`, `PlanGate` /
`PartnerPlanGate` / `CapabilityGate` usage in `App.tsx`, and each feature's own
gate. The site had drifted in three places, all of which understated what a paid
plan costs you *or* promised something the app refuses:

| Claim on the site | Application | Fix |
| --- | --- | --- |
| "Free covers … payroll" (FAQ, `/pricing` FAQ, plan card, `/features`) | Every payroll route is `PartnerPlanGate capability="core_accounting"`; `core_accounting` starts at **Starter**. Employees additionally carry `minPlan: 'starter'`. | Payroll moved to **Starter** everywhere; Free now lists dashboard, income, expenses, invoices. |
| "Financial reports start on Starter" (plan card, `/features`, FAQ) | All nine report routes gate on `accounting_organisation` → **Growth**. Starter keeps chart of accounts, tax, assets, capital. | Reports moved to **Growth**; Starter's card lists the modules it actually unlocks. |
| "AI insights … Pro plan" (`/features`) | The assistant's Ledgr AI tab is `ai_insights` (**Pro+**); the `/ai` page ("AI Financial Intelligence", anomaly diagnostics, runway) renders `EnterpriseUpgradeGate` for **everything below Enterprise**. | Split honestly: assistant = Pro, intelligence/forecasting = Enterprise. |
| POS "not gated on a plan" (component comment, PricingPlans) | `/pos` is `minPlan="starter"` + `OperatingModelGate RETAIL` + `CapabilityGate pos`. | POS stated as Starter, retail-profile only. |
| Branches "Growth" ✓ | Correct — kept. But departments, locations, contacts, journals, periods and the audit log are also Growth and had never been said. | Listed. |
| — | Budgets vs actuals, depreciation runs, cash forecast, FX revaluation: all **Growth**, none on the site. | Added. |
| — | VAT return and WHT schedule reports: **Growth**, never mentioned. | Added. |
| — | Construction and manufacturing: **Enterprise**, profile-gated, invisible on the site. | Added on the homepage, `/features` and `/customers`. |
| — | Data import (chart of accounts, contacts, products, opening balances, QuickBooks/Xero mappings), approval workflows, multi-business, multi-currency, roles, partner portal: unimplemented-on-site. | Added where they earn their place. |

**Not claimed anywhere**, deliberately, even though code exists: the partner
portal/white-label admin (`/partner-admin`, `partnerDomain.ts`) is a
distribution channel, not a customer feature, and the public API is described
only in the app's own terms. No customer counts, testimonials, certifications or
"MRA-compliant" wording were added — the 2026-09 rule still holds.

## 3. Pricing

Monthly prices **unchanged and still exact** against `PLANS`:

| Plan | Site | App |
| --- | --- | --- |
| Free | 0 | 0 |
| Starter | 50,000 | 50,000 |
| Growth | 100,000 | 100,000 |
| Pro | 200,000 | 200,000 |
| Enterprise | 500,000 | 500,000 |

### 3.1 Annual billing — DECIDED: 20% off, every paid plan

The open question from September (§6.1) is settled by the owner: a year is
twelve months less **20%**, on Starter, Growth, Pro and Enterprise alike. That
is now `ANNUAL_DISCOUNT_PCT` in `src/lib/pricing.ts`, and every annual figure on
the site is derived from it:

| Plan | Monthly | Year at 20% | Effective monthly |
| --- | --- | --- | --- |
| Starter | 50,000 | **480,000** | 40,000 |
| Growth | 100,000 | **960,000** | 80,000 |
| Pro | 200,000 | **1,920,000** | 160,000 |
| Enterprise | 500,000 | **4,800,000** | 400,000 |

**✅ The application now charges exactly this, so the yearly view is live.**

The release landed on 2026-12-03 in `Ledgr-react`. The discount map existed in
**three** places, and all three now say 20% on every paid tier:

- `src/lib/billing/plans.ts` — `PLANS[*].annualDiscount`: starter **20**,
  growth 20, pro 20, enterprise **20** (was 0/20/20/25).
- `supabase/functions/initiate-subscription-payment/index.ts` —
  `ANNUAL_DISCOUNT_PCT`: 20/20/20/20. `computeAmount()` here produces the amount
  actually requested from PayChangu.
- `website/src/data/pricing.ts` — the app repo's own marketing data file, read
  by `plans.test.ts` in its parity check. It fed a still-public page that
  advertised "20–25%", so leaving it behind would have kept that claim alive.

Guards added with the change, in `src/lib/billing/__tests__/plans.test.ts`:

- `computePriceMWK('starter','annual')` is **480,000** (was 600,000).
- A new test pins the ladder: every paid tier discounts 20, and the yearly
  totals are 480,000 / 960,000 / 1,920,000 / 4,800,000, Free stays 0.
- The edge-function guard now asserts `starter: 20` (was `starter: 0`).

Verified end to end: the app's own `computePriceMWK()` prints
`Starter 480000 · Growth 960000 · Pro 1920000 · Enterprise 4800000`, which is
what `src/lib/pricing.ts` derives on the site. With the two in step,
`billingSwitchLive` is `true`: `/pricing` shows the monthly/yearly switch, each
paid card prints its yearly total and saving, and `softwareSchema()` publishes a
yearly `Offer` per plan (verified in the rendered JSON-LD: nine offers, the four
annual ones at the figures above).

**If a discount ever changes:** withdraw the yearly view first by setting
`billingSwitchLive = false`, change the app's three maps and deploy the edge
function, then turn the flag back on. The app's test fails on any mismatch
between `plans.ts` and the website data, but nothing there can see this repo.

## 4. Things the app does that the site still should not claim

- **Invoice reminders / aged receivables.** Unchanged: an `overdue` filter
  exists, nothing sends a reminder. The FAQ's wording ("who has not paid") was
  checked and is accurate.
- **TEVET levy calculation.** Still a due-date reminder only.
- **e-invoicing / MRA certification.** Nothing in the app produces an MRA
  submission or a certificate.
- **Receipt photo capture, quotes.** Still absent.
- **"Works offline" everywhere.** Offline covers capture and a queue that syncs;
  it does not make every report available without a connection. Copy keeps
  saying that plainly.

## 5. Verification

- `npm run typecheck` and `npm run lint` were run after the edits (see the PR).
- `npm run build` was exercised in a sandbox without a database; pages render
  without `DATABASE_URL`, as before.
- Every internal link added resolves to an existing route (`/features`,
  `/pricing`, `/customers`, `/contact`, `/#calculator`, `/#tour`).
- Analytics `data-track` values were **not** renamed: the funnel history for
  `hero-*`, `pricing-demo` and `plan-*` stays comparable. New links carry no
  invented ids.
- Tier statements were read from `App.tsx` route gates, `navConfig.ts`,
  `lib/billing/plans.ts` and the gate components inside each page — not from
  `README.md` or the app's own marketing copy, which drift too.
