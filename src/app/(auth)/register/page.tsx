"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "@/components/ui/Toaster";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) { toast("As senhas não coincidem", "error"); return; }
    if (form.password.length < 8) { toast("Senha deve ter pelo menos 8 caracteres", "error"); return; }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
      });
      const data = await res.json();
      if (res.ok) {
        toast("Conta criada com sucesso! Faça login.", "success");
        router.push("/login");
      } else {
        toast(data.error || "Erro ao criar conta", "error");
      }
    } catch {
      toast("Erro ao criar conta", "error");
    }
    setLoading(false);
  };

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-black">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 to-black pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/" className="text-4xl font-black tracking-tighter text-white">ZEPHOR</Link>
          <p className="text-zinc-500 mt-2">Crie sua conta gratuita</p>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { label: "Nome completo", key: "name", type: "text", placeholder: "Seu nome" },
              { label: "E-mail", key: "email", type: "email", placeholder: "seu@email.com" },
              { label: "Senha", key: "password", type: "password", placeholder: "Mínimo 8 caracteres" },
              { label: "Confirmar senha", key: "confirm", type: "password", placeholder: "Repita a senha" },
            ].map(({ label, key, type, placeholder }) => (
              <div key={key}>
                <label className="text-zinc-400 text-sm font-medium block mb-1.5">{label}</label>
                <input
                  type={type}
                  value={(form as any)[key]}
                  onChange={(e) => set(key, e.target.value)}
                  placeholder={placeholder}
                  required
                  className="w-full bg-zinc-900 border border-zinc-700 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                />
              </div>
            ))}

            <p className="text-zinc-600 text-xs">
              Ao criar uma conta você concorda com nossos{" "}
              <Link href="/termos" className="text-blue-400 hover:underline">Termos de Uso</Link> e{" "}
              <Link href="/privacidade" className="text-blue-400 hover:underline">Política de Privacidade</Link>.
            </p>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl transition-all disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "Criar Conta"}
            </button>
          </form>

          <p className="text-center text-zinc-500 text-sm mt-6">
            Já tem conta?{" "}
            <Link href="/login" className="text-blue-400 hover:text-blue-300 font-semibold">Entrar</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
