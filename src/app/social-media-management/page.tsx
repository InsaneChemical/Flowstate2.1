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
      sections={[
        {
          title: "Why consistent social media matters for a small business",
          paragraphs: [
            "Customers often look at a business's social accounts before they buy or get in touch. An account that goes quiet for weeks can look inactive, while regular posts show that your business is open and active.",
            "The hard part for most owners is finding the time. That is the part we take on.",
          ],
        },
        {
          title: "How our monthly social media management works",
          paragraphs: [
            "Each month we create 12 custom posts for your business, each with a caption and hashtags. We plan them in a content calendar in advance, so you always know what is coming.",
            "We also reply to comments and engage with your community, and send a monthly performance summary so you can see what happened over the month.",
          ],
        },
        {
          title: "Social media and your website work together",
          paragraphs: [
            "Social posts bring people to your business, and your website gives them somewhere to act, whether that is contacting you or asking for a quote. If you do not have a website yet, our website design service is the natural next step, and the links below take you to it and to the full pricing.",
          ],
        },
        {
          title: "Social media management for clients in the US, UK, Ireland and Europe",
          paragraphs: [
            "Flowstate Media is based in South Africa and manages social media for small businesses in the US, UK, Ireland and Europe. We reply to new enquiries with a clear scope and price within 48 hours.",
            "The plan is priced in USD from $450 a month. If you are based in South Africa, message us for rand pricing.",
          ],
        },
      ]}
      faqs={[
        {
          q: "How much does social media management cost?",
          a: "The Social Media Growth plan starts from $450 a month, in USD. We confirm the exact scope and price in your proposal.",
        },
        {
          q: "What is included each month?",
          a: "12 custom posts with captions and hashtags, a content calendar planned in advance, replies and engagement with your community, and a monthly performance summary.",
        },
        {
          q: "Do you reply to comments and messages from my followers?",
          a: "We handle community replies and engagement as part of the plan.",
        },
        {
          q: "Do you work with businesses outside South Africa?",
          a: "Yes. We manage social media for small businesses in the US, UK, Ireland and Europe, as well as in South Africa.",
        },
        {
          q: "How do I get started?",
          a: "Message us on WhatsApp or book a call and tell us about your business. We reply with a clear scope and price within 48 hours.",
        },
      ]}
    />
  );
}
