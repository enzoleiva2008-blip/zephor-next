import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-[#111] text-white">
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link href="/">
              <Image src="/logo.png" alt="ZEPHOR" width={56} height={56} className="rounded-full mb-4" />
            </Link>
            <p className="text-[#a1a1aa] text-sm leading-relaxed mb-6">
              Streetwear premium e futurista para quem define as tendências.
            </p>
            <div className="flex gap-3">
              {[
                <path key="ig" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />,
                <path key="tw" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.258 5.63 5.906-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />,
              ].map((pathEl, i) => (
                <a key={i} href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">{pathEl}</svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">Loja</h3>
            <ul className="space-y-3">
              {["Camisetas", "Moletons", "Tênis", "Jaquetas", "Acessórios", "Sale"].map((item) => (
                <li key={item}>
                  <Link href={`/loja?categoria=${item.toLowerCase()}`} className="text-[#a1a1aa] hover:text-white text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">Suporte</h3>
            <ul className="space-y-3">
              {[
                { label: "Meus Pedidos", href: "/perfil/pedidos" },
                { label: "Trocas e Devoluções", href: "/trocas" },
                { label: "Guia de Tamanhos", href: "/tamanhos" },
                { label: "FAQ", href: "/faq" },
                { label: "Contato", href: "/contato" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[#a1a1aa] hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">Newsletter</h3>
            <p className="text-[#a1a1aa] text-sm mb-4">Fique por dentro dos lançamentos exclusivos.</p>
            <form className="space-y-3">
              <input type="email" placeholder="Seu e-mail" className="w-full bg-white/10 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-[#757575] focus:outline-none focus:border-white/30 transition-colors" />
              <button type="submit" className="w-full bg-white text-[#111] font-bold py-3 rounded-lg text-sm hover:bg-[#e5e5e5] transition-colors">
                Inscrever-se
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#757575] text-sm">© {new Date().getFullYear()} ZEPHOR. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            <span className="text-[#757575] text-xs font-bold tracking-widest">VISA</span>
            <span className="text-[#757575] text-xs font-bold tracking-widest">MASTERCARD</span>
            <span className="text-[#757575] text-xs font-bold tracking-widest">PIX</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
