import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useState } from "react";
import { EMAIL, SIGNUP_URL, SITE_LEGAL_NAME, SITE_NAME } from "@/lib/site";

const nav = [
  { to: "/", label: "Home" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand text-brand-foreground font-display text-lg">s</span>
          <span className="font-display text-xl">{SITE_NAME}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm text-ink-muted">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="hover:text-foreground transition-colors"
              activeProps={{ className: "text-foreground" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <a href={SIGNUP_URL} className="btn-ghost text-sm">Sign in</a>
          <a href={SIGNUP_URL} className="btn-primary hover:btn-primary-hover text-sm">Start now</a>
        </div>
        <button
          className="md:hidden inline-flex items-center justify-center rounded-full border border-border p-2"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container-page py-4 flex flex-col gap-3 text-sm">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-1">
                {n.label}
              </Link>
            ))}
            <a href={SIGNUP_URL} onClick={() => setOpen(false)} className="btn-primary hover:btn-primary-hover mt-2 self-start">Start now</a>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-surface-alt/60">
      <div className="container-page py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand text-brand-foreground font-display text-lg">s</span>
            <span className="font-display text-xl">{SITE_NAME}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-ink-muted">
            A Kenyan-owned online rewards platform. We pay verified members for
            completing genuine market-research surveys and small online tasks.
          </p>
          <p className="mt-4 text-xs text-ink-muted">
            {SITE_LEGAL_NAME} · Registered in Nairobi, Kenya<br />
            Westlands Office Park, Waiyaki Way, Nairobi
          </p>
        </div>
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-ink-muted">Company</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-brand">About us</Link></li>
            <li><Link to="/how-it-works" className="hover:text-brand">How it works</Link></li>
            <li><Link to="/faq" className="hover:text-brand">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-brand">Contact</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-ink-muted">Legal</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/privacy" className="hover:text-brand">Privacy policy</Link></li>
            <li><Link to="/terms" className="hover:text-brand">Terms of service</Link></li>
            <li><Link to="/cookies" className="hover:text-brand">Cookie policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 text-xs text-ink-muted">
          <div>© {new Date().getFullYear()} {SITE_LEGAL_NAME} All rights reserved.</div>
          <div>Payments processed via M-Pesa (Safaricom PLC).</div>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHero({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="border-b border-border bg-surface-alt/50">
      <div className="container-page py-16 md:py-24 max-w-3xl">
        {eyebrow && <div className="text-xs uppercase tracking-[0.2em] text-brand mb-4">{eyebrow}</div>}
        <h1 className="font-display text-4xl md:text-5xl leading-[1.05]">{title}</h1>
        {subtitle && <p className="mt-5 text-lg text-ink-muted leading-relaxed">{subtitle}</p>}
      </div>
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="container-page py-14 max-w-3xl">
      <div className="prose-custom space-y-6 text-[15px] leading-relaxed text-foreground [&_h2]:font-display [&_h2]:text-2xl [&_h2]:mt-10 [&_h2]:mb-3 [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:text-ink-muted [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ul]:text-ink-muted [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-2 [&_strong]:text-foreground">
        {children}
      </div>
    </div>
  );
}
