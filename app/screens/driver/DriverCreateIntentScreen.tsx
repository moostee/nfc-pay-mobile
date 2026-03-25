import React, { useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { api } from '../../api/client';
import { useAppStore } from '../../state/useAppStore';

export function DriverCreateIntentScreen({ navigation }: { navigation: { navigate: (name: string, params: any) => void } }) {
  const auth = useAppStore((s) => s.auth);

  const [amount, setAmount] = useState('12.50');
  const [currency, setCurrency] = useState('USD');
  const [merchantId, setMerchantId] = useState(auth?.merchantId ?? '');
  const [expiresInSeconds, setExpiresInSeconds] = useState('180');
  const [loading, setLoading] = useState(false);

  const canSubmit = useMemo(() => {
    const a = Number(amount);
    const ttl = Number(expiresInSeconds);
    return !!merchantId.trim() && Number.isFinite(a) && a > 0 && Number.isInteger(ttl) && ttl > 0;
  }, [amount, expiresInSeconds, merchantId]);

  const submit = async () => {
    try {
      setLoading(true);
      const res = await api.createPaymentIntent({
        merchantId: merchantId.trim(),
        amount: Number(amount),
        currency: currency.trim() || 'USD',
        expiresInSeconds: Number(expiresInSeconds),
      });

      navigation.navigate('DriverShareToken', {
        intentToken: res.data.intentToken,
        paymentIntentId: res.data.paymentIntentId,
        expiresAt: res.data.expiresAt,
      });
    } catch (e: any) {
      Alert.alert('Create intent failed', e?.message ?? 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Create a payment intent</Text>

      <Text style={styles.label}>Amount</Text>
      <TextInput value={amount} onChangeText={setAmount} keyboardType="decimal-pad" style={styles.input} />

      <Text style={styles.label}>Currency</Text>
      <TextInput value={currency} onChangeText={setCurrency} autoCapitalize="characters" style={styles.input} />

      <Text style={styles.label}>merchantId</Text>
      <TextInput
        value={merchantId}
        onChangeText={setMerchantId}
        autoCapitalize="none"
        autoCorrect={false}
        placeholder="uuid"
        style={styles.input}
      />

      <Text style={styles.label}>expiresInSeconds</Text>
      <TextInput value={expiresInSeconds} onChangeText={setExpiresInSeconds} keyboardType="number-pad" style={styles.input} />

      <Pressable onPress={submit} disabled={!canSubmit || loading} style={[styles.btn, (!canSubmit || loading) && styles.btnDisabled]}>
        <Text style={styles.btnText}>{loading ? 'Creating…' : 'Create & share'}</Text>
      </Pressable>

      <Text style={styles.muted}>
        Your current role must be <Text style={styles.bold}>driver</Text> or the backend will return 401.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 10 },
  h1: { fontSize: 18, fontWeight: '800' },
  label: { fontSize: 13, fontWeight: '700', color: '#333', marginTop: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  btn: { marginTop: 12, paddingVertical: 12, paddingHorizontal: 12, borderRadius: 10, backgroundColor: '#111' },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: '#fff', fontWeight: '800', textAlign: 'center' },
  muted: { marginTop: 10, color: '#555' },
  bold: { fontWeight: '800', color: '#111' },
});

