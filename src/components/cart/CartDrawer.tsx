"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal, getDiscount, getTotal, coupon } = useCartStore();

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/70"
            onClick={closeCart}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md z-[70] bg-zinc-950 border-l border-zinc-800 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-800">
              <div className="flex items-center gap-3">
                <ShoppingBag size={22} className="text-blue-500" />
                <h2 className="text-lg font-bold text-white">Carrinho</h2>
                {items.length > 0 && (
                  <span className="bg-blue-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {items.reduce((s, i) => s + i.quantity, 0)}
                  </span>
                )}
              </div>
              <button onClick={closeCart} className="p-2 text-zinc-400 hover:text-white transition-colors">
                <X size={22} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 px-6">
                  <ShoppingBag size={56} className="text-zinc-700" />
                  <p className="text-zinc-500 text-center">Seu carrinho está vazio.<br />Explore nossos produtos!</p>
                  <Link
                    href="/loja"
                    onClick={closeCart}
                    className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-6 py-3 rounded-lg transition-colors"
                  >
                    Ver Loja
                  </Link>
                </div>
              ) : (
                <ul className="px-4 space-y-3">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-4 bg-zinc-900 rounded-xl p-4">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-zinc-800">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link href={`/produto/${item.slug}`} onClick={closeCart} className="text-sm font-semibold text-white hover:text-blue-400 line-clamp-2">
                          {item.name}
                        </Link>
                        {(item.size || item.color) && (
                          <p className="text-xs text-zinc-500 mt-1">
                            {[item.size, item.color].filter(Boolean).join(" · ")}
                          </p>
                        )}
                        <p className="text-blue-400 font-bold mt-1">{formatPrice(item.price)}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 bg-zinc-800 hover:bg-zinc-700 rounded text-zinc-400 hover:text-white transition-colors">
                            <Minus size={12} />
                          </button>
                          <span className="text-white text-sm font-medium w-6 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 bg-zinc-800 hover:bg-zinc-700 rounded text-zinc-400 hover:text-white transition-colors">
                            <Plus size={12} />
                          </button>
                          <button onClick={() => removeItem(item.id)} className="ml-auto p-1 text-zinc-600 hover:text-red-400 transition-colors">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-6 border-t border-zinc-800 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-zinc-400">
                    <span>Subtotal</span>
                    <span>{formatPrice(getSubtotal())}</span>
                  </div>
                  {getDiscount() > 0 && (
                    <div className="flex justify-between text-sm text-green-400">
                      <span>Desconto ({coupon?.code})</span>
                      <span>-{formatPrice(getDiscount())}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm text-zinc-400">
                    <span>Frete</span>
                    <span className="text-green-400">Calculado no checkout</span>
                  </div>
                  <div className="flex justify-between text-white font-bold text-lg pt-2 border-t border-zinc-800">
                    <span>Total</span>
                    <span>{formatPrice(getTotal())}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="flex items-center justify-center gap-2 w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition-all neon-blue"
                >
                  Finalizar Compra
                  <ArrowRight size={18} />
                </Link>

                <Link href="/carrinho" onClick={closeCart} className="block text-center text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
                  Ver carrinho completo
                </Link>
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
