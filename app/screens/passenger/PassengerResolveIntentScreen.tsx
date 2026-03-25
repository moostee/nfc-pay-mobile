import React, { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { api } from '../../api/client';
import { useAppStore } from '../../state/useAppStore';

export function PassengerResolveIntentScreen({
  navigation,
  route,
}: {
  navigation: { navigate: (name: string, params: any) => void };
  route: { params: { intentToken: string } };
}) {
  const { intentToken } = route.params;
  const ensureDeviceId = useAppStore((s) => s.ensureDeviceId);

  const [loading, setLoading] = useState(true);
  const [resolved, setResolved] = useState<{
    paymentIntentId: string;
    merchantId: string;
    amount: number;
    currency: string;
    status: string;
    expiresAt: string;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const deviceId = ensureDeviceId();
        const res = await api.resolvePaymentIntent({ intentToken, deviceId });
        if (cancelled) return;
        setResolved(res.data);
      } catch (e: any) {
        if (cancelled) return;
        Alert.alert('Resolve failed', e?.message ?? 'Unknown error');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [ensureDeviceId, intentToken]);

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.h1}>Resolving…</Text>
        <Text style={styles.muted}>Please wait.</Text>
      </View>
    );
  }

  if (!resolved) {
    return (
      <View style={styles.container}>
        <Text style={styles.h1}>Could not resolve</Text>
        <Pressable onPress={() => navigation.navigate('PassengerReceiveToken', {})} style={styles.btn}>
          <Text style={styles.btnText}>Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Intent details</Text>
      <Text style={styles.muted}>Merchant: {resolved.merchantId}</Text>
      <Text style={styles.muted}>
        Amount: {resolved.amount} {resolved.currency}
      </Text>
      <Text style={styles.muted}>Status: {resolved.status}</Text>
      <Text style={styles.muted}>Expires: {resolved.expiresAt}</Text>

      <Pressable
        onPress={() => navigation.navigate('PassengerConfirmPay', { intentToken, resolved })}
        style={styles.btn}
      >
        <Text style={styles.btnText}>Confirm & pay</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 10 },
  h1: { fontSize: 18, fontWeight: '800' },
  muted: { color: '#555' },
  btn: { marginTop: 12, paddingVertical: 12, paddingHorizontal: 12, borderRadius: 10, backgroundColor: '#111' },
  btnText: { color: '#fff', fontWeight: '800', textAlign: 'center' },
});

