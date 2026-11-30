import { describe, expect, it } from 'vitest';
import { conclusionBlockers, orderDaysLeft, shouldAutoConclude } from './orders.service.js';

describe('conclusionBlockers', () => {
  it('só libera com pagamento 100% e pedido entregue', () => {
    expect(conclusionBlockers({ stages: ['ENTREGUE'], paymentStatus: 'PAGO' })).toEqual([]);
    expect(conclusionBlockers({ stages: ['ENTREGUE'], paymentStatus: 'PENDENTE' })).toHaveLength(1);
    expect(conclusionBlockers({ stages: [], paymentStatus: 'PAGO' })).toHaveLength(1);
    expect(conclusionBlockers({ stages: [] })).toHaveLength(2);
  });
});

describe('shouldAutoConclude', () => {
  const pending = { status: 'PENDENTE', stages: ['ENTREGUE'], paymentStatus: 'PENDENTE' };
  const ready = { ...pending, paymentStatus: 'PAGO' };

  it('conclui só na mudança que resolve a última pendência', () => {
    expect(shouldAutoConclude(pending, ready)).toBe(true);
    expect(shouldAutoConclude(pending, pending)).toBe(false);
    expect(shouldAutoConclude(ready, ready)).toBe(false); // reaberto
    expect(shouldAutoConclude(pending, { ...ready, status: 'CONCLUIDO' })).toBe(false);
  });
});

describe('orderDaysLeft', () => {
  it('pedido entregue não fica atrasado', () => {
    expect(orderDaysLeft({ stages: [], deliveryDate: '2000-01-01' })).toBeLessThan(0);
    expect(orderDaysLeft({ stages: ['ENTREGUE'], deliveryDate: '2000-01-01' })).toBeGreaterThan(29);
  });
});
