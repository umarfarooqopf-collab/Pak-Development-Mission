"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Img } from "./ui";

type Item = { id: number; image: string; caption: string };

/**
 * Photo grid with a full-screen viewer. "mosaic" shows one large photo and four
 * small ones (homepage); "grid" shows every photo (Gallery page).
 */
export function GalleryGrid({ items, variant = "grid" }: { items: Item[]; variant?: "mosaic" | "grid" }) {
  const [open, setOpen] = useState<number | null>(null);
  const shown = variant === "mosaic" ? items.slice(0, 5) : items;

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? null : (i + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close, step]);

  const alt = (item: Item) => item.caption || "Photo from Pak Development Mission's work";

  return (
    <>
      <ul
        className={
          variant === "mosaic"
            ? "grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-3 md:gap-4 md:h-[30rem]"
            : "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
        }
      >
        {shown.map((item, i) => (
          <li
            key={item.id}
            className={`relative overflow-hidden rounded-2xl bg-gray-100 ${
              variant === "mosaic" ? (i === 0 ? "col-span-2 md:row-span-2 h-64 md:h-auto" : "h-36 md:h-auto") : "aspect-[4/3]"
            }`}
          >
            <button type="button" onClick={() => setOpen(i)} className="group absolute inset-0 w-full h-full focus-visible:outline-4 focus-visible:outline-pdm-green" aria-label={`Open photo: ${alt(item)}`}>
              <Img
                src={item.image}
                alt={alt(item)}
                fill
                sizes={variant === "mosaic" && i === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {item.caption && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent text-white text-xs md:text-sm text-left p-3 pt-8 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  {item.caption}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      {open !== null && shown[open] && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex flex-col" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
          <div className="flex justify-between items-center p-4 text-white text-sm">
            <span>
              {open + 1} / {shown.length}
            </span>
            <button type="button" onClick={close} className="p-2 rounded-full hover:bg-white/10" aria-label="Close" autoFocus>
              <X size={28} />
            </button>
          </div>
          <div className="relative flex-grow mx-2 md:mx-16" onClick={(e) => e.stopPropagation()}>
            <Img src={shown[open].image} alt={alt(shown[open])} fill sizes="100vw" className="object-contain" />
          </div>
          {shown[open].caption && <p className="text-center text-white/90 p-4">{shown[open].caption}</p>}
          {shown.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white"
                aria-label="Previous photo"
              >
                <ChevronLeft size={28} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white"
                aria-label="Next photo"
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
