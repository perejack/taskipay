import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site-layout";
import { useState } from "react";
import { EMAIL, SITE_LEGAL_NAME, SITE_NAME } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  component: Page,
  head: () => ({
    meta: [
      { title: `Contact ${SITE_NAME} — Support and enquiries` },
      { name: "description", content: `Reach the ${SITE_NAME} team by email or through the contact form. We reply Monday to Friday, 9am–5pm EAT.` },
      { property: "og:title", content: `Contact ${SITE_NAME}` },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

function Page() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Contact"
        title="Talk to a real person."
        subtitle={`For support, partnership enquiries, or to report a suspicious account impersonating ${SITE_NAME}.`}
      />
      <div className="container-page py-14 grid gap-12 md:grid-cols-[1fr_1.2fr] max-w-5xl">
        <div className="space-y-6 text-sm">
          <div>
            <div className="text-xs uppercase tracking-widest text-ink-muted">Support</div>
            <a href={`mailto:${EMAIL.support}`} className="mt-1 block font-display text-2xl text-brand">{EMAIL.support}</a>
            <p className="text-ink-muted mt-1">Mon–Fri, 9am–5pm EAT</p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-ink-muted">General</div>
            <a href={`mailto:${EMAIL.hello}`} className="mt-1 block font-display text-xl">{EMAIL.hello}</a>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-ink-muted">Office</div>
            <p className="mt-1">
              {SITE_LEGAL_NAME}<br />
              Westlands Office Park<br />
              Waiyaki Way, Nairobi, Kenya
            </p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-ink-muted">Report abuse</div>
            <p className="mt-1 text-ink-muted">
              Seen a fake {SITE_NAME} account, WhatsApp group, or Telegram channel? Please
              email <a href={`mailto:${EMAIL.abuse}`} className="text-brand underline">{EMAIL.abuse}</a> with a screenshot.
            </p>
          </div>
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="rounded-2xl border border-border bg-surface p-6 md:p-8 space-y-4"
        >
          <div>
            <label className="text-sm font-medium">Your name</label>
            <input required className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand" />
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <input required type="email" className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand" />
          </div>
          <div>
            <label className="text-sm font-medium">How can we help?</label>
            <textarea required rows={5} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand resize-none" />
          </div>
          <label className="flex items-start gap-2 text-xs text-ink-muted">
            <input type="checkbox" required className="mt-0.5" />
            <span>I've read the <a className="text-brand underline" href="/privacy">privacy policy</a> and understand my message will be used only to reply to me.</span>
          </label>
          <button type="submit" className="btn-primary hover:btn-primary-hover w-full sm:w-auto">
            {sent ? "Thanks — we'll be in touch" : "Send message"}
          </button>
        </form>
      </div>
    </SiteLayout>
  );
}
