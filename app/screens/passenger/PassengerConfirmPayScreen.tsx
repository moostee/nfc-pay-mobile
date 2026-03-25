import React, { useState } from 'react';
import { Alert, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Constants from 'expo-constants';

import { api, createIdempotencyKey } from '../../api/client';
import { useAppStore } from '../../state/useAppStore';

export function PassengerConfirmPayScreen({
  navigation,
  route,
}: {
  navigation: { navigate: (name: string, params: any) => void };
  route: {
    params: {
      intentToken: string;
      resolved: { paymentIntentId: string; merchantId: string; amount: number; currency: string; status: string; expiresAt: string };
    };
  };
}) {
  const { intentToken, resolved } = route.params;
  const ensureDeviceId = useAppStore((s) => s.ensureDeviceId);
  const addReceipt = useAppStore((s) => s.addReceipt);

  const [loading, setLoading] = useState(false);

  const pay = async () => {
    try {
      setLoading(true);
      const deviceId = ensureDeviceId();
      const idempotencyKey = createIdempotencyKey();
      const appVersion = Constants.expoConfig?.version ?? '1.0.0';

      const res = await api.executePaymentAttempt(
        {
          intentToken,
          deviceId,
          devicePlatform: Platform.OS,
          appVersion,
        },
        idempotencyKey,
      );

      const receiptId = res.data.paymentAttemptId;
      addReceipt({
        id: receiptId,
        paymentIntentId: res.data.paymentIntentId,
        status: res.data.status,
        completedAt: res.data.completedAt ?? null,
        debitLedgerEntryId: res.data.debitLedgerEntryId ?? null,
        creditLedgerEntryId: res.data.creditLedgerEntryId ?? null,
        merchantId: resolved.merchantId,
        amount: resolved.amount,
        currency: resolved.currency,
        expiresAt: resolved.expiresAt,
        createdAt: new Date().toISOString(),
      });

      navigation.navigate('PassengerReceipt', { receiptId });
    } catch (e: any) {
      Alert.alert('Payment failed', e?.message ?? 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Confirm payment</Text>
      <Text style={styles.muted}>Merchant: {resolved.merchantId}</Text>
      <Text style={styles.muted}>
        Amount: {resolved.amount} {resolved.currency}
      </Text>
      <Text style={styles.muted}>Expires: {resolved.expiresAt}</Text>

      <Pressable onPress={pay} disabled={loading} style={[styles.btn, loading && styles.btnDisabled]}>
        <Text style={styles.btnText}>{loading ? 'Paying…' : 'Pay now'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 10 },
  h1: { fontSize: 18, fontWeight: '800' },
  muted: { color: '#555' },
  btn: { marginTop: 12, paddingVertical: 12, paddingHorizontal: 12, borderRadius: 10, backgroundColor: '#111' },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: '#fff', fontWeight: '800', textAlign: 'center' },
});

