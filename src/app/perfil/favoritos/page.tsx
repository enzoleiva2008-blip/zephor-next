"use client";
import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useWishlistStore } from "@/store/wishlist";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { toast } from "@/components/ui/Toaster";

export default function FavoritosPage() {
  const { items, remove } = useWishlistStore();
  const { addItem, openCart } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <Heart size={56} className="text-zinc-700 mx-auto mb-4" />
          <h1 className="text-xl font-black text-white mb-3">Lista vazia</h1>
          <p className="text-zinc-500 mb-6">Você ainda não adicionou favoritos.</p>
          <Link href="/loja" className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-6 py-3 rounded-xl transition-colors">Explorar Loja</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-3xl font-black text-white mb-8">FAVORITOS ({items.length})</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div key={item.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                <Link href={`/produto/${item.slug}`} className="group block bg-zinc-900 rounded-2xl overflow-hidden">
                  <div className="relative aspect-square overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <button
                      onClick={(e) => { e.preventDefault(); remove(item.id); toast("Removido dos favoritos", "info"); }}
                      className="absolute top-2 right-2 p-2 bg-black/60 hover:bg-red-500 rounded-full text-white transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="p-3">
                    <p className="text-white text-sm font-semibold line-clamp-2">{item.name}</p>
                    <p className="text-blue-400 font-bold mt-1">{formatPrice(item.price)}</p>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        addItem({ id: `${item.id}-wl`, productId: item.id, name: item.name, price: item.price, image: item.image, quantity: 1, slug: item.slug });
                        toast("Adicionado ao carrinho!", "success");
                        openCart();
                      }}
                      className="mt-2 w-full text-xs font-bold py-2 bg-zinc-800 hover:bg-blue-500 text-zinc-300 hover:text-white rounded-lg transition-all"
                    >
                      Adicionar ao Carrinho
                    </button>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
