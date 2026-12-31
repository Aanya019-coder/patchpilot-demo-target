import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

/**
 * Creates a customer with account_balance (deprecated — renamed to balance).
 */
export async function createCustomer(email, name, accountBalance, client = stripe) {
  const customer = await client.customers.create({
    email,
    name,
    account_balance: accountBalance,
  });

  return {
    id: customer.id,
    email: customer.email,
    balance: customer.account_balance,
  };
}

/**
 * Updates the customer's default source (deprecated — renamed to default_payment_method).
 */
export async function setDefaultSource(customerId, sourceId, client = stripe) {
  const customer = await client.customers.update(customerId, {
    default_source: sourceId,
  });

  return {
    id: customer.id,
    defaultSource: customer.default_source,
  };
}
