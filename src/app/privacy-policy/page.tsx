import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { whatsappHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Flowstate Media collects, uses, and protects the information you share when you message us, book a call, or work with us.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const link = { color: "#06b6d4", textDecoration: "none" } as const;
const list = { paddingLeft: 20, display: "flex", flexDirection: "column", gap: 10 } as const;
const strong = { color: "#cbd5e1" } as const;

const sections = [
  {
    heading: "Who We Are",
    body: (
      <p>
        Flowstate Media (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is a
        digital agency that provides website design and social media management for
        small businesses. We are based in South Africa and work with clients in
        the United States, the United Kingdom, Ireland, Europe, and South Africa.
        This Privacy Policy explains how we collect, use, and protect personal
        information when you visit our website or work with us, wherever you are
        located.
      </p>
    ),
  },
  {
    heading: "Information We Collect",
    body: (
      <>
        <p style={{ marginBottom: 16 }}>
          We collect information only when you choose to give it to us. Our website
          has no sign-up, no accounts, and no contact form that stores your details.
          Depending on how you reach us, this may include:
        </p>
        <ul style={list}>
          <li>
            <strong style={strong}>Your WhatsApp details</strong>: your phone number
            and profile name, which we see when you message us on WhatsApp, plus
            the content of your messages.
          </li>
          <li>
            <strong style={strong}>Your email address and message</strong>: if you
            email us.
          </li>
          <li>
            <strong style={strong}>Booking details</strong>: your name, email address
            and any notes you add if you book a call through Calendly.
          </li>
          <li>
            <strong style={strong}>Project information</strong>: details about your
            business and project that you share so we can quote and deliver the work.
          </li>
        </ul>
        <p style={{ marginTop: 16 }}>
          Our plan builder asks three quick questions. Your answers stay in your
          browser and are only turned into a message if you tap the button to send
          it to us on WhatsApp. We do not receive them otherwise.
        </p>
        <p style={{ marginTop: 16 }}>
          We do not collect payment information through this website. If you pay
          us, payments are handled by the payment method or provider agreed in
          your proposal and are governed by that provider&rsquo;s own privacy policy.
        </p>
      </>
    ),
  },
  {
    heading: "How We Use Your Information",
    body: (
      <>
        <p style={{ marginBottom: 16 }}>We use the information you give us to:</p>
        <ul style={list}>
          <li>Reply to your message and answer your questions.</li>
          <li>Understand your needs and prepare a proposal.</li>
          <li>Communicate with you while we work together.</li>
          <li>Send invoices and keep the records we need to run our business.</li>
        </ul>
        <p style={{ marginTop: 16 }}>
          We will never sell, rent, or trade your personal information. We do not
          send marketing messages unless you ask for them or agree to them.
        </p>
      </>
    ),
  },
  {
    heading: "Third-Party Services",
    body: (
      <>
        <p style={{ marginBottom: 16 }}>
          To run the website and talk with you, we rely on a few outside services.
          They handle your information under their own privacy policies:
        </p>
        <ul style={list}>
          <li>
            <strong style={strong}>WhatsApp (Meta)</strong>: if you message us on
            WhatsApp, the conversation passes through WhatsApp.
          </li>
          <li>
            <strong style={strong}>
              <a href="https://calendly.com/privacy" target="_blank" rel="noopener noreferrer" style={link}>
                Calendly
              </a>
            </strong>
            : if you book a call, your booking details are processed by Calendly.
          </li>
          <li>
            <strong style={strong}>Vercel</strong>: our website is hosted on Vercel,
            which may keep standard server logs such as IP address and browser type
            for security and reliability.
          </li>
          <li>
            <strong style={strong}>Email provider</strong>: if you email us, your
            message is handled by our email service.
          </li>
        </ul>
        <p style={{ marginTop: 16 }}>
          Some of these services are based outside South Africa, the UK and the EU,
          so your information may be processed in other countries.
        </p>
      </>
    ),
  },
  {
    heading: "Cookies",
    body: (
      <p>
        We do not use advertising or cross-site tracking cookies on our own
        website. If you open the Calendly booking window, Calendly may set its own
        cookies, as described in its privacy policy. You can block or delete
        cookies in your browser settings.
      </p>
    ),
  },
  {
    heading: "Data Retention",
    body: (
      <p>
        We keep your information only as long as we need it for the purpose it was
        given: usually the length of our conversation and any project that follows.
        We may keep invoices and related records for as long as the law requires.
        If you ask us to delete your information, we will do so unless we are
        legally required to keep it.
      </p>
    ),
  },
  {
    heading: "Your Rights",
    body: (
      <>
        <p style={{ marginBottom: 16 }}>You can ask us to:</p>
        <ul style={list}>
          <li>Tell you what personal information we hold about you.</li>
          <li>Correct anything that is wrong.</li>
          <li>Delete your personal information, subject to any legal obligations.</li>
          <li>Stop sending you marketing messages, if you receive any.</li>
        </ul>
        <p style={{ marginTop: 16 }}>
          If you are in the European Union or the United Kingdom, you may also have
          rights under the GDPR or UK GDPR, including data portability and the right
          to complain to your local data protection authority. If you are in
          another place with its own privacy laws, such as South Africa&rsquo;s POPIA
          or certain US states, you may have similar rights. We honour these
          requests wherever you are based.
        </p>
        <p style={{ marginTop: 16 }}>
          To make a request, contact us using the details below. We will reply
          within a reasonable time.
        </p>
      </>
    ),
  },
  {
    heading: "Children",
    body: (
      <p>
        Our services are for businesses. We do not knowingly collect personal
        information from children.
      </p>
    ),
  },
  {
    heading: "Changes to This Policy",
    body: (
      <p>
        We may update this policy from time to time. The &ldquo;Last updated&rdquo;
        date at the top of this page shows the latest revision.
      </p>
    ),
  },
  {
    heading: "Contact Us",
    body: (
      <p>
        Questions about this policy or your information? Message us on{" "}
        <a
          href={whatsappHref("Hi! I have a question about your privacy policy.")}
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

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      badge="Legal"
      title="Privacy Policy"
      subtitle="Your information is used to help us work with you. We never sell it."
      lastUpdated="December 2026"
      sections={sections}
    />
  );
}
