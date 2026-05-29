import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { generateOrderNumber } from "@/lib/utils";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const sig = request.headers.get("stripe-signature");

  if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook error: ${err.message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any;

    try {
      await prisma.order.create({
        data: {
          orderNumber: generateOrderNumber(),
          userId: session.metadata?.userId !== "guest" ? session.metadata?.userId : null,
          guestEmail: session.customer_email,
          status: "CONFIRMED",
          paymentStatus: "PAID",
          paymentMethod: "stripe_card",
          stripeSessionId: session.id,
          stripePaymentId: session.payment_intent,
          subtotal: session.amount_total / 100,
          shipping: 0,
          discount: 0,
          total: session.amount_total / 100,
        },
      });
    } catch (err) {
      console.error("Failed to create order:", err);
    }
  }

  return NextResponse.json({ received: true });
}
