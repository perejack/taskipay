import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import heroUser from "@/assets/hero-user.jpg";
import { EMAIL, SIGNUP_URL, SITE_NAME, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: `${SITE_NAME} — Get paid for surveys and micro-tasks` },
      {
        name: "description",
        content:
          "Join a trusted Kenyan rewards platform. Complete genuine research surveys and small online tasks and receive earnings directly to M-Pesa. Free to join.",
      },
      { property: "og:title", content: `${SITE_NAME} — Earn online, paid via M-Pesa` },
      { property: "og:url", content: SITE_URL },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Westlands Office Park, Waiyaki Way",
            addressLocality: "Nairobi",
            addressCountry: "KE",
          },
          contactPoint: {
            "@type": "ContactPoint",
            email: EMAIL.support,
            contactType: "customer support",
            areaServed: "KE",
          },
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <SiteLayout>
      <Hero />
      <TrustStrip />
      <HowItWorks />
      <WhatYouDo />
      <Transparency />
      <Testimonials />
      <FAQPreview />
      <CTA />
    </SiteLayout>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page pt-14 md:pt-20 pb-16 grid gap-12 md:grid-cols-2 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            Now open to residents of Kenya · 18+
          </div>
          <h1 className="mt-5 font-display text-5xl md:text-6xl leading-[1.02]">
            Earn a little extra <em className="italic text-brand">on your own time.</em>
          </h1>
          <p className="mt-5 text-lg text-ink-muted max-w-lg leading-relaxed">
            {SITE_NAME} pays verified members in Kenya for completing short market-research
            surveys and small online tasks. No fees to join. Payouts are sent to your
            M-Pesa once you reach the KES 300 minimum.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={SIGNUP_URL} className="btn-primary hover:btn-primary-hover">Start now</a>
            <Link to="/how-it-works" className="btn-ghost">See how it works</Link>
          </div>
          <p className="mt-5 text-xs text-ink-muted max-w-md">
            Earnings depend on the surveys you qualify for and how much time you put in.
            {SITE_NAME} is not a job, investment, or get-rich-quick scheme.
          </p>
        </div>
        <div className="relative">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border bg-surface-alt shadow-[0_30px_80px_-40px_rgba(0,0,0,0.25)]">
            <img
              src={heroUser}
              alt={`A ${SITE_NAME} member completing a survey on her phone in Nairobi`}
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden sm:block rounded-2xl border border-border bg-surface p-4 w-64 shadow-xl">
            <div className="text-xs text-ink-muted">Recent payout</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-2xl">KES 1,250</span>
              <span className="text-xs text-brand">· M-Pesa</span>
            </div>
            <div className="mt-2 text-xs text-ink-muted">Illustrative example. Individual results vary.</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  const items = [
    { k: "Free", v: "No sign-up or membership fees" },
    { k: "M-Pesa", v: "Withdraw from KES 300" },
    { k: "Verified", v: "Real surveys from partner researchers" },
    { k: "Private", v: "Your data is never sold" },
  ];
  return (
    <section className="border-y border-border bg-surface">
      <div className="container-page grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
        {items.map((i) => (
          <div key={i.k} className="px-4 py-6">
            <div className="text-sm font-medium">{i.k}</div>
            <div className="mt-1 text-sm text-ink-muted">{i.v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      t: "Create your free account",
      d: "Sign up with your email and phone number. We verify each account to keep the platform genuine.",
    },
    {
      n: "02",
      t: "Complete surveys you qualify for",
      d: "We only send you research studies that match your profile — most take 5 to 15 minutes.",
    },
    {
      n: "03",
      t: "Withdraw to M-Pesa",
      d: "Once your balance reaches KES 300, request a payout. Transfers are processed within 48 hours.",
    },
  ];
  return (
    <section className="container-page py-20 md:py-28">
      <div className="grid md:grid-cols-[1fr_1.4fr] gap-10 md:gap-16">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-brand">How it works</div>
          <h2 className="mt-3 font-display text-4xl leading-tight">Three simple steps. No surprises.</h2>
          <p className="mt-4 text-ink-muted">
            We keep things transparent so you know exactly what you're doing, what you're
            earning, and where your data goes.
          </p>
          <Link to="/how-it-works" className="btn-ghost mt-6">Read the full guide</Link>
        </div>
        <ol className="space-y-6">
          {steps.map((s) => (
            <li key={s.n} className="flex gap-5 rounded-2xl border border-border bg-surface p-6">
              <div className="font-display text-3xl text-brand">{s.n}</div>
              <div>
                <div className="font-medium">{s.t}</div>
                <p className="mt-1 text-sm text-ink-muted leading-relaxed">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function WhatYouDo() {
  const items = [
    { t: "Consumer surveys", d: "Share your opinions on products, services and brands operating in Kenya." },
    { t: "Product testing", d: "Occasionally test new apps or product concepts and give structured feedback." },
    { t: "Short online tasks", d: "Simple categorisation, review moderation and image-labelling assignments." },
    { t: "Panel studies", d: "Longer paid interviews with our research partners (fully optional)." },
  ];
  return (
    <section className="border-y border-border bg-surface-alt/60">
      <div className="container-page py-20">
        <h2 className="font-display text-3xl md:text-4xl max-w-xl">What you'll actually be doing</h2>
        <p className="mt-3 text-ink-muted max-w-2xl">
          {SITE_NAME} is not a lottery, gambling site, or crypto scheme. You earn small,
          predictable rewards for genuine market-research work.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((i) => (
            <div key={i.t} className="rounded-2xl bg-surface border border-border p-6">
              <div className="h-9 w-9 rounded-full bg-brand-soft text-brand flex items-center justify-center font-display">•</div>
              <div className="mt-4 font-medium">{i.t}</div>
              <p className="mt-1 text-sm text-ink-muted leading-relaxed">{i.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Transparency() {
  return (
    <section className="container-page py-20">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-brand">Honest expectations</div>
          <h2 className="mt-3 font-display text-4xl leading-tight">We'd rather under-promise.</h2>
        </div>
        <div className="space-y-6 text-[15px] leading-relaxed text-ink-muted">
          <p>
            Most active {SITE_NAME} members earn between <strong className="text-foreground">KES 500 and KES 3,500 per month</strong>,
            depending on how many surveys they qualify for and complete.
          </p>
          <p>
            {SITE_NAME} is a source of extra income — not a replacement for a job. Anyone
            promising guaranteed daily payouts, referral bonuses that sound too good to be
            true, or asking for money to "unlock" earnings is not us.
          </p>
          <p>
            If you ever see suspicious activity or a fake {SITE_NAME} account, please{" "}
            <Link to="/contact" className="text-brand underline underline-offset-2">report it here</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const t = [
    { q: `I use ${SITE_NAME} in the evenings after class. It covers my bundles and a bit more.`, a: "Wanjiku, Nairobi" },
    { q: "Payouts hit my M-Pesa fast, and support actually replies. Feels professional.", a: "Kevin, Nakuru" },
    { q: "The surveys are short and clear. I know exactly how much I earn before I start.", a: "Achieng', Kisumu" },
  ];
  return (
    <section className="border-y border-border bg-surface">
      <div className="container-page py-20">
        <h2 className="font-display text-3xl md:text-4xl max-w-xl">What members say</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {t.map((x, i) => (
            <figure key={i} className="rounded-2xl border border-border p-6 bg-surface-alt/50">
              <blockquote className="font-display text-lg leading-snug">"{x.q}"</blockquote>
              <figcaption className="mt-4 text-sm text-ink-muted">— {x.a}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-xs text-ink-muted">Names shortened for privacy. Reviews reflect individual experience.</p>
      </div>
    </section>
  );
}

function FAQPreview() {
  const items = [
    { q: `Is ${SITE_NAME} free to join?`, a: "Yes. You will never be asked to pay to sign up, register, or unlock earnings." },
    { q: "How do I get paid?", a: "Withdrawals go directly to the M-Pesa number linked to your verified account, once you reach the KES 300 minimum." },
    { q: "Is my personal data safe?", a: "We only use your data to match you with relevant surveys. We do not sell your personal information. See our privacy policy for details." },
    { q: "How much can I realistically earn?", a: "Most active members earn KES 500–3,500 per month. Earnings depend on the surveys you qualify for." },
  ];
  return (
    <section className="container-page py-20">
      <div className="grid md:grid-cols-[1fr_1.4fr] gap-10">
        <div>
          <h2 className="font-display text-3xl md:text-4xl">Frequently asked</h2>
          <p className="mt-3 text-ink-muted">Straight answers. No fine-print games.</p>
          <Link to="/faq" className="btn-ghost mt-6">Read all FAQs</Link>
        </div>
        <div className="divide-y divide-border rounded-2xl border border-border bg-surface">
          {items.map((i) => (
            <details key={i.q} className="group p-6">
              <summary className="cursor-pointer list-none flex items-center justify-between font-medium">
                {i.q}
                <span className="text-brand transition-transform group-open:rotate-45 text-xl leading-none">+</span>
              </summary>
              <p className="mt-3 text-sm text-ink-muted leading-relaxed">{i.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="container-page pb-20">
      <div className="rounded-3xl bg-brand text-brand-foreground p-10 md:p-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.08]" style={{
          backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }} />
        <div className="relative max-w-xl">
          <h2 className="font-display text-4xl md:text-5xl leading-tight">Ready to give it a try?</h2>
          <p className="mt-4 opacity-90">
            It's free, takes about two minutes to sign up, and there's no obligation to
            complete any survey. Come and see.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={SIGNUP_URL} className="btn-ghost !bg-white !text-brand !border-transparent">Start now</a>
            <Link to="/faq" className="btn-ghost !border-white/40 !text-white">Read the FAQ first</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
