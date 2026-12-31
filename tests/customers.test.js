import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createCustomer, setDefaultSource } from '../src/customers.js';

describe('customers', () => {
  it('createCustomer sends account_balance and returns customer balance', async () => {
    let capturedParams = null;
    const mockStripe = {
      customers: {
        create: async (params) => {
          capturedParams = params;
          return {
            id: 'cus_test789',
            email: params.email,
            name: params.name,
            account_balance: params.account_balance,
          };
        },
      },
    };

    const result = await createCustomer('test@example.com', 'Test User', 5000, mockStripe);

    assert.equal(capturedParams.account_balance, 5000);
    assert.equal(result.id, 'cus_test789');
    assert.equal(result.email, 'test@example.com');
    assert.equal(result.balance, 5000);
  });

  it('setDefaultSource sends default_source and returns defaultSource', async () => {
    let capturedParams = null;
    const mockStripe = {
      customers: {
        update: async (id, params) => {
          capturedParams = { id, ...params };
          return {
            id,
            default_source: params.default_source,
          };
        },
      },
    };

    const result = await setDefaultSource('cus_test789', 'src_abc123', mockStripe);

    assert.equal(capturedParams.id, 'cus_test789');
    assert.equal(capturedParams.default_source, 'src_abc123');
    assert.equal(result.id, 'cus_test789');
    assert.equal(result.defaultSource, 'src_abc123');
  });
});
