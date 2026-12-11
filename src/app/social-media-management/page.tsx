import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { plans } from "@/lib/pricing";
import { socialMeta } from "@/lib/seo";

const title = "Social Media Management for Small Business";
const description =
  "Social media management for small businesses from $450 a month. 12 custom posts, a content calendar, community replies and monthly reports.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/social-media-management" },
  ...socialMeta(title, description),
};

export default function SocialMediaManagementPage() {
  return (
    <ServicePage
      path="/social-media-management"
      serviceName="Social Media Management"
      headline="Social media management that"
      highlight="keeps your business active."
      intro="Posting consistently is hard when you are running a business. We plan the content, create the posts and reply to your community, so your accounts stay active and your customers stay engaged."
      includesTitle="What you get each month"
      includes={[
        "12 custom posts with captions and hashtags",
        "A content calendar planned in advance, so you always know what is coming",
        "Replies and engagement with your community",
        "A monthly performance summary",
      ]}
      plansTitle="Social media plan"
      plans={plans.filter((p) => p.id === "social")}
      whatsappMessage="Hi! I'd like to talk about social media management for my business."
      related={{ href: "/website-design", label: "website design" }}
    />
  );
}
