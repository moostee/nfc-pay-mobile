export function parseIntentToken(input: string): { intentToken: string } | { error: string } {
  const raw = input.trim();
  if (!raw) return { error: 'Empty input' };

  // Accept raw token.
  if (!raw.includes('://') && !raw.includes('?') && raw.length >= 10) {
    return { intentToken: raw };
  }

  try {
    // Handles nfcpay://pay?t=... and https://...?...t=...
    const url = new URL(raw);
    const t = url.searchParams.get('t') ?? url.searchParams.get('token') ?? url.searchParams.get('intentToken');
    if (t && t.trim()) return { intentToken: t.trim() };
  } catch {
    // fallthrough
  }

  // Very small fallback: try to find "?t=" anywhere.
  const match = raw.match(/[?&]t=([^&]+)/);
  if (match?.[1]) return { intentToken: decodeURIComponent(match[1]) };

  return { error: 'Could not extract intentToken' };
}

