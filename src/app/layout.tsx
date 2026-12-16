import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PowderRun from "@/components/PowderRun";
import CartDrawer from "@/components/CartDrawer";
import { CartProvider } from "@/lib/cart";

export const metadata: Metadata = {
  title: "Powder Hound — Made for the Deep",
  description: "Mountain state of mind. Everyday attitude. Premium ski-inspired streetwear.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="grain antialiased">
        <CartProvider>
          <Navbar />
          <PowderRun />
          <CartDrawer />
          <main className="pt-[104px]">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
