import { NextRequest, NextResponse } from "next/server";

const DEMO_COUPONS: Record<string, { type: string; value: number; minOrder?: number }> = {
  ZEPHOR10: { type: "PERCENT", value: 10 },
  ZEPHOR20: { type: "PERCENT", value: 20, minOrder: 400 },
  FRETE: { type: "FIXED", value: 30 },
};

export async function POST(request: NextRequest) {
  const { code, subtotal } = await request.json();

  const coupon = DEMO_COUPONS[code?.toUpperCase()];
  if (!coupon) {
    return NextResponse.json({ error: "Cupom inválido ou expirado" }, { status: 400 });
  }

  if (coupon.minOrder && subtotal < coupon.minOrder) {
    return NextResponse.json({ error: `Pedido mínimo de R$${coupon.minOrder} para este cupom` }, { status: 400 });
  }

  return NextResponse.json({ code: code.toUpperCase(), ...coupon });
}
