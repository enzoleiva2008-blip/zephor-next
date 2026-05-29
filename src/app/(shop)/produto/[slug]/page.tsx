"use client";
import { useState, use } from "react";
import { notFound } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Heart, Star, ChevronLeft, ChevronRight, ZoomIn, Truck, Shield, RefreshCw } from "lucide-react";
import Link from "next/link";
import { MOCK_PRODUCTS } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { toast } from "@/components/ui/Toaster";
import { ProductCard } from "@/components/shop/ProductCard";
import { cn } from "@/lib/utils";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = MOCK_PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const images = product.images;
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("descricao");

  const { addItem, openCart } = useCartStore();
  const { toggle, has } = useWishlistStore();
  const wishlisted = has(product.id);

  const colors = [...new Set(product.variants.map((v) => v.color).filter(Boolean))];
  const sizes = [...new Set(product.variants.filter((v) => !selectedColor || v.color === selectedColor).map((v) => v.size).filter(Boolean))];
  const selectedVariant = product.variants.find((v) => v.size === selectedSize && (!selectedColor || v.color === selectedColor));
  const inStock = selectedVariant ? selectedVariant.stock > 0 : product.variants.some((v) => v.stock > 0);
  const discount = product.comparePrice ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100) : null;

  const related = MOCK_PRODUCTS.filter((p) => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    if (sizes.length > 0 && !selectedSize) {
      toast("Selecione um tamanho", "error");
      return;
    }
    addItem({
      id: `${product.id}-${selectedSize || "default"}-${selectedColor || "default"}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: images[0],
      size: selectedSize || undefined,
      color: selectedColor || undefined,
      quantity,
      slug: product.slug,
    });
    toast(`${product.name} adicionado ao carrinho!`, "success");
    openCart();
  };

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link href="/loja" className="hover:text-white transition-colors">Loja</Link>
          <span>/</span>
          <Link href={`/loja?categoria=${product.category.slug}`} className="hover:text-white transition-colors">{product.category.name}</Link>
          <span>/</span>
          <span className="text-zinc-300">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden bg-zinc-900 aspect-square group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={images[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>

              {discount && (
                <div className="absolute top-4 left-4 bg-blue-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                  -{discount}%
                </div>
              )}

              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImage((prev) => (prev - 1 + images.length) % images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full transition-all opacity-0 group-hover:opacity-100"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={() => setActiveImage((prev) => (prev + 1) % images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full transition-all opacity-0 group-hover:opacity-100"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      "w-20 h-20 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0",
                      activeImage === i ? "border-blue-500" : "border-zinc-700 hover:border-zinc-500"
                    )}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div className="space-y-6">
            <div>
              <p className="text-blue-500 text-sm font-semibold tracking-widest uppercase">{product.brand}</p>
              <h1 className="text-3xl font-black text-white mt-1 tracking-tight">{product.name}</h1>

              {product.avgRating && (
                <div className="flex items-center gap-2 mt-3">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className={cn("", i < Math.round(product.avgRating!) ? "text-yellow-400 fill-yellow-400" : "text-zinc-600")} />
                    ))}
                  </div>
                  <span className="text-zinc-400 text-sm">{product.avgRating} ({product._count?.reviews} avaliações)</span>
                </div>
              )}
            </div>

            {/* Price */}
            <div className="flex items-end gap-3">
              <span className="text-4xl font-black text-white">{formatPrice(product.price)}</span>
              {product.comparePrice && (
                <span className="text-zinc-500 text-xl line-through mb-1">{formatPrice(product.comparePrice)}</span>
              )}
              {discount && (
                <span className="bg-green-500/20 text-green-400 text-sm font-bold px-2 py-0.5 rounded mb-1">
                  Economize {discount}%
                </span>
              )}
            </div>

            <p className="text-zinc-500 text-sm">
              ou <strong className="text-zinc-300">12x de {formatPrice(product.price / 12)}</strong> sem juros
            </p>

            {/* Colors */}
            {colors.length > 0 && (
              <div>
                <h3 className="text-white font-semibold mb-3 text-sm">Cor: <span className="text-zinc-400 font-normal">{selectedColor || "Selecione"}</span></h3>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => {
                    const variant = product.variants.find((v) => v.color === color);
                    return (
                      <button
                        key={color}
                        onClick={() => { setSelectedColor(color!); setSelectedSize(null); }}
                        className={cn(
                          "flex items-center gap-2 px-3 py-2 border rounded-lg text-sm transition-all",
                          selectedColor === color ? "border-blue-500 text-white" : "border-zinc-700 text-zinc-400 hover:border-zinc-500"
                        )}
                      >
                        {variant?.colorHex && (
                          <span className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: variant.colorHex }} />
                        )}
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Sizes */}
            {sizes.length > 0 && (
              <div>
                <h3 className="text-white font-semibold mb-3 text-sm">Tamanho: <span className="text-zinc-400 font-normal">{selectedSize || "Selecione"}</span></h3>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => {
                    const v = product.variants.find((x) => x.size === size && (!selectedColor || x.color === selectedColor));
                    const outOfStock = v ? v.stock === 0 : false;
                    return (
                      <button
                        key={size}
                        onClick={() => !outOfStock && setSelectedSize(size!)}
                        disabled={outOfStock}
                        className={cn(
                          "w-12 h-12 border rounded-xl text-sm font-semibold transition-all relative",
                          selectedSize === size ? "border-blue-500 bg-blue-500/10 text-white" : "border-zinc-700 text-zinc-400 hover:border-zinc-500",
                          outOfStock && "opacity-40 cursor-not-allowed line-through"
                        )}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <h3 className="text-white font-semibold mb-3 text-sm">Quantidade</h3>
              <div className="flex items-center gap-3 w-fit">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="w-10 h-10 bg-zinc-800 hover:bg-zinc-700 rounded-lg flex items-center justify-center text-white transition-colors">-</button>
                <span className="w-12 text-center text-white font-bold text-lg">{quantity}</span>
                <button onClick={() => setQuantity((q) => q + 1)} className="w-10 h-10 bg-zinc-800 hover:bg-zinc-700 rounded-lg flex items-center justify-center text-white transition-colors">+</button>
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                disabled={!inStock}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 font-bold py-4 rounded-xl transition-all text-lg",
                  inStock ? "bg-blue-500 hover:bg-blue-600 text-white neon-blue hover:scale-[1.01]" : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                )}
              >
                <ShoppingBag size={20} />
                {inStock ? "Adicionar ao Carrinho" : "Esgotado"}
              </button>
              <button
                onClick={() => { toggle({ id: product.id, name: product.name, price: product.price, image: images[0], slug: product.slug }); }}
                className={cn(
                  "p-4 border rounded-xl transition-all",
                  wishlisted ? "border-red-500 bg-red-500/10 text-red-400" : "border-zinc-700 text-zinc-400 hover:border-zinc-500"
                )}
              >
                <Heart size={20} fill={wishlisted ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 pt-2">
              {[
                { icon: Truck, label: "Frete Grátis", desc: "Acima de R$299" },
                { icon: Shield, label: "Compra Segura", desc: "Pagamento protegido" },
                { icon: RefreshCw, label: "Troca Fácil", desc: "30 dias garantidos" },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="text-center">
                  <Icon size={20} className="text-blue-500 mx-auto mb-1" />
                  <p className="text-white text-xs font-semibold">{label}</p>
                  <p className="text-zinc-600 text-xs">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-zinc-800 gap-6">
            {[
              { id: "descricao", label: "Descrição" },
              { id: "avaliacoes", label: `Avaliações (${product._count?.reviews || 0})` },
              { id: "tamanhos", label: "Guia de Tamanhos" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "pb-4 text-sm font-semibold transition-colors border-b-2",
                  activeTab === tab.id ? "text-white border-blue-500" : "text-zinc-500 border-transparent hover:text-zinc-300"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-8">
            {activeTab === "descricao" && (
              <p className="text-zinc-400 leading-relaxed max-w-2xl">{product.description}</p>
            )}
            {activeTab === "avaliacoes" && (
              <div className="space-y-4 max-w-2xl">
                {[
                  { name: "Mateus R.", rating: 5, text: "Produto incrível! Qualidade muito acima do esperado, super recomendo.", date: "15/05/2026" },
                  { name: "Camila O.", rating: 4, text: "Muito bom, chegou rápido e bem embalado. O tamanho ficou perfeito.", date: "10/05/2026" },
                ].map((r) => (
                  <div key={r.name} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-white font-semibold text-sm">{r.name}</p>
                      <span className="text-zinc-600 text-xs">{r.date}</span>
                    </div>
                    <div className="flex gap-1 mb-2">
                      {[...Array(5)].map((_, i) => <Star key={i} size={12} className={i < r.rating ? "text-yellow-400 fill-yellow-400" : "text-zinc-700"} />)}
                    </div>
                    <p className="text-zinc-400 text-sm">{r.text}</p>
                  </div>
                ))}
              </div>
            )}
            {activeTab === "tamanhos" && (
              <div className="max-w-lg">
                <table className="w-full text-sm text-zinc-400">
                  <thead><tr className="border-b border-zinc-800 text-white"><th className="text-left py-3">Tamanho</th><th className="py-3">Busto</th><th className="py-3">Cintura</th><th className="py-3">Quadril</th></tr></thead>
                  <tbody>
                    {[["P", "88-92", "70-74", "94-98"], ["M", "92-96", "74-78", "98-102"], ["G", "96-100", "78-82", "102-106"], ["GG", "100-108", "82-90", "106-114"]].map(([s, ...m]) => (
                      <tr key={s} className="border-b border-zinc-800/50"><td className="py-3 font-semibold text-white">{s}</td>{m.map((v, i) => <td key={i} className="py-3 text-center">{v}cm</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-black text-white mb-8">VOCÊ TAMBÉM PODE GOSTAR</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {related.map((p) => <ProductCard key={p.id} product={p as any} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
