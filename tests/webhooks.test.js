import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { handleWebhook } from '../src/webhooks.js';

describe('webhooks', () => {
  it('handles invoice.payment_succeeded with date field', () => {
    const event = {
      type: 'invoice.payment_succeeded',
      data: {
        object: {
          id: 'in_test001',
          amount_due: 3000,
          created: 1700000000,
          status: 'paid',
        },
      },
    };

    const result = handleWebhook(event);
    assert.equal(result.invoiceId, 'in_test001');
    assert.equal(result.paidAt, 1700000000);
  });

  it('handles charge.succeeded with source object', () => {
    const event = {
      type: 'charge.succeeded',
      data: {
        object: {
          id: 'ch_test002',
          amount: 1500,
          source: { last4: '4242', brand: 'visa' },
        },
      },
    };

    const result = handleWebhook(event);
    assert.equal(result.chargeId, 'ch_test002');
    assert.equal(result.last4, '4242');
  });

  it('returns null for unknown event types', () => {
    const result = handleWebhook({ type: 'unknown.event', data: {} });
    assert.equal(result, null);
  });
});
