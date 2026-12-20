import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ZoomIn } from "lucide-react";
import ScreenshotZoom from "@/components/ScreenshotZoom";

export default function HarnessCaseCard({
  href, src, alt, title, description, label, heading: Heading = "h3",
}: {
  href: string;
  src: string;
  alt: string;
  title: string;
  description: string;
  label?: string;
  heading?: "h2" | "h3";
}) {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-secondary-dark/70">
      <ScreenshotZoom src={src} alt={alt} label={title} className="group relative block aspect-[16/9] bg-[#ecf1f6]">
        <Image src={src} alt={alt} fill unoptimized sizes="(min-width: 1024px) 392px, (min-width: 768px) 48vw, 94vw" className="object-contain object-top" />
        <span className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-lg bg-black/80 text-white group-hover:bg-black" aria-hidden="true">
          <ZoomIn size={18} />
        </span>
      </ScreenshotZoom>
      <Link href={href} className="group flex flex-1 items-start justify-between gap-3 p-5 transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white">
        <div>
          {label && <p className="mb-2 text-xs font-semibold text-text-muted">{label}</p>}
          <Heading className="font-semibold text-text-light">{title}</Heading>
          <p className="mt-2 text-sm leading-relaxed text-text-muted">{description}</p>
        </div>
        <ArrowUpRight size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-text-muted transition-colors group-hover:text-text-light" />
      </Link>
    </article>
  );
}
