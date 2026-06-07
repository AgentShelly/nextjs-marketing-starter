import Stripe from "stripe";

function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error(
      "STRIPE_SECRET_KEY is not set. Add it to your environment variables."
    );
  }
  return new Stripe(key, {
    apiVersion: "2025-02-24.acacia",
    typescript: true,
    appInfo: {
      name: process.env.NEXT_PUBLIC_SITE_NAME ?? "My Site",
      version: "1.0.0",
      url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
    },
  });
}

// Lazy singleton — instantiated on first use, not at module load time
let _stripe: Stripe | null = null;
export function stripe(): Stripe {
  if (!_stripe) _stripe = getStripe();
  return _stripe;
}

export function calculateTotal(
  pricePerUnit: number,
  quantity: number,
  fee: number
): { subtotal: number; fee: number; total: number } {
  const subtotal = pricePerUnit * quantity;
  return { subtotal, fee, total: subtotal + fee };
}

export async function getCheckoutSession(sessionId: string) {
  return stripe().checkout.sessions.retrieve(sessionId, {
    expand: ["line_items", "customer_details"],
  });
}
