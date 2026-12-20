import { Metadata } from "next";

import "./globals.css";

import logo from "../assets/logo.jpg";
import Navbar from "@/layouts/NavBar";
import Footer from "@/layouts/Footer";

import { CartProvider } from "@/lib/cart-context";
import FloatingSupport from "@/components/FloatingSupport";

export const metadata: Metadata = {
  title: "iRobot",
  description: "iRobot shop",
  icons: {
    icon: logo.src,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body className="flex min-h-dvh flex-col bg-neutral-50 antialiased">
        <CartProvider>
          <Navbar />
          {/* Kontent har doim qolgan joyni egallaydi, footer pastda qoladi */}
          <div className="flex flex-1 flex-col">{children}</div>
          <Footer />
          <FloatingSupport />
        </CartProvider>
      </body>
    </html>
  );
}
