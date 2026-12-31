import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

/**
 * Creates a charge using the legacy source parameter.
 * This will break when Stripe renames source → payment_method.
 */
export async function createCharge(amount, currency, source, description, client = stripe) {
  const charge = await client.charges.create({
    amount,
    currency,
    source,
    description,
  });

  return {
    id: charge.id,
    amount: charge.amount,
    status: charge.status,
    source: charge.source,
  };
}

/**
 * Retrieves a charge and extracts payment details from the source object.
 */
export async function getChargeDetails(chargeId, client = stripe) {
  const charge = await client.charges.retrieve(chargeId);

  return {
    id: charge.id,
    amount: charge.amount,
    last4: charge.source?.last4,
    brand: charge.source?.brand,
    created: charge.created,
  };
}
