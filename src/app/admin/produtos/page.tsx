"use client";
import { useState } from "react";
import Link from "next/link";
import { Plus, Search, Edit, Trash2, Eye } from "lucide-react";
import { MOCK_PRODUCTS } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { motion } from "framer-motion";

export default function AdminProdutosPage() {
  const [search, setSearch] = useState("");

  const filtered = MOCK_PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-20 pb-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-white">Produtos</h1>
            <p className="text-zinc-500 mt-1">{MOCK_PRODUCTS.length} produtos cadastrados</p>
          </div>
          <Link href="/admin/produtos/novo" className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition-colors">
            <Plus size={18} /> Novo Produto
          </Link>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar produtos..."
            className="w-full max-w-md bg-zinc-900 border border-zinc-700 focus:border-blue-500 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors"
          />
        </div>

        {/* Table */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left py-4 px-6 text-zinc-400 text-sm font-semibold">Produto</th>
                  <th className="text-left py-4 px-6 text-zinc-400 text-sm font-semibold hidden sm:table-cell">Categoria</th>
                  <th className="text-left py-4 px-6 text-zinc-400 text-sm font-semibold">Preço</th>
                  <th className="text-left py-4 px-6 text-zinc-400 text-sm font-semibold hidden md:table-cell">Estoque</th>
                  <th className="text-left py-4 px-6 text-zinc-400 text-sm font-semibold">Status</th>
                  <th className="py-4 px-6"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((product) => {
                  const totalStock = product.variants.reduce((s, v) => s + v.stock, 0);
                  return (
                    <motion.tr
                      key={product.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-b border-zinc-800 hover:bg-zinc-800/50 transition-colors"
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <img src={product.images[0]} alt="" className="w-12 h-12 rounded-xl object-cover bg-zinc-800 flex-shrink-0" />
                          <div>
                            <p className="text-white text-sm font-semibold">{product.name}</p>
                            <p className="text-zinc-500 text-xs">{product.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 hidden sm:table-cell">
                        <span className="text-zinc-400 text-sm">{product.category.name}</span>
                      </td>
                      <td className="py-4 px-6">
                        <p className="text-white text-sm font-bold">{formatPrice(product.price)}</p>
                        {product.comparePrice && <p className="text-zinc-600 text-xs line-through">{formatPrice(product.comparePrice)}</p>}
                      </td>
                      <td className="py-4 px-6 hidden md:table-cell">
                        <span className={`text-sm font-semibold ${totalStock > 10 ? "text-green-400" : totalStock > 0 ? "text-yellow-400" : "text-red-400"}`}>
                          {totalStock} un.
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${product.active ? "bg-green-500/10 text-green-400" : "bg-zinc-700 text-zinc-400"}`}>
                          {product.active ? "Ativo" : "Inativo"}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <Link href={`/produto/${product.slug}`} className="p-2 text-zinc-500 hover:text-white transition-colors"><Eye size={16} /></Link>
                          <button className="p-2 text-zinc-500 hover:text-blue-400 transition-colors"><Edit size={16} /></button>
                          <button className="p-2 text-zinc-500 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
