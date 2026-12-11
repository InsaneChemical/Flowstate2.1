export interface Plan {
  id: string;
  name: string;
  price: string;
  period?: string;
  badge?: string;
  features: string[];
  whatsappMessage: string;
}

export const plans: Plan[] = [
  {
    id: "launch",
    name: "Launch",
    price: "From $450",
    features: [
      "One-page site with custom, mobile-friendly design",
      "Clear call to action and contact form",
      "Basic SEO setup (titles, descriptions, Google indexing)",
      "Delivered in about 1 week",
    ],
    whatsappMessage:
      "Hi! I'm interested in the Launch website plan (From $450). Can we chat?",
  },
  {
    id: "business",
    name: "Business",
    price: "From $900",
    badge: "Most popular",
    features: [
      "Up to 5 pages with custom design and fast loading",
      "SEO setup and Google Business Profile guidance",
      "Lead capture form with WhatsApp or email integration",
      "Delivered in about 2 weeks",
    ],
    whatsappMessage:
      "Hi! I'm interested in the Business website plan (From $900). Can we chat?",
  },
  {
    id: "social",
    name: "Social Media Growth",
    price: "From $450",
    period: "/month",
    features: [
      "12 custom posts a month with captions and hashtags",
      "Content calendar planned in advance",
      "Community replies and engagement",
      "Monthly performance summary",
    ],
    whatsappMessage:
      "Hi! I'm interested in the Social Media Growth plan (From $450/month). Can we chat?",
  },
];
