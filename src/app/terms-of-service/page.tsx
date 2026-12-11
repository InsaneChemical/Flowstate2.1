import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { whatsappHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of the Flowstate Media website and our website design and social media management services.",
  alternates: {
    canonical: "/terms-of-service",
  },
};

const link = { color: "#06b6d4", textDecoration: "none" } as const;
const list = { paddingLeft: 20, display: "flex", flexDirection: "column", gap: 10 } as const;

const sections = [
  {
    heading: "Acceptance of Terms",
    body: (
      <p>
        By using this website or engaging Flowstate Media (&ldquo;we&rdquo;,
        &ldquo;us&rdquo;, or &ldquo;our&rdquo;) for any service, you agree to these
        Terms of Service. If you do not agree, please do not use our website or
        services. These terms apply to all visitors and clients.
      </p>
    ),
  },
  {
    heading: "Services",
    body: (
      <>
        <p style={{ marginBottom: 16 }}>
          Flowstate Media provides digital services for small businesses, including:
        </p>
        <ul style={list}>
          <li>Website design and development</li>
          <li>Social media management and content creation</li>
          <li>Community management, by agreement</li>
        </ul>
        <p style={{ marginTop: 16 }}>
          We are based in South Africa and work with clients internationally. The
          scope, deliverables, timeline and fees for any project are set out in a
          written proposal or agreement between us and the client. These terms
          supplement that proposal and do not replace it.
        </p>
      </>
    ),
  },
  {
    heading: "Pricing and Payment",
    body: (
      <>
        <p style={{ marginBottom: 16 }}>
          Prices shown on our website are starting prices in US dollars. They show
          what a typical project starts at and are not a binding quote. The final
          price is the one in your written proposal. If you are based in South
          Africa, you can ask us for pricing in rand.
        </p>
        <p>
          Invoices are due within the time stated on each invoice. We may pause
          or stop work on a project while an invoice is overdue. Fees exclude
          applicable taxes unless the proposal says otherwise. Monthly services
          such as social media management are billed monthly, with no lock-in
          contract, unless your proposal says something different.
        </p>
      </>
    ),
  },
  {
    heading: "Intellectual Property",
    body: (
      <p>
        Once you have paid in full, the custom design, code and content we create
        specifically for your project belong to you. We may show completed work in
        our portfolio unless you tell us in writing that you would rather we did
        not. Third-party assets, fonts, plugins and software used in a project are
        covered by their own licences, which you are responsible for keeping up
        after the project ends.
      </p>
    ),
  },
  {
    heading: "Client Responsibilities",
    body: (
      <>
        <p style={{ marginBottom: 16 }}>
          So that we can deliver on time and to a good standard, you agree to:
        </p>
        <ul style={list}>
          <li>Give us accurate, complete and timely information and materials.</li>
          <li>Name one point of contact who can approve decisions.</li>
          <li>Review our work and give feedback within the agreed time.</li>
          <li>Make sure the content you give us does not infringe anyone else&rsquo;s rights.</li>
        </ul>
        <p style={{ marginTop: 16 }}>
          Delays caused by late content, approvals or feedback may move the
          timeline. We are not responsible for delays caused by the client.
        </p>
      </>
    ),
  },
  {
    heading: "Social Media Accounts",
    body: (
      <p>
        For social media management, you remain the owner of your accounts. You
        are responsible for giving us the access we need and for keeping your
        account details secure. Platforms such as Instagram, Facebook and TikTok
        change their rules and features without notice. We cannot guarantee
        results such as follower counts, reach or sales.
      </p>
    ),
  },
  {
    heading: "Revisions and Scope Changes",
    body: (
      <p>
        Each proposal states how many revision rounds are included. Requests
        outside the agreed scope, such as a major change of direction or extra
        features, are quoted separately. We will tell you before we do any extra
        work.
      </p>
    ),
  },
  {
    heading: "Limitation of Liability",
    body: (
      <p>
        To the fullest extent the law allows, Flowstate Media is not liable for
        indirect, incidental or consequential losses arising from your use of our
        services or website, including loss of profits, loss of data or business
        interruption. Our total liability for any engagement will not exceed the
        fees you paid for the specific service that gave rise to the claim.
      </p>
    ),
  },
  {
    heading: "Confidentiality",
    body: (
      <p>
        Both sides agree to keep confidential any private or sensitive
        information shared during an engagement and not to share it with others
        without written consent. This lasts for two years after the engagement
        ends.
      </p>
    ),
  },
  {
    heading: "Termination",
    body: (
      <p>
        Either side may end an engagement by giving written notice, as set out in
        the proposal or agreement. On termination, you pay for the work completed
        up to that date, and we hand over completed work that has been paid for.
      </p>
    ),
  },
  {
    heading: "Website Use",
    body: (
      <p>
        You may not use this website for anything unlawful or in a way that could
        damage or disrupt it. You may not try to get unauthorised access to any
        part of the website or its systems. We may restrict access to the website
        at any time without notice.
      </p>
    ),
  },
  {
    heading: "Changes to These Terms",
    body: (
      <p>
        We may update these terms at any time. The latest version is always on this
        page and is dated by the &ldquo;Last updated&rdquo; line. Continuing to use
        our website or services after a change means you accept the updated terms.
        Changes do not alter a signed or agreed proposal for work already underway.
      </p>
    ),
  },
  {
    heading: "Governing Law",
    body: (
      <>
        <p style={{ marginBottom: 16 }}>
          These terms are governed by the laws of South Africa, and disputes fall
          under the jurisdiction of the South African courts.
        </p>
        <p>
          Clients outside South Africa accept South African law as the governing
          law of the engagement. Where mandatory consumer protection or data
          privacy laws in your country cannot be excluded by contract, they still
          apply to the extent the law requires. If you have questions about how
          this affects you, please ask us before you engage us. See also our{" "}
          <Link href="/privacy-policy" style={link}>
            Privacy Policy
          </Link>
          .
        </p>
      </>
    ),
  },
  {
    heading: "Contact Us",
    body: (
      <p>
        Questions about these terms? Message us on{" "}
        <a
          href={whatsappHref("Hi! I have a question about your terms of service.")}
          target="_blank"
          rel="noopener noreferrer"
          style={link}
        >
          WhatsApp
        </a>{" "}
        or email{" "}
        <a href="mailto:nuno@flowstatemedia.co.za" style={link}>
          nuno@flowstatemedia.co.za
        </a>
        .
      </p>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalLayout
      badge="Legal"
      title="Terms of Service"
      subtitle="Plain-language terms on how we work together, what you can expect from us, and what we need from you."
      lastUpdated="December 2026"
      sections={sections}
    />
  );
}
