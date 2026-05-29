"use client";
import Link from "next/link";
import { ProductCard } from "@/components/shop/ProductCard";
import { MOCK_PRODUCTS } from "@/lib/products";

export function FeaturedProducts() {
  const featured = MOCK_PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const all = featured.length < 4 ? MOCK_PRODUCTS.slice(0, 4) : featured;

  return (
    <section className="max-w-[1400px] mx-auto px-6 py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-3xl font-black text-[#111] tracking-tight">Mais Vendidos</h2>
          <p className="text-[#757575] text-sm mt-1">Os favoritos da temporada</p>
        </div>
        <Link href="/loja" className="text-sm font-bold text-[#111] hover:text-[#757575] transition-colors underline underline-offset-4">
          Ver todos
        </Link>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {all.map((product) => (
          <ProductCard key={product.id} product={product as any} />
        ))}
      </div>
    </section>
  );
}
