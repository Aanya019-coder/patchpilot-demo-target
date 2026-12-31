/**
 * Handles Stripe webhook events.
 * References invoice.date which was renamed to invoice.created.
 */
export function handleWebhook(event) {
  switch (event.type) {
    case 'invoice.payment_succeeded': {
      const invoice = event.data.object;
      console.log(`Invoice ${invoice.id} paid on ${new Date(invoice.created * 1000).toISOString()}`);
      return {
        invoiceId: invoice.id,
        amount: invoice.amount_due,
        paidAt: invoice.created,
        status: invoice.status,
      };
    }

    case 'charge.succeeded': {
      const charge = event.data.object;
      console.log(`Charge ${charge.id} succeeded via ${charge.source?.brand}`);
      return {
        chargeId: charge.id,
        amount: charge.amount,
        last4: charge.source?.last4,
      };
    }

    default:
      return null;
  }
}
