import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/shared/Providers";
import { Navbar } from "@/components/shared/Navbar";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Toaster } from "@/components/ui/Toaster";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { Footer } from "@/components/shared/Footer";

export const metadata: Metadata = {
  title: { default: "ZEPHOR — Beyond Ordinary", template: "%s | ZEPHOR" },
  description: "Streetwear premium e futurista. Roupas, tênis e acessórios exclusivos para quem vive além do ordinário.",
  keywords: ["zephor", "streetwear", "moda premium", "tênis", "roupas", "acessórios"],
  openGraph: {
    title: "ZEPHOR — Beyond Ordinary",
    description: "Streetwear premium e futurista. Wear the Future.",
    locale: "pt_BR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppButton />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
