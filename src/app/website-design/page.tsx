import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { plans } from "@/lib/pricing";
import { socialMeta } from "@/lib/seo";

const title = "Website Design for Small Businesses";
const description =
  "Fast, mobile-friendly websites for small businesses from $450. One-page and 5-page sites with SEO setup, delivered in 1 to 2 weeks.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/website-design" },
  ...socialMeta(title, description),
};

export default function WebsiteDesignPage() {
  return (
    <ServicePage
      path="/website-design"
      serviceName="Website Design"
      headline="Website design for small businesses,"
      highlight="built to bring you customers."
      intro="Your website is where people decide whether to contact you. We build fast, mobile-friendly sites with a clear call to action, so visitors know what you offer and how to reach you."
      includesTitle="What you get"
      includes={[
        "A custom, mobile-friendly design that loads fast",
        "A clear call to action and an easy way to contact you, by WhatsApp or email",
        "Basic SEO setup: page titles, descriptions and Google indexing",
        "Google Business Profile guidance on the Business plan",
        "Delivery in about 1 to 2 weeks, depending on the plan",
      ]}
      plansTitle="Website plans"
      plans={plans.filter((p) => p.id === "launch" || p.id === "business")}
      whatsappMessage="Hi! I'd like to talk about a website for my business."
      related={{ href: "/social-media-management", label: "social media management" }}
      sections={[
        {
          title: "Why your website matters for getting customers",
          paragraphs: [
            "When someone hears about your business, they usually look it up online before they get in touch. A website that loads quickly, reads clearly and works on a phone makes that first impression easy, and a clear call to action tells visitors exactly what to do next.",
            "Many people browse on their phones, so we design every site to work well on small screens first and scale up from there.",
          ],
        },
        {
          title: "A small business website built to be found on Google",
          paragraphs: [
            "A good-looking site only helps if people can find it. Every plan includes basic SEO setup: a clear title and description for each page, so search engines understand what you offer, plus help getting your pages indexed by Google.",
            "On the Business plan we also guide you through setting up your Google Business Profile. SEO takes time, and nobody can honestly promise a ranking, but starting with a sound foundation gives your site the best chance.",
          ],
        },
        {
          title: "Launch or Business: which website plan fits?",
          paragraphs: [
            "Launch is a one-page site from $450, delivered in about 1 week. It suits a business with one clear offer that needs a professional page, a contact form and a way for customers to reach you.",
            "Business is a site of up to 5 pages from $900, delivered in about 2 weeks. It gives you room for separate pages, such as your services, your story and your contact details, and adds lead capture with WhatsApp or email integration.",
          ],
        },
        {
          title: "Website design for clients in the US, UK, Ireland and Europe",
          paragraphs: [
            "Flowstate Media is based in South Africa and builds websites for small businesses in the US, UK, Ireland and Europe. We work online, mostly over WhatsApp, and reply to new enquiries with a clear scope and price within 48 hours.",
            "Prices are listed in USD. If you are based in South Africa, message us for rand pricing.",
          ],
        },
      ]}
      faqs={[
        {
          q: "How much does a small business website cost?",
          a: "A one-page Launch site starts from $450 and a Business site of up to 5 pages starts from $900. Prices are in USD, and we confirm the exact scope and price in your proposal.",
        },
        {
          q: "How long does it take to build a website?",
          a: "A Launch site is delivered in about 1 week and a Business site in about 2 weeks, depending on the plan.",
        },
        {
          q: "Will my website show up on Google?",
          a: "Every plan includes basic SEO setup and help getting your pages indexed by Google. How high you appear depends on many factors, such as competition and time, so we do not promise rankings.",
        },
        {
          q: "Do you work with businesses outside South Africa?",
          a: "Yes. We build websites for small businesses in the US, UK, Ireland and Europe, as well as in South Africa.",
        },
        {
          q: "How do I get started?",
          a: "Message us on WhatsApp or book a call and tell us about your business. We reply with a clear scope and price within 48 hours.",
        },
      ]}
    />
  );
}
