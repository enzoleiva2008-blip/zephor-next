"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { User, Package, Heart, MapPin, Settings, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const menuItems = [
  { icon: Package, label: "Meus Pedidos", desc: "Acompanhe seus pedidos", href: "/perfil/pedidos" },
  { icon: Heart, label: "Favoritos", desc: "Produtos que você curtiu", href: "/perfil/favoritos" },
  { icon: MapPin, label: "Endereços", desc: "Gerenciar endereços", href: "/perfil/enderecos" },
  { icon: Settings, label: "Configurações", desc: "Dados da conta", href: "/perfil/configuracoes" },
];

export default function PerfilPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status]);

  if (status === "loading") return <div className="min-h-screen pt-20 flex items-center justify-center"><div className="w-10 h-10 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" /></div>;

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        {/* Profile header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-5 mb-10">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center flex-shrink-0">
            {session?.user?.image ? (
              <img src={session.user.image} alt="" className="w-full h-full object-cover" />
            ) : (
              <User size={32} className="text-white" />
            )}
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">{session?.user?.name || "Usuário"}</h1>
            <p className="text-zinc-500">{session?.user?.email}</p>
          </div>
        </motion.div>

        {/* Menu */}
        <div className="space-y-3">
          {menuItems.map(({ icon: Icon, label, desc, href }, i) => (
            <motion.div key={href} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Link href={href} className="flex items-center gap-4 p-5 bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-2xl transition-all group">
                <div className="w-11 h-11 bg-zinc-800 group-hover:bg-blue-500/20 rounded-xl flex items-center justify-center transition-colors">
                  <Icon size={20} className="text-zinc-400 group-hover:text-blue-400 transition-colors" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold">{label}</p>
                  <p className="text-zinc-500 text-sm">{desc}</p>
                </div>
                <ChevronRight size={18} className="text-zinc-600 group-hover:text-zinc-400 transition-colors" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
