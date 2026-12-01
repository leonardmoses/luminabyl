import ProductGallery from "@/components/ProductGallery";
import { formatPrice, formatStock } from "@/lib/products";

// "Order" opens an email to the owner. Later: link to the product page and
// replace it with a working "Add to cart".
export default function ProductCard({ name, tagline, description, price, stock, images, tone }) {
  const stockLabel = formatStock(stock);

  return (
    <article className="group flex flex-col">
      <ProductGallery name={name} images={images} tone={tone} />
      <div className="mt-6 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-gold-dark">{tagline}</p>
        <h4 className="mt-2 font-display text-3xl">{name}</h4>
        {description && (
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
        <p className="mt-4 font-display text-xl italic text-foreground">{formatPrice(price)}</p>
        {stockLabel && <p className="mt-1 text-sm font-medium text-gold-dark">{stockLabel}</p>}
        <a
          href={`mailto:customer.care.luminabyl@gmail.com?subject=${encodeURIComponent(`Order: ${name}`)}`}
          aria-label={`Order ${name} by email`}
          className="mt-5 inline-block rounded-full bg-accent px-7 py-3 text-sm tracking-wide text-accent-foreground transition hover:bg-accent/90"
        >
          Order
        </a>
      </div>
    </article>
  );
}
