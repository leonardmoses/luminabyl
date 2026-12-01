import Image from "next/image";
import { Ornament } from "@/components/Sparkle";

// Preview of upcoming soaps. Update or remove once the January soaps are for sale.
export default function SneakPeek() {
  return (
    <section id="coming-soon" className="scroll-mt-28 bg-sage-light">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold-dark">Sneak peek</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">
            Coming in <em>January</em>
          </h2>
          <Ornament className="mt-6" />
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-foreground/80">
            Here&apos;s a first look at the new soaps arriving in January.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-[5fr_2fr]">
          <div className="relative aspect-2/1 overflow-hidden rounded-3xl md:aspect-auto md:h-96">
            <Image
              src="/products/january-soaps-1.jpg"
              alt="Four upcoming soaps: honeycomb-textured tan, pink with hearts and flowers, blue and cream, and black and gray swirl"
              fill
              sizes="(min-width: 1152px) 48rem, (min-width: 768px) 70vw, 95vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-4/5 overflow-hidden rounded-3xl md:aspect-auto md:h-96">
            <Image
              src="/products/january-soaps-2.jpg"
              alt="Trays of freshly cut blue, pink and black soap bars"
              fill
              sizes="(min-width: 1152px) 20rem, (min-width: 768px) 30vw, 95vw"
              className="object-cover"
            />
          </div>
        </div>

        <p className="mx-auto mt-12 max-w-2xl text-center font-display text-2xl italic">
          And there&apos;s more to come: in addition to these, look for more soaps for
          Valentine&apos;s Day and spring!
        </p>
      </div>
    </section>
  );
}
