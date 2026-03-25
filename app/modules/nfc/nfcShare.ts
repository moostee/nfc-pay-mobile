import { Platform } from 'react-native';

export type NfcShareResult =
  | { ok: true }
  | { ok: false; reason: 'unsupported' | 'unavailable' | 'failed'; message: string };

// Expo Go doesn't support custom native NFC modules; this is a best-effort stub.
export async function shareIntentTokenOverNfc(_intentToken: string): Promise<NfcShareResult> {
  if (Platform.OS !== 'android') {
    return { ok: false, reason: 'unsupported', message: 'NFC sharing is Android-first (not available on this platform).' };
  }
  return {
    ok: false,
    reason: 'unavailable',
    message:
      'NFC sharing is not available in this build. For Android NFC, switch to a custom dev client / prebuild and integrate a native NFC library.',
  };
}

