"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useRef, type ReactNode } from "react";

export default function ScreenshotZoom({ src, alt, label, className, children }: {
  src: string;
  alt: string;
  label?: string;
  className: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-label={`Увеличить: ${label ?? alt}`}
        aria-haspopup="dialog"
        className={`${className} w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white`}
        onClick={() => dialog.current?.showModal()}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-label={label ?? alt}
        onClose={() => trigger.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="fixed inset-0 m-auto max-h-[96dvh] w-[96vw] max-w-[96vw] overflow-auto rounded-xl bg-primary-dark p-2 text-text-light backdrop:bg-black/80 sm:p-3"
      >
        <div className="flex items-center justify-between gap-3 px-1 pb-2">
          <p className="text-sm font-semibold sm:text-base">{label ?? alt}</p>
          <button
            type="button"
            autoFocus
            aria-label="Закрыть скриншот"
            className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            onClick={() => dialog.current?.close()}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <div className="relative h-[min(78dvh,60vw)] min-h-[30dvh] overflow-hidden rounded-md bg-[#ecf1f6]">
          <Image src={src} alt={alt} fill unoptimized sizes="96vw" className="object-contain" />
        </div>
      </dialog>
    </>
  );
}
