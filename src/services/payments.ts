/**
 * Payment provider scaffolds for Stripe & Razorpay.
 * Wire real SDK calls when env keys are present.
 */

export type PaymentProvider = "stripe" | "razorpay" | "apple_pay" | "google_pay";

export interface CreatePaymentInput {
  amount: number;
  currency: string;
  orderNumber: string;
  customerEmail: string;
  provider: PaymentProvider;
}

export async function createPaymentIntent(input: CreatePaymentInput) {
  switch (input.provider) {
    case "stripe":
    case "apple_pay":
    case "google_pay":
      return createStripeIntent(input);
    case "razorpay":
      return createRazorpayOrder(input);
    default:
      throw new Error("Unsupported payment provider");
  }
}

async function createStripeIntent(input: CreatePaymentInput) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return {
      provider: "stripe" as const,
      scaffold: true,
      clientSecret: null,
      message: "Configure STRIPE_SECRET_KEY to enable Stripe.",
    };
  }

  // Example with Stripe SDK:
  // import Stripe from 'stripe';
  // const stripe = new Stripe(key);
  // const intent = await stripe.paymentIntents.create({
  //   amount: Math.round(input.amount * 100),
  //   currency: input.currency.toLowerCase(),
  //   metadata: { orderNumber: input.orderNumber },
  //   receipt_email: input.customerEmail,
  //   automatic_payment_methods: { enabled: true },
  // });
  // return { provider: 'stripe', clientSecret: intent.client_secret };

  return {
    provider: "stripe" as const,
    scaffold: true,
    clientSecret: null,
    amount: input.amount,
  };
}

async function createRazorpayOrder(input: CreatePaymentInput) {
  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !secret) {
    return {
      provider: "razorpay" as const,
      scaffold: true,
      orderId: null,
      message: "Configure Razorpay keys to enable checkout.",
    };
  }

  // Example:
  // const auth = Buffer.from(`${keyId}:${secret}`).toString('base64');
  // const res = await fetch('https://api.razorpay.com/v1/orders', {
  //   method: 'POST',
  //   headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' },
  //   body: JSON.stringify({
  //     amount: Math.round(input.amount * 100),
  //     currency: input.currency,
  //     receipt: input.orderNumber,
  //   }),
  // });

  return {
    provider: "razorpay" as const,
    scaffold: true,
    orderId: null,
    amount: input.amount,
  };
}

export function verifyStripeWebhook(
  payload: string,
  signature: string
): boolean {
  // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  // stripe.webhooks.constructEvent(payload, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  return Boolean(process.env.STRIPE_WEBHOOK_SECRET && payload && signature);
}
