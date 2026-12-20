import { Suspense } from "react";
import Link from "next/link";
import CategoryCards from "@/components/CategoryCards";
import ProductGrid from "@/components/ProductGrid";
import EmptyRobot from "@/components/EmptyRobot";
import { categories, getCategory } from "@/lib/categories";
import { products } from "@/lib/products";

export default function RoboPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <Suspense fallback={<RoboFallback />}>
      <RoboContent searchParams={searchParams} />
    </Suspense>
  );
}

async function RoboContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category: slug } = await searchParams;
  const active = slug ? getCategory(slug) : undefined;

  const counts = Object.fromEntries(
    categories.map((c) => [
      c.slug,
      products.filter((p) => p.category === c.slug).length,
    ]),
  );

  if (!active) {
    return (
      <main className="mx-auto w-full max-w-5xl px-4 pb-32 pt-24 md:pb-16 md:pt-20">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#0071e3]">
            Katalog
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl">
            Kategoriyalar
          </h1>
          <p className="mt-3 max-w-xl text-neutral-600">
            Robotexnikaning barcha yo‘nalishlari bo‘yicha mahsulotlarni ko‘ring.
          </p>
        </header>

        <CategoryCards categories={categories} counts={counts} />
      </main>
    );
  }

  const list = products.filter((p) => p.category === active.slug);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-32 pt-24 md:pb-16 md:pt-20">
      <nav aria-label="Yo‘l" className="mb-4 text-sm text-neutral-500">
        <Link href="/robo" className="hover:text-[#0071e3]">
          Kategoriyalar
        </Link>
        <span className="mx-2">/</span>
        <span className="text-neutral-900">{active.name}</span>
      </nav>

      <header className="mb-8 flex items-center gap-4">
        <span
          aria-hidden
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-neutral-100 text-2xl"
        >
          {active.icon}
        </span>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl">
            {active.name}
          </h1>
          <p className="mt-1 text-neutral-600">{active.description}</p>
        </div>
      </header>

      {list.length > 0 ? <ProductGrid products={list} /> : <EmptyRobot />}
    </main>
  );
}

function RoboFallback() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-32 pt-24 md:pb-16 md:pt-20">
      <p className="text-neutral-500">Yuklanmoqda...</p>
    </main>
  );
}
