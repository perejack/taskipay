import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site-layout";
import { SIGNUP_URL, SITE_NAME } from "@/lib/site";

export const Route = createFileRoute("/how-it-works")({
  component: Page,
  head: () => ({
    meta: [
      { title: `How ${SITE_NAME} works — Surveys, tasks and M-Pesa payouts` },
      { name: "description", content: `A step-by-step guide to earning on ${SITE_NAME}: signing up, completing surveys, and withdrawing to M-Pesa.` },
      { property: "og:title", content: `How ${SITE_NAME} works` },
      { property: "og:url", content: "/how-it-works" },
    ],
    links: [{ rel: "canonical", href: "/how-it-works" }],
  }),
});

function Page() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="How it works"
        title={`A calm, honest look at how ${SITE_NAME} works.`}
        subtitle="No hidden steps, no unlock fees, no referral pyramids. Here's every part of the process."
      />
      <div className="container-page py-16 max-w-4xl grid gap-8">
        {[
          {
            n: "01",
            t: "Sign up (free)",
            d: "Create your account with a valid email address and a Kenyan phone number. You must be 18 or older and a resident of Kenya.",
          },
          {
            n: "02",
            t: "Complete a short profile",
            d: "We use your profile (age range, county, interests) to match you with market-research studies you actually qualify for. Nothing sensitive.",
          },
          {
            n: "03",
            t: "Get invited to surveys and tasks",
            d: "You'll see available surveys inside your dashboard, along with the expected time and reward before you start.",
          },
          {
            n: "04",
            t: "Earn rewards",
            d: `Rewards are credited to your ${SITE_NAME} balance once your responses are validated by our research partners (usually within 24 hours).`,
          },
          {
            n: "05",
            t: "Withdraw to M-Pesa",
            d: "Once your balance reaches KES 300, request a payout to the M-Pesa number linked to your verified account. Transfers are processed within 48 hours.",
          },
        ].map((s) => (
          <div key={s.n} className="grid md:grid-cols-[100px_1fr] gap-6 border-b border-border pb-8 last:border-0">
            <div className="font-display text-4xl text-brand">{s.n}</div>
            <div>
              <h2 className="font-display text-2xl">{s.t}</h2>
              <p className="mt-2 text-ink-muted leading-relaxed">{s.d}</p>
            </div>
          </div>
        ))}
        <div className="rounded-2xl bg-surface-alt border border-border p-8 mt-6">
          <h3 className="font-display text-xl">What {SITE_NAME} is not</h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted list-disc pl-6">
            <li>Not a job or guaranteed income.</li>
            <li>Not an investment, loan, or crypto/forex platform.</li>
            <li>Not a lottery or gambling service.</li>
            <li>We will never ask you to pay to unlock earnings, and we do not run "activation fee" promotions.</li>
          </ul>
        </div>
        <div className="mt-6">
          <a href={SIGNUP_URL} className="btn-primary hover:btn-primary-hover">Start now</a>
        </div>
      </div>
    </SiteLayout>
  );
}
