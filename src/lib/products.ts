import { CategorySlug } from "./categories";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  badge?: "Yangi" | "Chegirma" | "Hit";
  rating: number;
  href: string;
  category: CategorySlug;
};

export const products: Product[] = [
  {
    id: "j9-plus",
    name: "Roomba j9+",
    description: "Avtomatik chiqindi yig‘uvchi stansiyasi bilan.",
    price: 14990000,
    image: "/products/roomba-j9.jpg",
    badge: "Yangi",
    rating: 4.8,
    href: "/robo/roomba-j9",
    category: "chassis",
  },
  {
    id: "braava-m6",
    name: "Braava jet m6",
    description: "Derazalar va silliq polni tozalash uchun.",
    price: 6490000,
    oldPrice: 7490000,
    image: "/products/braava-m6.jpg",
    badge: "Chegirma",
    rating: 4.6,
    href: "/robo/braava-m6",
    category: "chassis",
  },
  {
    id: "i7",
    name: "Roomba i7",
    description: "Aqlli xaritalash va xonalarga bo‘lib tozalash.",
    price: 9990000,
    image: "/products/roomba-i7.jpg",
    badge: "Hit",
    rating: 4.7,
    href: "/robo/roomba-i7",
    category: "motors",
  },
  {
    id: "s9",
    name: "Roomba s9+",
    description: "Kuchli so‘rish va ko‘p qavatli uy uchun.",
    price: 12490000,
    image: "/products/roomba-s9.jpg",
    rating: 4.5,
    href: "/robo/roomba-s9",
    category: "motors",
  },
];
