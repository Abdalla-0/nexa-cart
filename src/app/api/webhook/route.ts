import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import prisma from "@/lib/prisma";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

async function handleOrderCancellation(
  orderId: string,
  reason: "EXPIRED" | "PAYMENT_FAILED",
) {
  // Bring the products included in this order back to the warehouse
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { products: true },
  });

  if (order && order.status === "PENDING" && order.paymentMethod === "CARD") {
    await prisma.$transaction(async (tx) => {
      // Order status update to CANCELLED with reason
      await tx.order.update({
        where: { id: orderId },
        data: {
          status: "CANCELLED",
          cancelReason: reason,
        },
      });

      // Restocking for each product (Increment)
      for (const item of order.products) {
        if (item.variantId) {
          await tx.productVariant.update({
            where: { id: item.variantId },
            data: { stock: { increment: item.quantity } },
          });
        } else {
          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { increment: item.quantity } },
          });
        }
      }
    });
    console.log(`Order ${orderId} cancelled. Reason: ${reason}`);
  }
}

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature") as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!,
    );
  } catch (err) {
    console.error("Webhook signature verification failed.", err);
    return new NextResponse("Webhook Error", { status: 400 });
  }

  // Handle the event
  try {
    switch (event.type) {
      // payment intent succeeded
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;

        const orderId =
          session.metadata?.orderId || session.client_reference_id;

        if (!orderId) break;

        await prisma.order.update({
          where: { id: orderId },
          data: { paymentStatus: "PAID" },
        });

        console.log("Order marked as PAID:", orderId);
        break;
      }

      // Session time expired
      case "checkout.session.expired": {
        const session = event.data.object as Stripe.Checkout.Session;
        const orderId = session.metadata?.orderId;

        if (orderId) {
          await handleOrderCancellation(orderId, "EXPIRED");
        }
        break;
      }

      // payment intent failed
      case "payment_intent.payment_failed": {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        const orderId = paymentIntent.metadata?.orderId;

        if (orderId) {
          await handleOrderCancellation(orderId, "PAYMENT_FAILED");
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook handling error:", error);
    return new NextResponse("Webhook handler failed", { status: 500 });
  }
}
