import React, { useMemo, useState } from 'react';
import { Alert, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

import { shareIntentTokenOverNfc } from '../../modules/nfc/nfcShare';

export function DriverShareTokenScreen({ route }: { route: { params: { intentToken: string; paymentIntentId: string; expiresAt: string } } }) {
  const { intentToken, paymentIntentId, expiresAt } = route.params;
  const [nfcBusy, setNfcBusy] = useState(false);

  const deeplink = useMemo(() => `nfcpay://pay?t=${encodeURIComponent(intentToken)}`, [intentToken]);

  const shareNfc = async () => {
    try {
      setNfcBusy(true);
      const res = await shareIntentTokenOverNfc(intentToken);
      if (!res.ok) {
        Alert.alert('NFC', res.message);
        return;
      }
      Alert.alert('NFC', 'Shared.');
    } catch (e: any) {
      Alert.alert('NFC', e?.message ?? 'Failed');
    } finally {
      setNfcBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Share token</Text>
      <Text style={styles.muted}>Intent: {paymentIntentId}</Text>
      <Text style={styles.muted}>Expires: {expiresAt}</Text>

      <View style={styles.qrWrap}>
        <QRCode value={deeplink} size={220} />
      </View>

      <Text style={styles.label}>Deeplink / QR contents</Text>
      <Text selectable style={styles.mono}>
        {deeplink}
      </Text>

      <Text style={styles.label}>Raw token</Text>
      <Text selectable style={styles.mono}>
        {intentToken}
      </Text>

      <Pressable
        onPress={shareNfc}
        disabled={nfcBusy}
        style={[styles.btn, styles.btnSecondary, nfcBusy && styles.btnDisabled]}
      >
        <Text style={[styles.btnText, styles.btnSecondaryText]}>
          {Platform.OS === 'android' ? (nfcBusy ? 'Starting NFC…' : 'Share over NFC (Android)') : 'Share over NFC (Android only)'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 10 },
  h1: { fontSize: 18, fontWeight: '800' },
  label: { fontSize: 13, fontWeight: '700', color: '#333', marginTop: 6 },
  muted: { color: '#555' },
  mono: { fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }), color: '#111' },
  qrWrap: { paddingVertical: 14, alignItems: 'center' },
  btn: { marginTop: 8, paddingVertical: 12, paddingHorizontal: 12, borderRadius: 10, backgroundColor: '#111' },
  btnSecondary: { backgroundColor: '#eee' },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: '#fff', fontWeight: '800', textAlign: 'center' },
  btnSecondaryText: { color: '#111' },
});

