"use client";
import Link from "next/link";
import { CATEGORIES } from "@/lib/products";

const categoryImages: Record<string, string> = {
  camisetas: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80",
  moletons: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&q=80",
  tenis: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
  jaquetas: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80",
  acessorios: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
  calcas: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&q=80",
};

export function CategoriesSection() {
  return (
    <section className="bg-[#f5f5f5] py-16">
      <div className="max-w-[1400px] mx-auto px-6">
        <h2 className="text-3xl font-black text-[#111] tracking-tight mb-8">Comprar por Categoria</h2>
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
          {CATEGORIES.map((cat) => (
            <Link key={cat.id} href={`/loja?categoria=${cat.slug}`} className="group flex flex-col items-center gap-3">
              <div className="w-full aspect-square rounded-full overflow-hidden bg-white ring-2 ring-transparent group-hover:ring-[#111] transition-all">
                <img
                  src={categoryImages[cat.slug] || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80"}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <span className="text-xs font-bold text-[#111] text-center">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
