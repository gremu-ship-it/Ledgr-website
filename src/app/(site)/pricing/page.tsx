import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import PricingPlans from "@/components/PricingPlans";
import { yearlyAnswer } from "@/lib/faqs";
import { ANNUAL_DISCOUNT_PCT } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Pricing in Kwacha: Free, Starter at MWK 50,000/month, Growth at MWK 100,000/month, Pro at MWK 200,000/month, Enterprise at MWK 500,000/month. Save 20% paying yearly. Paid by mobile money or card through PayChangu.",
  alternates: { canonical: "/pricing" },
};

/**
 * Plan answers follow the gates in the application (`navConfig.ts` and the
 * route gates in `App.tsx`), last checked at `Ledgr-react@7fb872d`. If a bullet
 * in `lib/pricing.ts` moves, the matching answer here moves with it.
 */
const faqs = [
  {
    q: "Is there really a free plan?",
    a: "Yes. Free covers the dashboard, income, expenses and invoices for up to 50 transactions a month, with community support. No card required.",
  },
  {
    q: "What's included in Starter?",
    a: "Starter is MWK 50,000/month and is where selling from a product list begins: products, warehouses and stock transfers, the point of sale, plus the chart of accounts, tax settings, assets, capital and payroll for up to 200 transactions a month.",
  },
  {
    q: "Which plan do I need for the financial reports?",
    a: "Growth. Profit or loss, the balance sheet, cash flow, changes in equity, trial balance, revenue breakdown, branch performance and the VAT and WHT schedules are all on Growth and above, along with budgets, depreciation runs, the cash forecast and FX revaluation. Starter gives you the records those reports are built from, but not the statements.",
  },
  {
    q: "Which plan do I need for the point of sale?",
    a: "The till is part of Ledgr rather than a separate product, and it starts on Starter — the same plan as the product catalogue and stock it sells from. Branches, and therefore per-branch sales reporting, start on Growth. The till only appears in accounts whose business profile includes retail; a consultant or a contractor invoices instead. If you are unsure which plan suits how you trade, talk to us before you pay for anything.",
  },
  {
    q: "Where do construction and manufacturing sit?",
    a: "Both are Enterprise, and both only appear if the business profile is set up for them. Construction adds a project workspace with procurement, subcontractors, payment certificates, retention, RFIs, change orders, quality and HSE records and a schedule. Manufacturing adds bills of materials, MRP, production runs, routings and work centres. A business that also retails keeps the till alongside whichever it chooses.",
  },
  {
    q: "What counts as a transaction?",
    a: "Each sale at the till, income entry, expense, invoice or bill counts as one transaction. The counter resets every month and you can see your usage any time inside the app. A busy till gets through the allowance faster than a desk does, so pick your plan on how much you sell rather than how big the business feels.",
  },
  {
    q: "Is there a discount for paying yearly?",
    a: yearlyAnswer(),
  },
  {
    q: "How do I pay?",
    a: "Upgrades are processed securely through PayChangu — pay with mobile money (Airtel Money, Mpamba) or a bank card. No PayPal or dollar card needed.",
  },
  {
    q: "Can I change plans later?",
    a: "Yes. Upgrades apply immediately; downgrades take effect immediately with no charge. Your data and history are never affected by plan changes.",
  },
  {
    q: "What happens to my data if I cancel?",
    a: "It stays yours. Export everything to CSV/PDF before or after cancelling, and we keep a read-only copy available for 90 days.",
  },
];

export default function PricingPage() {
  return (
    <div>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Priced in Kwacha, <span className="text-brand-700">for Malawian businesses</span>
          </>
        }
        sub={`Start free. Paid plans from MWK 50,000/month, paid with mobile money or card via PayChangu. Pay for a year and it is ${ANNUAL_DISCOUNT_PCT}% less, on every plan.`}
      />
      <section className="mx-auto max-w-6xl px-5 pb-14">
        <PricingPlans />

        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-ink-soft">
          Upgrades are processed securely through <strong>PayChangu</strong> (mobile money
          &amp; card). Downgrades take effect immediately with no charge.
        </p>

        <div className="mx-auto mt-12 max-w-3xl">
          <h2 className="text-center text-2xl font-extrabold tracking-tight text-ink">
            Pricing questions
          </h2>
          <div className="mt-6 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-100 bg-white">
            {faqs.map((f) => (
              <div key={f.q} className="px-5 py-4">
                <p className="text-sm font-bold text-ink sm:text-base">{f.q}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-ink-soft">
            Still unsure?{" "}
            <Link href="/contact" className="font-semibold text-brand-700 hover:underline">
              Talk to us
            </Link>{" "}
            — we&apos;ll help you pick the right plan.
          </p>
        </div>
      </section>
    </div>
  );
}
