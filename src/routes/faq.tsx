import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site-layout";
import { EMAIL, SITE_NAME } from "@/lib/site";

const faqs = [
  { q: `Is ${SITE_NAME} really free to join?`, a: `Yes. There is no cost to create an account or use the platform. Anyone asking you to pay a fee to join ${SITE_NAME} is not affiliated with us.` },
  { q: "Who can join?", a: "You must be 18 years or older and a resident of Kenya with an active M-Pesa number registered in your name." },
  { q: "How much can I earn?", a: `Most active members earn between KES 500 and KES 3,500 per month. Individual results depend on the number of surveys you qualify for and complete. ${SITE_NAME} is designed for extra income, not to replace a full-time job.` },
  { q: "How and when do I get paid?", a: `Withdrawals are processed to your linked M-Pesa number within 48 hours once your balance reaches the KES 300 minimum. There are no withdrawal fees from ${SITE_NAME}; standard M-Pesa charges may apply.` },
  { q: "Why did I not qualify for a survey?", a: "Every research study has its own target audience (age, location, interests). If you don't match, you'll be politely redirected — this is normal and not a rejection of your profile." },
  { q: "Is my data safe?", a: "We only store the information needed to match you with relevant surveys and to process your M-Pesa payouts. We do not sell your personal data. See our privacy policy for the full breakdown." },
  { q: "Can I refer friends?", a: `We do not run aggressive referral schemes or multi-level bonuses. You may share ${SITE_NAME} with friends, but you will not earn from their earnings.` },
  { q: "How do I close my account?", a: `Email ${EMAIL.support} from your registered email address and we'll close your account and delete your personal data within 30 days.` },
];

export const Route = createFileRoute("/faq")({
  component: Page,
  head: () => ({
    meta: [
      { title: `${SITE_NAME} FAQ — Common questions about earning online in Kenya` },
      { name: "description", content: `Answers to common questions about how ${SITE_NAME} works, payouts, eligibility, data privacy and account closure.` },
      { property: "og:title", content: `${SITE_NAME} FAQ` },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    }],
  }),
});

function Page() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="FAQ"
        title="Everything you might ask before signing up."
        subtitle={`Can't find your question? Email ${EMAIL.support} and a real person will reply.`}
      />
      <div className="container-page py-14 max-w-3xl">
        <div className="divide-y divide-border rounded-2xl border border-border bg-surface">
          {faqs.map((f) => (
            <details key={f.q} className="group p-6">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-medium">
                {f.q}
                <span className="text-brand transition-transform group-open:rotate-45 text-xl leading-none">+</span>
              </summary>
              <p className="mt-3 text-sm text-ink-muted leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </SiteLayout>
  );
}
