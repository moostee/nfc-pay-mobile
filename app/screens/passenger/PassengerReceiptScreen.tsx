import React, { useMemo } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppStore } from '../../state/useAppStore';

export function PassengerReceiptScreen({
  navigation,
  route,
}: {
  navigation: { navigate: (name: string, params: any) => void };
  route: { params: { receiptId: string } };
}) {
  const { receiptId } = route.params;
  const receipts = useAppStore((s) => s.receipts);

  const receipt = useMemo(() => receipts.find((r) => r.id === receiptId), [receipts, receiptId]);

  if (!receipt) {
    return (
      <View style={styles.container}>
        <Text style={styles.h1}>Receipt not found</Text>
        <Pressable onPress={() => navigation.navigate('PassengerReceiveToken', {})} style={styles.btn}>
          <Text style={styles.btnText}>Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Receipt</Text>

      <Text style={styles.label}>Payment attempt</Text>
      <Text selectable style={styles.mono}>
        {receipt.id}
      </Text>

      <Text style={styles.label}>Status</Text>
      <Text style={styles.muted}>{receipt.status}</Text>

      <Text style={styles.label}>Amount</Text>
      <Text style={styles.muted}>
        {receipt.amount} {receipt.currency}
      </Text>

      <Text style={styles.label}>Ledger refs</Text>
      <Text style={styles.muted}>debit: {receipt.debitLedgerEntryId ?? '-'}</Text>
      <Text style={styles.muted}>credit: {receipt.creditLedgerEntryId ?? '-'}</Text>

      <Pressable onPress={() => navigation.navigate('PassengerReceiveToken', {})} style={styles.btn}>
        <Text style={styles.btnText}>New payment</Text>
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
  btn: { marginTop: 12, paddingVertical: 12, paddingHorizontal: 12, borderRadius: 10, backgroundColor: '#111' },
  btnText: { color: '#fff', fontWeight: '800', textAlign: 'center' },
});

