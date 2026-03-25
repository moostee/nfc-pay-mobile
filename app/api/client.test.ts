import { api } from './client';
import { useAppStore } from '../state/useAppStore';

describe('api client headers', () => {
  beforeEach(() => {
    useAppStore.setState({
      environment: 'dev',
      apiBaseUrlOverride: 'http://example.test',
      auth: { userId: '11111111-1111-1111-1111-111111111111', role: 'passenger' },
    } as any);
  });

  it('injects correlation + auth headers', async () => {
    const fetchMock = jest.fn(async (_url: any, init: any) => {
      return {
        ok: true,
        status: 200,
        text: async () => JSON.stringify({ paymentIntentId: 'x', merchantId: 'm', amount: 1, currency: 'USD', status: 'Open', expiresAt: new Date().toISOString() }),
      } as any;
    });
    (global as any).fetch = fetchMock;

    await api.resolvePaymentIntent({ intentToken: 'tok', deviceId: '22222222-2222-2222-2222-222222222222' });

    const [, init] = fetchMock.mock.calls[0];
    expect(init?.headers?.['X-User-Id']).toBe('11111111-1111-1111-1111-111111111111');
    expect(init?.headers?.['X-Role']).toBe('passenger');
    expect(typeof init?.headers?.['X-Correlation-Id']).toBe('string');
    expect(init.headers['X-Correlation-Id'].length).toBeGreaterThan(10);
  });

  it('adds Idempotency-Key on execute', async () => {
    const fetchMock = jest.fn(async (_url: any, init: any) => {
      return {
        ok: true,
        status: 200,
        text: async () => JSON.stringify({ paymentAttemptId: 'a', paymentIntentId: 'i', status: 'Completed' }),
      } as any;
    });
    (global as any).fetch = fetchMock;

    await api.executePaymentAttempt(
      { intentToken: 'tok', deviceId: 'd', devicePlatform: 'ios', appVersion: '1.0.0' },
      'idem-123',
    );

    const [, init] = fetchMock.mock.calls[0];
    expect(init?.headers?.['Idempotency-Key']).toBe('idem-123');
  });
});

