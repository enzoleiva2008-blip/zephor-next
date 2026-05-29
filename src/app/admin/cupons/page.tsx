"use client";
import { useState } from "react";
import { Plus, Trash2, Tag } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { toast } from "@/components/ui/Toaster";

const INITIAL_COUPONS = [
  { id: "1", code: "ZEPHOR10", type: "PERCENT", value: 10, usedCount: 42, maxUses: null, active: true, expiresAt: null },
  { id: "2", code: "ZEPHOR20", type: "PERCENT", value: 20, usedCount: 15, maxUses: 100, active: true, expiresAt: new Date("2026-06-30") },
  { id: "3", code: "FRETE", type: "FIXED", value: 30, usedCount: 8, maxUses: 50, active: true, expiresAt: null },
  { id: "4", code: "VERAO50", type: "FIXED", value: 50, usedCount: 50, maxUses: 50, active: false, expiresAt: new Date("2026-03-01") },
];

export default function AdminCuponsPage() {
  const [coupons, setCoupons] = useState(INITIAL_COUPONS);
  const [showForm, setShowForm] = useState(false);
  const [newCoupon, setNewCoupon] = useState({ code: "", type: "PERCENT", value: "" });

  const addCoupon = () => {
    if (!newCoupon.code || !newCoupon.value) { toast("Preencha todos os campos", "error"); return; }
    setCoupons((prev) => [...prev, {
      id: Date.now().toString(),
      code: newCoupon.code.toUpperCase(),
      type: newCoupon.type,
      value: Number(newCoupon.value),
      usedCount: 0,
      maxUses: null,
      active: true,
      expiresAt: null,
    }]);
    toast("Cupom criado!", "success");
    setShowForm(false);
    setNewCoupon({ code: "", type: "PERCENT", value: "" });
  };

  return (
    <div className="min-h-screen pt-20 pb-20 bg-zinc-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-white">Cupons</h1>
            <p className="text-zinc-500 mt-1">{coupons.length} cupons cadastrados</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition-colors"
          >
            <Plus size={18} /> Novo Cupom
          </button>
        </div>

        {showForm && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-6">
            <h3 className="text-white font-bold mb-4">Criar Cupom</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="text-zinc-400 text-sm mb-1.5 block">Código</label>
                <input
                  value={newCoupon.code}
                  onChange={(e) => setNewCoupon((f) => ({ ...f, code: e.target.value.toUpperCase() }))}
                  placeholder="EX: PROMO15"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-zinc-400 text-sm mb-1.5 block">Tipo</label>
                <select
                  value={newCoupon.type}
                  onChange={(e) => setNewCoupon((f) => ({ ...f, type: e.target.value }))}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500"
                >
                  <option value="PERCENT">% Percentual</option>
                  <option value="FIXED">R$ Valor fixo</option>
                </select>
              </div>
              <div>
                <label className="text-zinc-400 text-sm mb-1.5 block">Valor</label>
                <input
                  type="number"
                  value={newCoupon.value}
                  onChange={(e) => setNewCoupon((f) => ({ ...f, value: e.target.value }))}
                  placeholder={newCoupon.type === "PERCENT" ? "10" : "50"}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={addCoupon} className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-colors">Criar</button>
              <button onClick={() => setShowForm(false)} className="text-zinc-400 hover:text-white text-sm px-4">Cancelar</button>
            </div>
          </div>
        )}

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="text-left py-4 px-6 text-zinc-400 text-sm font-semibold">Código</th>
                <th className="text-left py-4 px-6 text-zinc-400 text-sm font-semibold">Desconto</th>
                <th className="text-left py-4 px-6 text-zinc-400 text-sm font-semibold hidden sm:table-cell">Usos</th>
                <th className="text-left py-4 px-6 text-zinc-400 text-sm font-semibold">Status</th>
                <th className="py-4 px-6"></th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.id} className="border-b border-zinc-800 hover:bg-zinc-800/50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <Tag size={14} className="text-blue-500" />
                      <span className="text-white font-mono font-bold">{c.code}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-white font-semibold">
                    {c.type === "PERCENT" ? `${c.value}%` : `R$${c.value}`}
                  </td>
                  <td className="py-4 px-6 hidden sm:table-cell">
                    <span className="text-zinc-400 text-sm">
                      {c.usedCount}{c.maxUses ? `/${c.maxUses}` : ""}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${c.active ? "bg-green-500/10 text-green-400" : "bg-zinc-700 text-zinc-500"}`}>
                      {c.active ? "Ativo" : "Inativo"}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <button
                      onClick={() => setCoupons((p) => p.filter((x) => x.id !== c.id))}
                      className="p-2 text-zinc-600 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
