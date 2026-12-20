export const categories = [
  {
    slug: "robot-kits",
    name: "Robot to‘plamlari",
    description: "Noldan yig‘ib chiqish uchun tayyor robot to‘plamlari",
    icon: "🤖",
  },
  {
    slug: "controllers",
    name: "Kontrollerlar",
    description: "Arduino, ESP32, Raspberry Pi va boshqa mikrokontrollerlar",
    icon: "🧠",
  },
  {
    slug: "sensors",
    name: "Sensorlar",
    description: "Masofa, harakat, harorat va kamera sensorlari",
    icon: "📡",
  },
  {
    slug: "motors",
    name: "Motorlar va servolar",
    description: "DC, servo, shagovoy motorlar va drayverlar",
    icon: "⚙️",
  },
  {
    slug: "chassis",
    name: "Shassi va mexanika",
    description: "G‘ildiraklar, platformalar, qo‘llar va mexanik qismlar",
    icon: "🛞",
  },
  {
    slug: "education",
    name: "Ta’lim robotlari",
    description: "Maktab va kurslar uchun o‘quv robotlari",
    icon: "🎓",
  },
  {
    slug: "tools",
    name: "Asboblar",
    description: "Lehim, multimetr, simlar va yig‘ish uchun asboblar",
    icon: "🔧",
  },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
