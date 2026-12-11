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
    />
  );
}
