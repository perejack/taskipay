import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero, Prose } from "@/components/site-layout";
import { EMAIL, SITE_LEGAL_NAME, SITE_NAME } from "@/lib/site";

export const Route = createFileRoute("/about")({
  component: Page,
  head: () => ({
    meta: [
      { title: `About ${SITE_NAME} — Who we are` },
      { name: "description", content: `${SITE_LEGAL_NAME} is a Nairobi-based rewards platform connecting Kenyan members with market-research partners. Learn about our team and mission.` },
      { property: "og:title", content: `About ${SITE_NAME}` },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

function Page() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About us"
        title="Built in Nairobi, for Kenya."
        subtitle={`${SITE_LEGAL_NAME} is a small independent team building a fairer way for Kenyans to earn a little on the side through legitimate online research work.`}
      />
      <Prose>
        <h2>Who we are</h2>
        <p>
          {SITE_LEGAL_NAME} is a private limited company registered in Nairobi.
          We were founded in 2024 by a small team who wanted to bring the same
          rewards platforms available in Europe and North America to Kenya —
          without the exploitative tactics that often plague this industry.
        </p>

        <h2>What we do</h2>
        <p>
          We partner with vetted market-research firms who need real, verified
          consumer feedback from the Kenyan market. Members complete short
          studies through our platform, and we pay them a share of the research
          fee directly to M-Pesa.
        </p>

        <h2>Our principles</h2>
        <ul>
          <li><strong>No sign-up fees, ever.</strong> {SITE_NAME} is free to join and free to use.</li>
          <li><strong>Realistic earnings.</strong> We publish real average earnings, not cherry-picked numbers.</li>
          <li><strong>Data respect.</strong> We do not sell your personal data to third parties.</li>
          <li><strong>Human support.</strong> Emails to our support team are answered by real people, based in Kenya, during business hours.</li>
        </ul>

        <h2>Contact & registration</h2>
        <p>
          <strong>{SITE_LEGAL_NAME}</strong><br />
          Westlands Office Park, Waiyaki Way, Nairobi, Kenya<br />
          Email: <a href={`mailto:${EMAIL.hello}`}>{EMAIL.hello}</a><br />
          Support hours: Mon–Fri, 9am–5pm EAT
        </p>
      </Prose>
    </SiteLayout>
  );
}
