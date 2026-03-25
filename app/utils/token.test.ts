import { parseIntentToken } from './token';

describe('parseIntentToken', () => {
  it('accepts raw token', () => {
    const res = parseIntentToken('tok_1234567890');
    expect('intentToken' in res).toBe(true);
    if ('intentToken' in res) expect(res.intentToken).toBe('tok_1234567890');
  });

  it('extracts token from nfcpay deeplink', () => {
    const res = parseIntentToken('nfcpay://pay?t=abc123');
    expect('intentToken' in res).toBe(true);
    if ('intentToken' in res) expect(res.intentToken).toBe('abc123');
  });

  it('extracts token from https fallback', () => {
    const res = parseIntentToken('https://example.com/pay?t=hello-world');
    expect('intentToken' in res).toBe(true);
    if ('intentToken' in res) expect(res.intentToken).toBe('hello-world');
  });

  it('returns error on empty', () => {
    const res = parseIntentToken('   ');
    expect('error' in res).toBe(true);
  });
});

