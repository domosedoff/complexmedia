import Image from "next/image";
import type { ArticleImage } from "@/articleAssets";

export function ArticleCover({ image }: { image: ArticleImage }) {
  return <Image src={image.src} alt={image.alt} width={image.width} height={image.height} className="h-auto w-full rounded-xl border border-white/10" sizes="(max-width: 768px) 95vw, 960px" />;
}
