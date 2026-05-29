"use client";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="w-full">
      {/* Main hero */}
      <div className="relative overflow-hidden" style={{ minHeight: "85vh" }}>
        <img
          src="https://images.unsplash.com/photo-1556906781-9a412961a28c?w=1600&q=80"
          alt="ZEPHOR Collection"
          className="w-full h-full object-cover absolute inset-0"
          style={{ minHeight: "85vh" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
        <div className="relative z-10 flex flex-col items-center justify-end text-center pb-20 px-6" style={{ minHeight: "85vh" }}>
          <p className="text-white/75 text-xs font-bold tracking-[0.3em] uppercase mb-4">Nova Coleção 2026</p>
          <h1 className="text-7xl lg:text-[96px] font-black text-white tracking-tighter leading-[0.9] mb-6">
            WEAR THE<br />FUTURE
          </h1>
          <p className="text-white/75 text-base mb-10 max-w-md">
            Streetwear premium que redefine o estilo urbano.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/loja" className="bg-white text-[#111] font-bold px-8 py-3.5 rounded-full text-sm hover:bg-[#e5e5e5] transition-colors">
              Explorar Coleção
            </Link>
            <Link href="/loja?destaque=true" className="bg-transparent border-2 border-white text-white font-bold px-8 py-3.5 rounded-full text-sm hover:bg-white/10 transition-colors">
              Ver Novidades
            </Link>
          </div>
        </div>
      </div>

      {/* Three category banners */}
      <div className="grid grid-cols-3">
        {[
          { img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80", label: "Tênis", title: "Urban Runner", href: "/loja?categoria=tenis" },
          { img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80", label: "Roupas", title: "Essentials", href: "/loja?categoria=roupas" },
          { img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80", label: "Acessórios", title: "Drops", href: "/loja?categoria=acessorios" },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="group relative overflow-hidden" style={{ aspectRatio: "1" }}>
            <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors" />
            <div className="absolute bottom-6 left-6">
              <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest mb-1">{item.label}</p>
              <h3 className="text-white text-2xl font-black">{item.title}</h3>
              <span className="inline-block mt-2 bg-white text-[#111] text-xs font-bold px-4 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                Comprar
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
