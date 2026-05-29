"use client";
import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, X, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import { MOCK_PRODUCTS, CATEGORIES } from "@/lib/products";
import { cn } from "@/lib/utils";

const PRICE_RANGES = [
  { label: "Até R$150", min: 0, max: 150 },
  { label: "R$150 – R$300", min: 150, max: 300 },
  { label: "R$300 – R$500", min: 300, max: 500 },
  { label: "Acima de R$500", min: 500, max: Infinity },
];

export default function LojaPage() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("categoria") || "");
  const [priceRange, setPriceRange] = useState<typeof PRICE_RANGES[0] | null>(null);
  const [sortBy, setSortBy] = useState("featured");
  const busca = searchParams.get("busca") || "";

  const filtered = useMemo(() => {
    let products = [...MOCK_PRODUCTS];
    if (busca) products = products.filter((p) => p.name.toLowerCase().includes(busca.toLowerCase()));
    if (selectedCategory) products = products.filter((p) => p.category.slug === selectedCategory);
    if (priceRange) products = products.filter((p) => p.price >= priceRange.min && p.price <= priceRange.max);
    switch (sortBy) {
      case "price-asc": products.sort((a, b) => a.price - b.price); break;
      case "price-desc": products.sort((a, b) => b.price - a.price); break;
      case "rating": products.sort((a, b) => (b.avgRating || 0) - (a.avgRating || 0)); break;
      default: products.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return products;
  }, [selectedCategory, priceRange, sortBy, busca]);

  const pageTitle = busca
    ? `Resultados para "${busca}"`
    : selectedCategory
    ? CATEGORIES.find((c) => c.slug === selectedCategory)?.name || "Loja"
    : "Todos os Produtos";

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-[#e5e5e5]">
        <div className="max-w-[1400px] mx-auto px-6 pt-10 pb-0">
          <h1 className="text-4xl font-black text-[#111] tracking-tight mb-6">{pageTitle}</h1>

          {/* Category tabs */}
          <div className="flex items-center gap-0 overflow-x-auto scrollbar-none -mb-px">
            <button
              onClick={() => setSelectedCategory("")}
              className={cn(
                "flex-shrink-0 px-5 py-3 text-sm font-semibold border-b-2 transition-all",
                !selectedCategory ? "text-[#111] border-[#111]" : "text-[#757575] border-transparent hover:text-[#111] hover:border-[#757575]"
              )}
            >
              Tudo ({MOCK_PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => {
              const count = MOCK_PRODUCTS.filter((p) => p.category.slug === cat.slug).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(selectedCategory === cat.slug ? "" : cat.slug)}
                  className={cn(
                    "flex-shrink-0 px-5 py-3 text-sm font-semibold border-b-2 transition-all whitespace-nowrap",
                    selectedCategory === cat.slug ? "text-[#111] border-[#111]" : "text-[#757575] border-transparent hover:text-[#111] hover:border-[#757575]"
                  )}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filter/sort bar */}
      <div className="border-b border-[#e5e5e5] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-[#757575] font-medium mr-1">{filtered.length} peças</span>
            {PRICE_RANGES.map((range) => (
              <button
                key={range.label}
                onClick={() => setPriceRange(priceRange?.label === range.label ? null : range)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-semibold border transition-all",
                  priceRange?.label === range.label
                    ? "bg-[#111] text-white border-[#111]"
                    : "border-[#e5e5e5] text-[#757575] hover:border-[#111] hover:text-[#111]"
                )}
              >
                {range.label}
              </button>
            ))}
            {(priceRange) && (
              <button onClick={() => setPriceRange(null)} className="flex items-center gap-1 px-3 py-1.5 text-xs text-[#757575] hover:text-[#111] transition-colors">
                <X size={12} /> Limpar
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-xs text-[#757575] hidden sm:block">Ordenar:</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-[#e5e5e5] text-[#111] text-xs font-semibold rounded-lg px-4 py-2 pr-8 focus:outline-none focus:border-[#111] cursor-pointer"
              >
                <option value="featured">Destaques</option>
                <option value="price-asc">Menor preço</option>
                <option value="price-desc">Maior preço</option>
                <option value="rating">Melhor avaliação</option>
              </select>
              <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#757575] pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-[1400px] mx-auto px-6 py-10">
        {filtered.length === 0 ? (
          <div className="text-center py-32">
            <p className="text-[#757575] text-lg font-medium">Nenhum produto encontrado.</p>
            <button onClick={() => { setSelectedCategory(""); setPriceRange(null); }} className="mt-4 text-sm text-[#111] underline underline-offset-4">
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product as any} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
