import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero, Prose } from "@/components/site-layout";
import { EMAIL, SITE_LEGAL_NAME, SITE_NAME } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  component: Page,
  head: () => ({
    meta: [
      { title: `Terms of service — ${SITE_NAME}` },
      { name: "description", content: `The rules that govern your use of ${SITE_NAME}, including eligibility, payouts, prohibited conduct and account termination.` },
      { property: "og:title", content: `Terms of service — ${SITE_NAME}` },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
});

function Page() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Legal" title="Terms of service" subtitle="Last updated: 3 July 2026" />
      <Prose>
        <p>These terms form a binding agreement between you and {SITE_LEGAL_NAME}. Please read them before creating an account.</p>

        <h2>1. Eligibility</h2>
        <p>You must be at least 18 years old and a resident of Kenya with an M-Pesa number registered in your own legal name.</p>

        <h2>2. Your account</h2>
        <ul>
          <li>You may only create one account. Duplicate accounts will be suspended.</li>
          <li>You are responsible for keeping your password confidential.</li>
          <li>You must provide truthful information in your profile. Falsified profiles invalidate rewards.</li>
        </ul>

        <h2>3. Rewards and payouts</h2>
        <ul>
          <li>Each survey clearly states the reward and estimated time before you start.</li>
          <li>Rewards are credited to your {SITE_NAME} balance after validation by the relevant research partner.</li>
          <li>The minimum withdrawal is KES 300, sent to your linked M-Pesa number.</li>
          <li>We do not guarantee a minimum number of surveys or a minimum income.</li>
        </ul>

        <h2>4. Prohibited conduct</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Use bots, scripts, or automated tools to complete surveys.</li>
          <li>Submit random, dishonest, or copy-pasted answers.</li>
          <li>Use a VPN or false location data to access surveys.</li>
          <li>Attempt to resell, transfer, or trade your {SITE_NAME} account.</li>
        </ul>
        <p>Any of the above may result in immediate suspension and forfeiture of unpaid balances.</p>

        <h2>5. What {SITE_NAME} is not</h2>
        <p>
          {SITE_NAME} is not an employer, investment scheme, loan provider, lottery,
          gambling service, or cryptocurrency platform. Nothing on this website
          constitutes financial advice or a job offer.
        </p>

        <h2>6. Intellectual property</h2>
        <p>All content on this website, including the {SITE_NAME} name and logo, is the property of {SITE_LEGAL_NAME} and may not be reproduced without written permission.</p>

        <h2>7. Limitation of liability</h2>
        <p>To the extent permitted by Kenyan law, {SITE_LEGAL_NAME} is not liable for indirect or consequential losses arising from your use of the platform. Nothing in these terms limits liability for fraud or for anything that cannot legally be limited.</p>

        <h2>8. Termination</h2>
        <p>You can close your account at any time by emailing <a href={`mailto:${EMAIL.support}`}>{EMAIL.support}</a>. We may suspend or close accounts that breach these terms or applicable law.</p>

        <h2>9. Governing law</h2>
        <p>These terms are governed by the laws of the Republic of Kenya. Disputes will be resolved in the courts of Nairobi.</p>

        <h2>10. Contact</h2>
        <p>Questions about these terms? Email <a href={`mailto:${EMAIL.legal}`}>{EMAIL.legal}</a>.</p>
      </Prose>
    </SiteLayout>
  );
}
