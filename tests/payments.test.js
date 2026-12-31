import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createCharge, getChargeDetails } from '../src/payments.js';

describe('payments', () => {
  it('createCharge sends source and returns charge details with source', async () => {
    let capturedParams = null;
    const mockStripe = {
      charges: {
        create: async (params) => {
          capturedParams = params;
          return {
            id: 'ch_test123',
            amount: params.amount,
            status: 'succeeded',
            source: { id: params.source, last4: '4242', brand: 'visa' },
          };
        },
      },
    };

    const result = await createCharge(2000, 'usd', 'src_test', 'Order #1', mockStripe);

    assert.equal(capturedParams.source, 'src_test');
    assert.equal(result.id, 'ch_test123');
    assert.equal(result.amount, 2000);
    assert.equal(result.status, 'succeeded');
    assert.equal(result.source?.last4, '4242');
  });

  it('getChargeDetails retrieves charge and extracts last4 and brand from source', async () => {
    const mockStripe = {
      charges: {
        retrieve: async (chargeId) => ({
          id: chargeId,
          amount: 5000,
          source: { last4: '1234', brand: 'mastercard' },
          created: 1700000000,
        }),
      },
    };

    const details = await getChargeDetails('ch_test456', mockStripe);

    assert.equal(details.id, 'ch_test456');
    assert.equal(details.amount, 5000);
    assert.equal(details.last4, '1234');
    assert.equal(details.brand, 'mastercard');
    assert.equal(details.created, 1700000000);
  });
});
