import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero, Prose } from "@/components/site-layout";
import { EMAIL, SITE_LEGAL_NAME, SITE_NAME } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  component: Page,
  head: () => ({
    meta: [
      { title: `Privacy policy — ${SITE_NAME}` },
      { name: "description", content: `How ${SITE_NAME} collects, uses and protects your personal data, in line with the Kenya Data Protection Act, 2019.` },
      { property: "og:title", content: `Privacy policy — ${SITE_NAME}` },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
});

function Page() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Legal" title="Privacy policy" subtitle="Last updated: 3 July 2026" />
      <Prose>
        <p>
          This policy explains what personal data {SITE_LEGAL_NAME} ("{SITE_NAME}",
          "we", "us") collects from you, how we use it, and the rights you have
          under the Kenya Data Protection Act, 2019. This page is maintained by
          {` ${SITE_LEGAL_NAME}`} and reflects our current practices.
        </p>

        <h2>1. Who we are</h2>
        <p>
          {SITE_LEGAL_NAME} is a private limited company registered in Nairobi,
          Kenya. Our registered office is Westlands Office Park, Waiyaki Way,
          Nairobi. You can reach our data team at <a href={`mailto:${EMAIL.privacy}`}>{EMAIL.privacy}</a>.
        </p>

        <h2>2. What we collect</h2>
        <ul>
          <li><strong>Account information</strong> — your name, email address, phone number, county of residence and age range.</li>
          <li><strong>Profile information</strong> — optional demographic answers used to match you with relevant surveys.</li>
          <li><strong>Payout information</strong> — the M-Pesa number linked to your account (which must be registered in your name).</li>
          <li><strong>Usage data</strong> — which surveys you complete, timestamps, and technical logs required to keep the service secure.</li>
        </ul>

        <h2>3. How we use it</h2>
        <ul>
          <li>To run your account and match you with research studies you qualify for.</li>
          <li>To pay you for completed surveys via M-Pesa.</li>
          <li>To detect fraud, spam and duplicate accounts.</li>
          <li>To respond to your support enquiries.</li>
        </ul>

        <h2>4. What we do NOT do</h2>
        <ul>
          <li>We do <strong>not</strong> sell your personal data.</li>
          <li>We do <strong>not</strong> share your identity with research partners — only anonymised, aggregated responses.</li>
          <li>We do <strong>not</strong> send unsolicited marketing to third parties on your behalf.</li>
        </ul>

        <h2>5. Cookies and analytics</h2>
        <p>
          We use a small number of cookies to keep you signed in and to measure
          aggregate site usage (for example, Google Analytics with IP-anonymisation
          enabled). You can control cookies via your browser settings. See our{" "}
          <a href="/cookies">cookie policy</a> for details.
        </p>

        <h2>6. Your rights</h2>
        <p>
          Under the Kenya Data Protection Act, 2019 you have the right to access,
          correct, or delete the personal data we hold about you, and to lodge a
          complaint with the Office of the Data Protection Commissioner. To
          exercise any of these rights, email <a href={`mailto:${EMAIL.privacy}`}>{EMAIL.privacy}</a>.
        </p>

        <h2>7. Security</h2>
        <p>
          We store personal data on encrypted infrastructure and restrict access to
          authorised staff only. No system is perfectly secure, so please choose a
          strong password and never share it.
        </p>

        <h2>8. Changes</h2>
        <p>
          We may update this policy from time to time. Material changes will be
          announced by email or on this page at least 14 days before they take
          effect.
        </p>
      </Prose>
    </SiteLayout>
  );
}
