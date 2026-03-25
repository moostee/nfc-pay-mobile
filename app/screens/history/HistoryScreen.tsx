import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppStore } from '../../state/useAppStore';

export function HistoryScreen({ navigation }: { navigation: { navigate: (name: string, params: any) => void } }) {
  const receipts = useAppStore((s) => s.receipts);
  const clearReceipts = useAppStore((s) => s.clearReceipts);

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.h1}>Receipts</Text>
        <Pressable onPress={clearReceipts} style={[styles.btn, styles.btnSecondary]} disabled={receipts.length === 0}>
          <Text style={[styles.btnText, styles.btnSecondaryText]}>Clear</Text>
        </Pressable>
      </View>

      {receipts.length === 0 ? (
        <Text style={styles.muted}>No local receipts yet.</Text>
      ) : (
        <FlatList
          data={receipts}
          keyExtractor={(r) => r.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => navigation.navigate('HistoryReceipt', { receiptId: item.id })}
              style={styles.card}
            >
              <Text style={styles.cardTitle}>
                {item.amount} {item.currency} · {item.status}
              </Text>
              <Text style={styles.cardSub}>attempt: {item.id}</Text>
              <Text style={styles.cardSub}>intent: {item.paymentIntentId}</Text>
              <Text style={styles.cardSub}>at: {item.createdAt}</Text>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  h1: { fontSize: 18, fontWeight: '800' },
  muted: { color: '#555' },
  list: { gap: 10, paddingBottom: 20 },
  card: { borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 12, backgroundColor: '#fff' },
  cardTitle: { fontWeight: '800', color: '#111' },
  cardSub: { color: '#555', marginTop: 2 },
  btn: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: 10, backgroundColor: '#111' },
  btnSecondary: { backgroundColor: '#eee' },
  btnText: { color: '#fff', fontWeight: '800' },
  btnSecondaryText: { color: '#111' },
});

