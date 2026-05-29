"use client";
import { useState } from "react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section className="bg-[#f5f5f5] py-16">
      <div className="max-w-[600px] mx-auto px-6 text-center">
        <h2 className="text-3xl font-black text-[#111] tracking-tight mb-2">Fique por Dentro</h2>
        <p className="text-[#757575] text-sm mb-8">
          Cadastre seu e-mail e seja o primeiro a saber sobre lançamentos e promoções exclusivas.
        </p>
        {sent ? (
          <p className="text-sm font-bold text-[#111]">✓ Você está na lista! Em breve traremos novidades.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Seu melhor e-mail"
              required
              className="flex-1 bg-white border border-[#e5e5e5] rounded-full px-5 py-3 text-sm text-[#111] placeholder-[#757575] focus:outline-none focus:border-[#111] transition-colors"
            />
            <button type="submit" className="bg-[#111] text-white font-bold px-6 py-3 rounded-full text-sm hover:bg-[#333] transition-colors flex-shrink-0">
              Inscrever
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
