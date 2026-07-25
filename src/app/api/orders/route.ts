import { NextResponse } from "next/server";
import { checkoutSchema } from "@/lib/validations";
import { generateOrderNumber } from "@/lib/utils";

/**
 * Order creation scaffold.
 * Wire Stripe PaymentIntent or Razorpay Order here before confirming.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { checkout, items, totals } = body as {
      checkout: unknown;
      items: unknown[];
      totals: { subtotal: number; tax: number; shipping: number; discount: number; total: number };
    };

    const parsed = checkoutSchema.safeParse(checkout);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid checkout", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    if (!items?.length) {
      return NextResponse.json({ error: "Empty bag" }, { status: 400 });
    }

    const orderNumber = generateOrderNumber();
    const method = parsed.data.paymentMethod;

    // Payment provider scaffolds
    let paymentClientSecret: string | null = null;
    let razorpayOrderId: string | null = null;

    if (method === "stripe") {
      // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
      // const intent = await stripe.paymentIntents.create({ amount: totals.total * 100, currency: 'inr' });
      paymentClientSecret = "pi_scaffold_secret";
    }

    if (method === "razorpay") {
      // Create Razorpay order via API
      razorpayOrderId = "order_scaffold";
    }

    // TODO: Persist order to Supabase with status pending

    return NextResponse.json({
      success: true,
      orderNumber,
      paymentClientSecret,
      razorpayOrderId,
      totals,
      message: "Order created. Complete payment to confirm.",
    });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
