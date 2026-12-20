import NewsCarousel, { type NewsItem } from "@/components/NewsCarousel";
import ProductGrid from "@/components/ProductGrid";
import { products } from "@/lib/products";

const news: NewsItem[] = [
  {
    id: "1",
    title: "Yangi Roomba j9+ sotuvga chiqdi",
    text: "Avtomatik chiqindi yig‘uvchi stansiyasi bilan yangi avlod tozalagich.",
    image: "/news/roomba-j9.jpg",
    href: "/news/roomba-j9",
  },
  {
    id: "2",
    title: "Braava jet m6 bilan derazalarni tozalang",
    text: "Ikki rejimli tozalash va aqlli xaritalash endi O‘zbekistonda.",
    image: "/news/braava-m6.jpg",
    href: "/news/braava-m6",
  },
  {
    id: "3",
    title: "Chegirma haftaligi",
    text: "Tanlangan modellarga 20% gacha chegirma. Aksiya 31-dekabrgacha.",
    image: "/news/sale.jpg",
    href: "/news/sale",
  },
];

export default function HomePage() {
  return (
    <div className="px-4 py-6 mt-10 md:px-0 md:mt-20">
      <NewsCarousel items={news} interval={5000} />
      <ProductGrid products={products} />
    </div>
  );
}
