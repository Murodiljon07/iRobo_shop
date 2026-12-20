import ProductCard from "@/components/ProductCard";
import type { Product } from "@/lib/products";

export default function ProductGrid({
  title = "Mashhur mahsulotlar",
  products,
}: {
  title?: string;
  products: Product[];
}) {
  return (
    <section className="mx-auto max-w-5xl px-4 mt-12 md:mt-16 md:px-0 mb-12 md:mb-16">
      <div className="mb-6 flex items-end justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900 md:text-3xl">
          {title}
        </h2>
        <span className="text-sm text-neutral-500">
          {products.length} ta mahsulot
        </span>
      </div>

      {products.length === 0 ? (
        <p className="py-12 text-center text-neutral-500">
          Hozircha mahsulot yo‘q.
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
