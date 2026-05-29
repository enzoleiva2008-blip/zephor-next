"use client";
import Link from "next/link";

export function BrandStatement() {
  return (
    <section className="relative overflow-hidden bg-[#111]" style={{ minHeight: "60vh" }}>
      <img
        src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80"
        alt="ZEPHOR"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-24" style={{ minHeight: "60vh" }}>
        <p className="text-white/60 text-xs font-bold tracking-[0.4em] uppercase mb-6">Nossa Filosofia</p>
        <h2 className="text-5xl lg:text-7xl font-black text-white tracking-tighter leading-none mb-6">
          BEYOND<br />ORDINARY
        </h2>
        <p className="text-white/70 text-base max-w-xl mb-10">
          Não somos apenas uma marca de roupas. Somos um movimento. Cada peça da ZEPHOR é criada para quem recusa o comum.
        </p>
        <Link href="/loja" className="bg-white text-[#111] font-bold px-8 py-3.5 rounded-full text-sm hover:bg-[#e5e5e5] transition-colors">
          Conheça a Coleção
        </Link>
      </div>
    </section>
  );
}
