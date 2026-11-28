import { describe, expect, it } from 'vitest';
import { conclusionBlockers } from './orders.service.js';

describe('conclusionBlockers', () => {
  it('só libera com pagamento 100% e pedido entregue', () => {
    expect(conclusionBlockers({ stages: ['ENTREGUE'], paymentStatus: 'PAGO' })).toEqual([]);
    expect(conclusionBlockers({ stages: ['ENTREGUE'], paymentStatus: 'PENDENTE' })).toHaveLength(1);
    expect(conclusionBlockers({ stages: [], paymentStatus: 'PAGO' })).toHaveLength(1);
    expect(conclusionBlockers({ stages: [] })).toHaveLength(2);
  });
});
