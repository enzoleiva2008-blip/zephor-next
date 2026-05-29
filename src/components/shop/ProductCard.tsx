"use client";
import { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { toast } from "@/components/ui/Toaster";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    comparePrice?: number | null;
    images: string[];
    avgRating?: number;
    _count?: { reviews: number };
    brand?: string;
    category?: { name: string };
    variants?: { size?: string | null; color?: string | null; stock: number }[];
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const { addItem, openCart } = useCartStore();
  const { toggle, has } = useWishlistStore();
  const wishlisted = has(product.id);

  const images = Array.isArray(product.images) ? product.images : JSON.parse(product.images as any || "[]");
  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : null;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    const firstVariant = product.variants?.[0];
    addItem({
      id: `${product.id}-${firstVariant?.size || "default"}-${firstVariant?.color || "default"}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: images[0] || "",
      size: firstVariant?.size || undefined,
      color: firstVariant?.color || undefined,
      quantity: 1,
      slug: product.slug,
    });
    toast(`${product.name} adicionado!`, "success");
    openCart();
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggle({ id: product.id, name: product.name, price: product.price, image: images[0] || "", slug: product.slug });
  };

  return (
    <Link href={`/produto/${product.slug}`} className="group block">
      {/* Image */}
      <div
        className="relative bg-[#f5f5f5] rounded-lg overflow-hidden aspect-square mb-3"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          src={images[hovered && images[1] ? 1 : 0] || images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discount && (
            <span className="bg-[#c00] text-white text-xs font-bold px-2 py-0.5 rounded">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          className={cn(
            "absolute top-3 right-3 p-2 rounded-full transition-all",
            wishlisted ? "text-[#c00]" : "text-[#757575] opacity-0 group-hover:opacity-100 hover:text-[#c00]"
          )}
        >
          <Heart size={18} fill={wishlisted ? "currentColor" : "none"} />
        </button>

        {/* Add to cart on hover */}
        <div className={cn(
          "absolute bottom-0 left-0 right-0 transition-all duration-200",
          hovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
        )}>
          <button
            onClick={handleAddToCart}
            className="w-full bg-white text-[#111] text-sm font-bold py-3 hover:bg-[#111] hover:text-white transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingBag size={15} />
            Adicionar ao Carrinho
          </button>
        </div>
      </div>

      {/* Info */}
      <div>
        <p className="text-xs text-[#757575] font-medium mb-0.5">{product.category?.name || product.brand}</p>
        <h3 className="text-sm font-bold text-[#111] leading-snug line-clamp-2 group-hover:underline">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mt-1.5">
          <span className={cn("text-sm font-bold", discount ? "text-[#c00]" : "text-[#111]")}>
            {formatPrice(product.price)}
          </span>
          {product.comparePrice && (
            <span className="text-sm text-[#757575] line-through">{formatPrice(product.comparePrice)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
