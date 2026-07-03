import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero, Prose } from "@/components/site-layout";
import { EMAIL, SITE_NAME } from "@/lib/site";

export const Route = createFileRoute("/cookies")({
  component: Page,
  head: () => ({
    meta: [
      { title: `Cookie policy — ${SITE_NAME}` },
      { name: "description", content: `How ${SITE_NAME} uses cookies and similar technologies, and how you can control them.` },
      { property: "og:title", content: `Cookie policy — ${SITE_NAME}` },
      { property: "og:url", content: "/cookies" },
    ],
    links: [{ rel: "canonical", href: "/cookies" }],
  }),
});

function Page() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Legal" title="Cookie policy" subtitle="Last updated: 3 July 2026" />
      <Prose>
        <p>This page explains what cookies {SITE_NAME} uses and why.</p>

        <h2>What are cookies?</h2>
        <p>Cookies are small text files stored on your device by websites you visit. They help websites remember your preferences and understand how the site is used.</p>

        <h2>Cookies we use</h2>
        <ul>
          <li><strong>Essential cookies</strong> — keep you signed in and secure your session. These cannot be switched off.</li>
          <li><strong>Analytics cookies</strong> — help us understand aggregate site usage (for example, Google Analytics with IP-anonymisation). These are optional.</li>
          <li><strong>Preference cookies</strong> — remember your interface settings, such as language.</li>
        </ul>
        <p>We do <strong>not</strong> use cookies for cross-site advertising or profile-building beyond our own platform.</p>

        <h2>Managing cookies</h2>
        <p>You can accept or decline non-essential cookies from the banner shown on your first visit. You can also clear or block cookies via your browser settings. Please note that disabling essential cookies will prevent you from signing in.</p>

        <h2>Contact</h2>
        <p>Questions? Email <a href={`mailto:${EMAIL.privacy}`}>{EMAIL.privacy}</a>.</p>
      </Prose>
    </SiteLayout>
  );
}
