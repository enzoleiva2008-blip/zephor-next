import { NextRequest, NextResponse } from "next/server";
import { MOCK_PRODUCTS } from "@/lib/products";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("categoria");
  const search = searchParams.get("busca");
  const featured = searchParams.get("destaque");
  const limit = Number(searchParams.get("limit") || "20");

  let products = [...MOCK_PRODUCTS];

  if (category) products = products.filter((p) => p.category.slug === category);
  if (search) products = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
  if (featured) products = products.filter((p) => p.featured);

  return NextResponse.json(products.slice(0, limit));
}
