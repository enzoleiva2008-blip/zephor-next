"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Eye, CheckCircle, XCircle, RefreshCw } from "lucide-react";
import { formatPrice, formatDate } from "@/lib/utils";

const MOCK_ORDERS = [
  { id: "ZPH-X7A1B2", client: "Lucas Mendes", email: "lucas@email.com", total: 849.80, status: "CONFIRMADO", paymentStatus: "PAGO", date: new Date("2026-05-28"), items: 2 },
  { id: "ZPH-C3D4E5", client: "Ana Lima", email: "ana@email.com", total: 549.90, status: "ENVIADO", paymentStatus: "PAGO", date: new Date("2026-05-27"), items: 1 },
  { id: "ZPH-F6G7H8", client: "Rafael Silva", email: "rafael@email.com", total: 449.90, status: "PROCESSANDO", paymentStatus: "PAGO", date: new Date("2026-05-26"), items: 1 },
  { id: "ZPH-I9J0K1", client: "Isabela Costa", email: "isabela@email.com", total: 219.80, status: "PENDENTE", paymentStatus: "PENDENTE", date: new Date("2026-05-26"), items: 2 },
  { id: "ZPH-L2M3N4", client: "Mateus Rocha", email: "mateus@email.com", total: 129.90, status: "ENTREGUE", paymentStatus: "PAGO", date: new Date("2026-05-25"), items: 1 },
  { id: "ZPH-O5P6Q7", client: "Camila Oliveira", email: "camila@email.com", total: 679.90, status: "CANCELADO", paymentStatus: "REEMBOLSADO", date: new Date("2026-05-24"), items: 1 },
];

const statusConfig: Record<string, { label: string; class: string }> = {
  PENDENTE: { label: "Pendente", class: "bg-zinc-700 text-zinc-300" },
  CONFIRMADO: { label: "Confirmado", class: "bg-blue-500/20 text-blue-400" },
  PROCESSANDO: { label: "Processando", class: "bg-yellow-500/20 text-yellow-400" },
  ENVIADO: { label: "Enviado", class: "bg-purple-500/20 text-purple-400" },
  ENTREGUE: { label: "Entregue", class: "bg-green-500/20 text-green-400" },
  CANCELADO: { label: "Cancelado", class: "bg-red-500/20 text-red-400" },
};

export default function AdminPedidosPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const orders = MOCK_ORDERS.filter((o) => {
    const matchSearch = o.client.toLowerCase().includes(search.toLowerCase()) || o.id.includes(search.toUpperCase());
    const matchFilter = filter === "all" || o.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="min-h-screen pt-20 pb-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-black text-white mb-8">Pedidos</h1>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por cliente ou pedido..."
              className="bg-zinc-900 border border-zinc-700 focus:border-blue-500 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors w-full sm:w-72"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 text-zinc-300 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-500"
          >
            <option value="all">Todos</option>
            {Object.keys(statusConfig).map((s) => <option key={s} value={s}>{statusConfig[s].label}</option>)}
          </select>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left py-4 px-6 text-zinc-400 text-sm font-semibold">Pedido</th>
                  <th className="text-left py-4 px-6 text-zinc-400 text-sm font-semibold hidden sm:table-cell">Cliente</th>
                  <th className="text-left py-4 px-6 text-zinc-400 text-sm font-semibold hidden md:table-cell">Data</th>
                  <th className="text-left py-4 px-6 text-zinc-400 text-sm font-semibold">Total</th>
                  <th className="text-left py-4 px-6 text-zinc-400 text-sm font-semibold">Status</th>
                  <th className="py-4 px-6"></th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-zinc-800 hover:bg-zinc-800/50 transition-colors">
                    <td className="py-4 px-6">
                      <p className="text-white font-mono text-sm font-semibold">{order.id}</p>
                      <p className="text-zinc-500 text-xs">{order.items} item(s)</p>
                    </td>
                    <td className="py-4 px-6 hidden sm:table-cell">
                      <p className="text-white text-sm">{order.client}</p>
                      <p className="text-zinc-500 text-xs">{order.email}</p>
                    </td>
                    <td className="py-4 px-6 hidden md:table-cell">
                      <p className="text-zinc-400 text-sm">{formatDate(order.date)}</p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-white font-bold text-sm">{formatPrice(order.total)}</p>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusConfig[order.status]?.class || ""}`}>
                        {statusConfig[order.status]?.label}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1">
                        <button className="p-2 text-zinc-500 hover:text-white transition-colors" title="Ver detalhes"><Eye size={15} /></button>
                        <button className="p-2 text-zinc-500 hover:text-green-400 transition-colors" title="Confirmar"><CheckCircle size={15} /></button>
                        <button className="p-2 text-zinc-500 hover:text-yellow-400 transition-colors" title="Reembolsar"><RefreshCw size={15} /></button>
                        <button className="p-2 text-zinc-500 hover:text-red-400 transition-colors" title="Cancelar"><XCircle size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {orders.length === 0 && (
            <div className="text-center py-10 text-zinc-500">Nenhum pedido encontrado</div>
          )}
        </div>
      </div>
    </div>
  );
}
