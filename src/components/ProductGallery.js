"use client";

import Image from "next/image";
import { useState } from "react";

const toneBg = {
  blush: "bg-blush-light",
  sage: "bg-sage-light",
};

// Arch-framed photo, with thumbnails when a product has several photos.
export default function ProductGallery({ name, images, tone }) {
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div>
      <div
        className={`relative aspect-4/5 overflow-hidden rounded-t-[999px] rounded-b-3xl ${toneBg[tone] ?? "bg-muted"} p-3`}
      >
        <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-2xl">
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            fill
            sizes="(min-width: 1152px) 22rem, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </div>
      {images.length > 1 && (
        <div className="mt-4 flex justify-center gap-3">
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1} of ${images.length} of ${name}`}
              aria-pressed={i === active}
              className={`relative h-14 w-14 overflow-hidden rounded-xl border-2 ${i === active ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"}`}
            >
              <Image src={image.src} alt="" fill sizes="56px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
