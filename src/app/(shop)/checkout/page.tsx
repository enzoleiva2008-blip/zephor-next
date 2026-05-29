"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, CreditCard, QrCode, FileText, ChevronRight, Check } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { toast } from "@/components/ui/Toaster";

const STEPS = ["Endereço", "Frete", "Pagamento", "Confirmação"];

type FormData = {
  name: string; email: string; phone: string;
  cep: string; street: string; number: string; complement: string;
  district: string; city: string; state: string;
  paymentMethod: string;
  cardNumber: string; cardName: string; cardExpiry: string; cardCvv: string;
  installments: string;
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, getDiscount, getTotal, coupon, clearCart } = useCartStore();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<FormData>({
    name: "", email: "", phone: "", cep: "", street: "", number: "", complement: "",
    district: "", city: "", state: "", paymentMethod: "card",
    cardNumber: "", cardName: "", cardExpiry: "", cardCvv: "", installments: "1",
  });

  const SHIPPING = getSubtotal() >= 299 ? 0 : 19.90;
  const total = getTotal() + SHIPPING;

  const set = (k: keyof FormData, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const fetchCEP = async (cep: string) => {
    if (cep.replace(/\D/g, "").length !== 8) return;
    try {
      const r = await fetch(`https://viacep.com.br/ws/${cep.replace(/\D/g, "")}/json/`);
      const d = await r.json();
      if (!d.erro) {
        setForm((f) => ({ ...f, street: d.logradouro, district: d.bairro, city: d.localidade, state: d.uf }));
      }
    } catch {}
  };

  const handleNext = () => {
    if (step === 0) {
      if (!form.name || !form.email || !form.cep || !form.street || !form.number) {
        toast("Preencha todos os campos obrigatórios", "error");
        return;
      }
    }
    if (step < STEPS.length - 1) setStep((s) => s + 1);
  };

  const handleOrder = async () => {
    if (form.paymentMethod === "card" && (!form.cardNumber || !form.cardName || !form.cardExpiry || !form.cardCvv)) {
      toast("Preencha os dados do cartão", "error");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    clearCart();
    router.push("/checkout/sucesso");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-zinc-500 mb-4">Carrinho vazio</p>
          <Link href="/loja" className="text-blue-400 hover:text-blue-300">Ir para a loja</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-20 bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Steps */}
        <div className="flex items-center justify-center mb-10">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`flex items-center gap-2 ${i <= step ? "text-white" : "text-zinc-600"}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${i < step ? "bg-green-500" : i === step ? "bg-blue-500" : "bg-zinc-800"}`}>
                  {i < step ? <Check size={14} /> : i + 1}
                </div>
                <span className="text-sm font-medium hidden sm:block">{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`w-8 sm:w-16 h-0.5 mx-2 ${i < step ? "bg-green-500" : "bg-zinc-800"}`} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">
              <AnimatePresence mode="wait">
                {/* Step 0: Address */}
                {step === 0 && (
                  <motion.div key="address" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h2 className="text-xl font-black text-white mb-6">Dados de Entrega</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Nome completo *" value={form.name} onChange={(v) => set("name", v)} placeholder="Seu nome" className="sm:col-span-2" />
                      <Field label="E-mail *" value={form.email} onChange={(v) => set("email", v)} type="email" placeholder="seu@email.com" />
                      <Field label="Telefone" value={form.phone} onChange={(v) => set("phone", v)} placeholder="(11) 99999-9999" />
                      <Field label="CEP *" value={form.cep} onChange={(v) => { set("cep", v); fetchCEP(v); }} placeholder="00000-000" />
                      <Field label="Número *" value={form.number} onChange={(v) => set("number", v)} placeholder="123" />
                      <Field label="Rua *" value={form.street} onChange={(v) => set("street", v)} placeholder="Rua..." className="sm:col-span-2" />
                      <Field label="Complemento" value={form.complement} onChange={(v) => set("complement", v)} placeholder="Apto, bloco..." />
                      <Field label="Bairro" value={form.district} onChange={(v) => set("district", v)} placeholder="Seu bairro" />
                      <Field label="Cidade" value={form.city} onChange={(v) => set("city", v)} placeholder="Sua cidade" />
                      <Field label="Estado" value={form.state} onChange={(v) => set("state", v)} placeholder="SP" />
                    </div>
                  </motion.div>
                )}

                {/* Step 1: Shipping */}
                {step === 1 && (
                  <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h2 className="text-xl font-black text-white mb-6">Escolha o Frete</h2>
                    <div className="space-y-3">
                      {[
                        { id: "standard", label: "PAC", desc: "5-8 dias úteis", price: SHIPPING },
                        { id: "express", label: "SEDEX", desc: "2-3 dias úteis", price: SHIPPING + 15 },
                        { id: "express2", label: "SEDEX 10", desc: "1 dia útil", price: SHIPPING + 35 },
                      ].map((opt) => (
                        <label key={opt.id} className="flex items-center justify-between p-4 bg-zinc-900 border border-zinc-700 hover:border-zinc-500 rounded-xl cursor-pointer transition-all">
                          <div className="flex items-center gap-3">
                            <input type="radio" name="shipping" defaultChecked={opt.id === "standard"} className="accent-blue-500" />
                            <div>
                              <p className="text-white font-semibold text-sm">{opt.label}</p>
                              <p className="text-zinc-500 text-xs">{opt.desc}</p>
                            </div>
                          </div>
                          <span className={opt.price === 0 ? "text-green-400 font-bold text-sm" : "text-white font-bold text-sm"}>
                            {opt.price === 0 ? "Grátis" : formatPrice(opt.price)}
                          </span>
                        </label>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Payment */}
                {step === 2 && (
                  <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h2 className="text-xl font-black text-white mb-6 flex items-center gap-2">
                      <Lock size={20} className="text-blue-500" /> Pagamento Seguro
                    </h2>

                    {/* Payment method tabs */}
                    <div className="flex gap-3 mb-6">
                      {[
                        { id: "card", icon: CreditCard, label: "Cartão" },
                        { id: "pix", icon: QrCode, label: "PIX" },
                        { id: "boleto", icon: FileText, label: "Boleto" },
                      ].map(({ id, icon: Icon, label }) => (
                        <button
                          key={id}
                          onClick={() => set("paymentMethod", id)}
                          className={`flex-1 flex flex-col items-center gap-1.5 py-4 border rounded-xl text-sm font-semibold transition-all ${form.paymentMethod === id ? "border-blue-500 bg-blue-500/10 text-white" : "border-zinc-700 text-zinc-500 hover:border-zinc-500"}`}
                        >
                          <Icon size={20} />
                          {label}
                        </button>
                      ))}
                    </div>

                    {form.paymentMethod === "card" && (
                      <div className="space-y-4">
                        <Field label="Número do cartão" value={form.cardNumber} onChange={(v) => set("cardNumber", v)} placeholder="0000 0000 0000 0000" className="sm:col-span-2" />
                        <div className="grid grid-cols-2 gap-4">
                          <Field label="Validade" value={form.cardExpiry} onChange={(v) => set("cardExpiry", v)} placeholder="MM/AA" />
                          <Field label="CVV" value={form.cardCvv} onChange={(v) => set("cardCvv", v)} placeholder="123" />
                        </div>
                        <Field label="Nome no cartão" value={form.cardName} onChange={(v) => set("cardName", v)} placeholder="Como aparece no cartão" />
                        <div>
                          <label className="text-zinc-400 text-sm font-medium block mb-2">Parcelas</label>
                          <select
                            value={form.installments}
                            onChange={(e) => set("installments", e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                          >
                            {[1,2,3,6,12].map((n) => (
                              <option key={n} value={n}>{n}x de {formatPrice(total / n)}{n === 1 ? " (sem juros)" : " sem juros"}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}

                    {form.paymentMethod === "pix" && (
                      <div className="text-center py-8">
                        <div className="w-48 h-48 bg-white rounded-2xl mx-auto mb-4 flex items-center justify-center">
                          <QrCode size={120} className="text-black" />
                        </div>
                        <p className="text-white font-bold text-lg mb-2">{formatPrice(total * 0.95)}</p>
                        <p className="text-green-400 text-sm font-medium">5% de desconto no PIX!</p>
                        <p className="text-zinc-500 text-sm mt-2">Código válido por 30 minutos</p>
                      </div>
                    )}

                    {form.paymentMethod === "boleto" && (
                      <div className="text-center py-8 bg-zinc-900 rounded-xl">
                        <FileText size={48} className="text-zinc-400 mx-auto mb-4" />
                        <p className="text-white font-bold text-lg mb-2">Boleto Bancário</p>
                        <p className="text-zinc-500 text-sm">Vencimento em 3 dias úteis</p>
                        <p className="text-zinc-500 text-sm mt-1">Total: {formatPrice(total)}</p>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Step 3: Review */}
                {step === 3 && (
                  <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h2 className="text-xl font-black text-white mb-6">Revisar Pedido</h2>
                    <div className="space-y-4">
                      <div className="bg-zinc-900 rounded-xl p-4">
                        <h3 className="text-zinc-400 text-sm font-semibold mb-2">Endereço</h3>
                        <p className="text-white text-sm">{form.name}</p>
                        <p className="text-zinc-400 text-sm">{form.street}, {form.number} — {form.district}</p>
                        <p className="text-zinc-400 text-sm">{form.city} - {form.state}, {form.cep}</p>
                      </div>
                      <div className="bg-zinc-900 rounded-xl p-4">
                        <h3 className="text-zinc-400 text-sm font-semibold mb-2">Pagamento</h3>
                        <p className="text-white text-sm capitalize">{form.paymentMethod === "card" ? `Cartão — ${form.installments}x de ${formatPrice(total / Number(form.installments))}` : form.paymentMethod === "pix" ? "PIX" : "Boleto Bancário"}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex gap-3 mt-8">
                {step > 0 && (
                  <button onClick={() => setStep((s) => s - 1)} className="px-6 py-3 border border-zinc-700 text-zinc-300 font-semibold rounded-xl hover:border-zinc-500 transition-colors">
                    Voltar
                  </button>
                )}
                {step < 3 ? (
                  <button onClick={handleNext} className="flex-1 flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition-all">
                    Continuar <ChevronRight size={18} />
                  </button>
                ) : (
                  <button
                    onClick={handleOrder}
                    disabled={loading}
                    className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl transition-all disabled:opacity-60"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <><Lock size={18} /> Confirmar e Pagar</>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div>
            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 sticky top-24">
              <h3 className="text-white font-bold mb-4">Seu Pedido</h3>
              <div className="space-y-3 mb-5">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-zinc-800 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium line-clamp-2">{item.name}</p>
                      <p className="text-zinc-500 text-xs">{[item.size, item.color].filter(Boolean).join(" · ")}</p>
                      <div className="flex justify-between mt-1">
                        <span className="text-zinc-500 text-xs">x{item.quantity}</span>
                        <span className="text-white text-sm font-bold">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-zinc-800 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-zinc-400"><span>Subtotal</span><span>{formatPrice(getSubtotal())}</span></div>
                {getDiscount() > 0 && <div className="flex justify-between text-green-400"><span>Desconto</span><span>-{formatPrice(getDiscount())}</span></div>}
                <div className="flex justify-between text-zinc-400"><span>Frete</span><span className={SHIPPING === 0 ? "text-green-400" : ""}>{SHIPPING === 0 ? "Grátis" : formatPrice(SHIPPING)}</span></div>
                <div className="flex justify-between text-white font-black text-lg pt-2 border-t border-zinc-800"><span>Total</span><span>{formatPrice(total)}</span></div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-zinc-500 text-xs">
                <Lock size={12} className="text-green-500" />
                Pagamento 100% seguro e criptografado
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = "text", className = "" }: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; type?: string; className?: string;
}) {
  return (
    <div className={className}>
      <label className="text-zinc-400 text-sm font-medium block mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-zinc-900 border border-zinc-700 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
      />
    </div>
  );
}
