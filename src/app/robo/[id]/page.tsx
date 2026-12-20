import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import ProductDetailActions from "@/layouts/ProductDetailActions";
import { calcDiscount } from "@/lib/discount";
import { formatPrice } from "@/lib/format";
import { products } from "@/lib/products";
import { categories } from "@/lib/categories";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

const badgeStyles = {
  Yangi: "bg-emerald-500 text-white",
  Chegirma: "bg-rose-500 text-white",
  Hit: "bg-[#0071e3] text-white",
} as const;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) notFound();

  const category = categories.find((c) => c.slug === product.category);
  const discount = calcDiscount(product.oldPrice, product.price);

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-32 pt-24 md:pb-16 md:pt-20">
      {/* Yo'l: Robo / kategoriya / mahsulot */}
      <nav aria-label="Yo‘l" className="mb-6 text-sm text-neutral-500">
        <Link href="/robo" className="hover:text-[#0071e3]">
          Robo
        </Link>
        {category && (
          <>
            <span className="mx-2">/</span>
            <Link
              href={`/robo?category=${category.slug}`}
              className="hover:text-[#0071e3]"
            >
              {category.name}
            </Link>
          </>
        )}
        <span className="mx-2">/</span>
        <span className="text-neutral-900">{product.name}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        {/* Rasm */}
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/70 bg-neutral-100 shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />

          {product.badge && (
            <span
              className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${badgeStyles[product.badge]}`}
            >
              {product.badge}
            </span>
          )}

          {discount !== null && (
            <span className="absolute right-4 top-4 flex flex-col items-center rounded-xl bg-rose-500/90 px-2.5 py-1.5 leading-none text-white shadow-md backdrop-blur-sm">
              <span className="text-base font-bold">-{discount}%</span>
              <span className="mt-0.5 text-[9px] font-medium uppercase tracking-wider opacity-90">
                chegirma
              </span>
            </span>
          )}
        </div>

        {/* Ma'lumot */}
        <section className="flex flex-col gap-5">
          {category && (
            <p className="text-sm font-semibold uppercase tracking-widest text-[#0071e3]">
              {category.icon} {category.name}
            </p>
          )}

          <div className="flex items-start justify-between gap-4">
            <h1 className="text-2xl font-bold tracking-tight text-neutral-900 md:text-3xl">
              {product.name}
            </h1>
            <span
              className="shrink-0 text-sm text-neutral-500"
              aria-label={`Reyting ${product.rating}`}
            >
              ★ {product.rating}
            </span>
          </div>

          <p className="leading-relaxed text-neutral-600">
            {product.description}
          </p>

          <div className="flex flex-wrap items-baseline gap-3 rounded-3xl border border-white/70 bg-white p-5 shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
            <span className="text-3xl font-bold text-neutral-900">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice !== undefined && discount !== null && (
              <span className="text-base text-neutral-400 line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          <div className="mt-2">
            <ProductDetailActions product={product} />
          </div>

          <div className="grid grid-cols-3 gap-3 text-center text-xs text-neutral-600">
            <div className="rounded-2xl bg-white p-3 shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
              <p className="font-semibold text-neutral-900">1–2 kun</p>
              <p>Toshkent bo‘ylab</p>
            </div>
            <div className="rounded-2xl bg-white p-3 shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
              <p className="font-semibold text-neutral-900">Kafolat</p>
              <p>Rasmiy</p>
            </div>
            <div className="rounded-2xl bg-white p-3 shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
              <p className="font-semibold text-neutral-900">14 kun</p>
              <p>Qaytarish</p>
            </div>
          </div>
        </section>
      </div>

      {/* O'xshash mahsulotlar */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-xl font-bold text-neutral-900">
            Shu kategoriyadagi boshqa mahsulotlar
          </h2>
          <ProductGrid products={related} />
        </section>
      )}
    </main>
  );
}
