import type { Metadata } from "next";
import type { ArticleImage } from "@/articleAssets";

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
  image,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: ArticleImage;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Комплекс Медиа",
      images: [image ? { url: image.src, width: image.width, height: image.height, alt: image.alt } : { url: "/og-image.png", width: 1200, height: 630 }],
      locale: "ru_RU",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image?.src ?? "/og-image.png"],
    },
  };
}
