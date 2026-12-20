import Link from "next/link";

type Category = {
  slug: string;
  name: string;
  icon: string;
};

type CategoryFilterProps = {
  categories: readonly Category[];
  activeSlug: string | null;
  counts: Record<string, number>;
  total: number;
};

export default function CategoryFilter({
  categories,
  activeSlug,
  counts,
  total,
}: CategoryFilterProps) {
  const chipBase =
    "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors";
  const chipActive = "border-neutral-900 bg-neutral-900 text-white";
  const chipIdle =
    "border-white/70 bg-white text-neutral-700 shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:text-black";

  return (
    <nav aria-label="Kategoriyalar" className="-mx-4 mb-8">
      <ul className="flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <li>
          <Link
            href="/robo"
            aria-current={activeSlug === null ? "page" : undefined}
            className={`${chipBase} ${activeSlug === null ? chipActive : chipIdle}`}
          >
            Hammasi
            <span className="text-xs opacity-70">{total}</span>
          </Link>
        </li>

        {categories.map((cat) => {
          const active = activeSlug === cat.slug;
          return (
            <li key={cat.slug}>
              <Link
                href={`/robo?category=${cat.slug}`}
                aria-current={active ? "page" : undefined}
                className={`${chipBase} ${active ? chipActive : chipIdle}`}
              >
                <span aria-hidden>{cat.icon}</span>
                {cat.name}
                <span className="text-xs opacity-70">
                  {counts[cat.slug] ?? 0}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
