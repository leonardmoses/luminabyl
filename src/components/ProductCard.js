import ProductGallery from "@/components/ProductGallery";
import { formatPrice } from "@/lib/products";

// Later: link to the product page and a working "Add to cart".
export default function ProductCard({ name, tagline, description, price, images, tone }) {
  return (
    <article className="group flex flex-col">
      <ProductGallery name={name} images={images} tone={tone} />
      <div className="mt-6 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-gold-dark">{tagline}</p>
        <h4 className="mt-2 font-display text-3xl">{name}</h4>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
        <p className="mt-4 font-display text-xl italic text-foreground">{formatPrice(price)}</p>
        <button
          type="button"
          disabled
          className="mt-5 rounded-full bg-accent px-7 py-3 text-sm tracking-wide text-accent-foreground opacity-90 disabled:cursor-not-allowed"
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
