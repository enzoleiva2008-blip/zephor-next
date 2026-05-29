"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle, Package, ArrowRight } from "lucide-react";

export default function SucessoPage() {
  const orderNumber = `ZPH-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", duration: 0.6 }}
        className="max-w-md w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle size={48} className="text-green-500" />
        </motion.div>

        <h1 className="text-3xl font-black text-white mb-3">Pedido Confirmado! 🎉</h1>
        <p className="text-zinc-400 mb-6">
          Seu pedido foi realizado com sucesso. Você receberá um e-mail de confirmação em breve.
        </p>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Package size={20} className="text-blue-500" />
            <span className="text-white font-bold">Número do pedido</span>
          </div>
          <p className="text-2xl font-black text-blue-400">{orderNumber}</p>
          <p className="text-zinc-500 text-sm mt-2">Prazo estimado: 5-8 dias úteis</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/perfil/pedidos"
            className="flex-1 flex items-center justify-center gap-2 border border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500 font-bold py-3 rounded-xl transition-all"
          >
            Acompanhar Pedido
          </Link>
          <Link
            href="/loja"
            className="flex-1 flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition-all"
          >
            Continuar Comprando <ArrowRight size={16} />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
