"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Package, ShoppingCart, Users, Tag, TrendingUp, DollarSign, Eye, ArrowUpRight } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { MOCK_PRODUCTS } from "@/lib/products";

const stats = [
  { label: "Receita Total", value: "R$ 87.430", change: "+12.5%", icon: DollarSign, color: "text-green-400", bg: "bg-green-500/10" },
  { label: "Pedidos", value: "1.248", change: "+8.2%", icon: ShoppingCart, color: "text-blue-400", bg: "bg-blue-500/10" },
  { label: "Produtos", value: "156", change: "+3", icon: Package, color: "text-purple-400", bg: "bg-purple-500/10" },
  { label: "Clientes", value: "4.891", change: "+15.1%", icon: Users, color: "text-yellow-400", bg: "bg-yellow-500/10" },
];

const recentOrders = [
  { id: "ZPH-001", client: "Lucas M.", product: "Moletom Future", total: 299.90, status: "ENTREGUE" },
  { id: "ZPH-002", client: "Ana L.", product: "Tênis Urban", total: 549.90, status: "ENVIADO" },
  { id: "ZPH-003", client: "Rafael S.", product: "Jaqueta Zeph", total: 449.90, status: "PROCESSANDO" },
  { id: "ZPH-004", client: "Isabela C.", product: "Camiseta Black", total: 129.90, status: "PENDENTE" },
];

const statusColors: Record<string, string> = {
  ENTREGUE: "text-green-400 bg-green-500/10",
  ENVIADO: "text-blue-400 bg-blue-500/10",
  PROCESSANDO: "text-yellow-400 bg-yellow-500/10",
  PENDENTE: "text-zinc-400 bg-zinc-500/10",
};

export default function AdminPage() {
  return (
    <div className="min-h-screen pt-20 pb-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-white">Dashboard Admin</h1>
            <p className="text-zinc-500 mt-1">Bem-vindo de volta 👋</p>
          </div>
          <Link href="/admin/produtos/novo" className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition-colors">
            + Novo Produto
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5"
            >
              <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-4`}>
                <stat.icon size={20} className={stat.color} />
              </div>
              <p className="text-2xl font-black text-white">{stat.value}</p>
              <p className="text-zinc-500 text-sm mt-1">{stat.label}</p>
              <p className="text-green-400 text-sm font-medium mt-1">{stat.change} este mês</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent orders */}
          <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-white font-bold">Pedidos Recentes</h2>
              <Link href="/admin/pedidos" className="text-blue-400 text-sm hover:text-blue-300">Ver todos</Link>
            </div>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between py-3 border-b border-zinc-800 last:border-0">
                  <div>
                    <p className="text-white text-sm font-semibold">{order.id}</p>
                    <p className="text-zinc-500 text-xs">{order.client} · {order.product}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white text-sm font-bold">{formatPrice(order.total)}</p>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${statusColors[order.status]}`}>{order.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top products */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-white font-bold">Top Produtos</h2>
              <Link href="/admin/produtos" className="text-blue-400 text-sm hover:text-blue-300">Ver todos</Link>
            </div>
            <div className="space-y-3">
              {MOCK_PRODUCTS.slice(0, 5).map((p) => (
                <div key={p.id} className="flex items-center gap-3">
                  <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-lg object-cover bg-zinc-800 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{p.name}</p>
                    <p className="text-blue-400 text-xs font-bold">{formatPrice(p.price)}</p>
                  </div>
                  <div className="flex items-center gap-1 text-green-400 text-xs">
                    <TrendingUp size={12} />
                    <span>{Math.floor(Math.random() * 100) + 10}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { href: "/admin/produtos", label: "Produtos", icon: Package },
            { href: "/admin/pedidos", label: "Pedidos", icon: ShoppingCart },
            { href: "/admin/clientes", label: "Clientes", icon: Users },
            { href: "/admin/cupons", label: "Cupons", icon: Tag },
          ].map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className="flex items-center gap-3 p-4 bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-2xl transition-all group">
              <Icon size={20} className="text-zinc-400 group-hover:text-blue-400 transition-colors" />
              <span className="text-white text-sm font-semibold">{label}</span>
              <ArrowUpRight size={14} className="ml-auto text-zinc-600 group-hover:text-zinc-400 transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
