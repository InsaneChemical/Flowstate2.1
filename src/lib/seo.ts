import type { Metadata } from "next";

/**
 * Social preview tags (Open Graph and Twitter) for a page.
 * A page-level openGraph replaces the layout's, so each page that sets its own
 * title and description passes them here to keep its link previews correct.
 */
export function socialMeta(title: string, description: string): Pick<Metadata, "openGraph" | "twitter"> {
  const fullTitle = `${title} | Flowstate Media`;
  return {
    openGraph: {
      type: "website",
      siteName: "Flowstate Media",
      title: fullTitle,
      description,
      locale: "en_US",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Flowstate Media: websites and social media that bring small businesses customers",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}
