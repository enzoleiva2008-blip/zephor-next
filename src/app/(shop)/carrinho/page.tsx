"use client";
import { useState } from "react";
import Link from "next/link";
import { Trash2, Plus, Minus, ArrowRight, Tag, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { toast } from "@/components/ui/Toaster";

export default function CarrinhoPage() {
  const { items, removeItem, updateQuantity, getSubtotal, getDiscount, getTotal, coupon, applyCoupon, removeCoupon } = useCartStore();
  const [couponInput, setCouponInput] = useState("");

  const COUPONS: Record<string, { type: string; value: number }> = {
    ZEPHOR10: { type: "PERCENT", value: 10 },
    FRETE: { type: "FIXED", value: 30 },
  };

  const handleApplyCoupon = () => {
    const found = COUPONS[couponInput.toUpperCase()];
    if (found) {
      applyCoupon({ code: couponInput.toUpperCase(), ...found });
      toast("Cupom aplicado com sucesso!", "success");
    } else {
      toast("Cupom inválido ou expirado", "error");
    }
    setCouponInput("");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-7xl mb-6">🛒</div>
          <h1 className="text-2xl font-black text-white mb-4">Carrinho vazio</h1>
          <p className="text-zinc-500 mb-8">Adicione produtos para continuar</p>
          <Link href="/loja" className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-8 py-4 rounded-xl transition-colors">
            Explorar Loja
          </Link>
        </div>
      </div>
    );
  }

  const SHIPPING = getSubtotal() >= 299 ? 0 : 19.90;

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-black text-white mb-8">MEU CARRINHO</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex gap-5 bg-zinc-900 rounded-2xl p-5"
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-zinc-800 flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/produto/${item.slug}`} className="text-white font-semibold hover:text-blue-400 transition-colors line-clamp-2">
                      {item.name}
                    </Link>
                    {(item.size || item.color) && (
                      <p className="text-zinc-500 text-sm mt-1">{[item.size, item.color].filter(Boolean).join(" · ")}</p>
                    )}
                    <p className="text-blue-400 font-bold mt-2">{formatPrice(item.price)}</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 bg-zinc-800 hover:bg-zinc-700 rounded-lg flex items-center justify-center text-white text-sm transition-colors">-</button>
                        <span className="text-white font-bold w-8 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 bg-zinc-800 hover:bg-zinc-700 rounded-lg flex items-center justify-center text-white text-sm transition-colors">+</button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-white font-bold">{formatPrice(item.price * item.quantity)}</span>
                        <button onClick={() => removeItem(item.id)} className="p-1.5 text-zinc-600 hover:text-red-400 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="space-y-4">
            {/* Coupon */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2"><Tag size={18} className="text-blue-500" /> Cupom de Desconto</h3>
              {coupon ? (
                <div className="flex items-center justify-between bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-3">
                  <div>
                    <p className="text-green-400 font-bold text-sm">{coupon.code}</p>
                    <p className="text-green-400/70 text-xs">
                      {coupon.type === "PERCENT" ? `${coupon.value}% de desconto` : `R$${coupon.value} de desconto`}
                    </p>
                  </div>
                  <button onClick={removeCoupon} className="text-zinc-500 hover:text-red-400 transition-colors"><X size={16} /></button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="ZEPHOR10"
                    onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                    className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500"
                  />
                  <button onClick={handleApplyCoupon} className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-4 py-2.5 rounded-lg text-sm transition-colors">
                    Aplicar
                  </button>
                </div>
              )}
            </div>

            {/* Order summary */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <h3 className="text-white font-bold mb-5">Resumo do Pedido</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} itens)</span>
                  <span>{formatPrice(getSubtotal())}</span>
                </div>
                {getDiscount() > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Desconto</span>
                    <span>-{formatPrice(getDiscount())}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-400">
                  <span>Frete</span>
                  <span className={SHIPPING === 0 ? "text-green-400" : ""}>{SHIPPING === 0 ? "Grátis" : formatPrice(SHIPPING)}</span>
                </div>
                {getSubtotal() < 299 && (
                  <p className="text-zinc-600 text-xs">Frete grátis acima de R$299 (faltam {formatPrice(299 - getSubtotal())})</p>
                )}
                <div className="flex justify-between text-white font-black text-lg pt-3 border-t border-zinc-800">
                  <span>Total</span>
                  <span>{formatPrice(getTotal() + SHIPPING)}</span>
                </div>
                <p className="text-zinc-500 text-xs">ou 12x de {formatPrice((getTotal() + SHIPPING) / 12)} sem juros</p>
              </div>

              <Link
                href="/checkout"
                className="mt-5 flex items-center justify-center gap-2 w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition-all neon-blue"
              >
                Finalizar Compra <ArrowRight size={18} />
              </Link>

              <Link href="/loja" className="mt-3 block text-center text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
                Continuar Comprando
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
