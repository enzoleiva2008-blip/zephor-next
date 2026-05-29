"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import { Search, Heart, ShoppingBag, Menu, X, User, ChevronDown } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/loja", label: "Novidades" },
  { href: "/loja?categoria=homem", label: "Homem" },
  { href: "/loja?categoria=mulher", label: "Mulher" },
  { href: "/loja?categoria=tenis", label: "Tênis" },
  { href: "/loja?categoria=roupas", label: "Roupas" },
  { href: "/loja?categoria=acessorios", label: "Acessórios" },
  { href: "/loja?destaque=sale", label: "Sale" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { data: session } = useSession();
  const { getItemCount, openCart } = useCartStore();
  const count = getItemCount();

  return (
    <>
      {/* Top utility bar */}
      <div className="bg-[#f5f5f5] hidden lg:block">
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-end gap-6 h-9 text-xs text-[#757575]">
          <Link href="#" className="hover:text-black transition-colors">Encontre uma loja</Link>
          <span className="text-[#e5e5e5]">|</span>
          <Link href="/login" className="hover:text-black transition-colors">Ajuda</Link>
          <span className="text-[#e5e5e5]">|</span>
          <Link href="/login" className="hover:text-black transition-colors">
            {session ? session.user?.name?.split(" ")[0] : "Entre"}
          </Link>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white border-b border-[#e5e5e5]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 mr-8">
              <Image src="/logo.png" alt="ZEPHOR" width={44} height={44} className="rounded-full" priority />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1 flex-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-2 text-sm font-medium rounded-full transition-colors whitespace-nowrap",
                    link.label === "Sale" ? "text-red-600 hover:bg-red-50" : "text-[#111] hover:bg-[#f5f5f5]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1 ml-auto">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2.5 rounded-full hover:bg-[#f5f5f5] transition-colors"
              >
                <Search size={20} className="text-[#111]" />
              </button>

              <Link href="/perfil/favoritos" className="p-2.5 rounded-full hover:bg-[#f5f5f5] transition-colors hidden sm:flex">
                <Heart size={20} className="text-[#111]" />
              </Link>

              {session ? (
                <div className="relative group hidden sm:block">
                  <button className="p-2.5 rounded-full hover:bg-[#f5f5f5] transition-colors flex items-center gap-1">
                    <User size={20} className="text-[#111]" />
                  </button>
                  <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-[#e5e5e5] rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                    <div className="p-4 border-b border-[#e5e5e5]">
                      <p className="text-sm font-bold text-[#111]">{session.user?.name}</p>
                      <p className="text-xs text-[#757575] mt-0.5">{session.user?.email}</p>
                    </div>
                    <div className="py-2">
                      <Link href="/perfil" className="block px-4 py-2.5 text-sm text-[#111] hover:bg-[#f5f5f5] transition-colors">Meu Perfil</Link>
                      <Link href="/perfil/pedidos" className="block px-4 py-2.5 text-sm text-[#111] hover:bg-[#f5f5f5] transition-colors">Pedidos</Link>
                      <Link href="/perfil/favoritos" className="block px-4 py-2.5 text-sm text-[#111] hover:bg-[#f5f5f5] transition-colors">Favoritos</Link>
                      {(session.user as any)?.role === "ADMIN" && (
                        <Link href="/admin" className="block px-4 py-2.5 text-sm text-[#111] hover:bg-[#f5f5f5] transition-colors font-semibold">Admin Panel</Link>
                      )}
                      <hr className="border-[#e5e5e5] my-1" />
                      <button onClick={() => signOut()} className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-[#f5f5f5] transition-colors">Sair</button>
                    </div>
                  </div>
                </div>
              ) : (
                <Link href="/login" className="p-2.5 rounded-full hover:bg-[#f5f5f5] transition-colors hidden sm:flex">
                  <User size={20} className="text-[#111]" />
                </Link>
              )}

              <button onClick={openCart} className="relative p-2.5 rounded-full hover:bg-[#f5f5f5] transition-colors">
                <ShoppingBag size={20} className="text-[#111]" />
                {count > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#111] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {count > 9 ? "9+" : count}
                  </span>
                )}
              </button>

              <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2.5 rounded-full hover:bg-[#f5f5f5] transition-colors lg:hidden">
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t border-[#e5e5e5] bg-white">
            <div className="max-w-[1400px] mx-auto px-6 py-3">
              <form action="/loja" method="get" className="flex items-center gap-3 bg-[#f5f5f5] rounded-full px-5 py-3">
                <Search size={18} className="text-[#757575] flex-shrink-0" />
                <input
                  type="text"
                  name="busca"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Pesquisar"
                  className="flex-1 bg-transparent text-sm text-[#111] placeholder-[#757575] focus:outline-none"
                  autoFocus
                />
                {searchQuery && <button type="button" onClick={() => setSearchQuery("")}><X size={16} className="text-[#757575]" /></button>}
              </form>
            </div>
          </div>
        )}

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#e5e5e5] bg-white">
            <nav className="px-6 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
                  className={cn("block py-3 text-sm font-medium border-b border-[#f5f5f5]",
                    link.label === "Sale" ? "text-red-600" : "text-[#111]"
                  )}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
