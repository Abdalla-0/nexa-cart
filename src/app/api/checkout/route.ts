import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function GET(req: NextRequest) {
  // 1. Get the ID from the URL
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get("orderId");

  if (!orderId)
    return NextResponse.json({ error: "Missing Order ID" }, { status: 400 });

  try {
    // 2. Bringing the order and its products from the database
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { products: true },
    });

    if (!order)
      return NextResponse.json({ error: "Order not found" }, { status: 404 });

    // 3. Preparing Stripe data
    const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] =
      order.products.map((item) => {
        const images = item.productImage ? [item.productImage] : [];
        return {
          price_data: {
            currency: "egp",
            product_data: {
              name: item.productName,
              images: images as string[],
            },
            unit_amount: Math.round(item.priceAtPurchase * 100),
          },
          quantity: item.quantity,
        };
      });
    const BASE_URL =
      process.env.NEXT_PUBLIC_BASE_URL || "https://etry-five.vercel.app";
    // 4. Create a payment session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${BASE_URL}/checkout/success?orderNumber=${order.orderNumber}`,
      cancel_url: `${BASE_URL}/checkout/cancel`,
      metadata: { orderId },
      client_reference_id: orderId, // Optional
    });

    // 5. Direct redirection to the Stripe page
    return NextResponse.redirect(session.url!);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("Stripe Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
