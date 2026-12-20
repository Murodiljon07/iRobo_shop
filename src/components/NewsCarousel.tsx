"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type NewsItem = {
  id: string;
  title: string;
  text: string;
  image: string;
  href: string;
};

type Props = {
  items: NewsItem[];
  interval?: number; // millisekundda, standart 5000
};

export default function NewsCarousel({ items, interval = 5000 }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = items.length;

  // Avtomatik aylanish, sichqoncha ustida tursa yoki pauza bo'lsa to'xtaydi
  useEffect(() => {
    if (paused || total <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, interval);
    return () => clearInterval(id);
  }, [paused, total, interval]);

  if (total === 0) return null;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Yangiliklar"
      className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Slaydlar */}
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {items.map((item, i) => (
          <article
            key={item.id}
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${total}`}
            className="relative w-full shrink-0"
          >
            <Link href={item.href} className="group block">
              <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-8">
                  <h3 className="text-xl font-semibold md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 max-w-2xl text-sm text-white/85 md:text-base">
                    {item.text}
                  </p>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>

      {total > 1 && (
        <>
          {/* Oldinga / orqaga tugmalari (faqat katta ekranda) */}
          <button
            type="button"
            onClick={prev}
            aria-label="Oldingi yangilik"
            className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/70 text-neutral-900 backdrop-blur-md transition hover:bg-white md:grid"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Keyingi yangilik"
            className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/70 text-neutral-900 backdrop-blur-md transition hover:bg-white md:grid"
          >
            ›
          </button>

          {/* Nuqtalar */}
          <div className="absolute bottom-3 right-5 flex gap-1.5 md:bottom-5 md:right-8">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${i + 1}-yangilikka o'tish`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-6 bg-white"
                    : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
