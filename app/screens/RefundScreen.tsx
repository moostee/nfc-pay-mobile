import React from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { FEATURES } from '../config/features';

export function RefundScreen() {
  const [attemptId, setAttemptId] = React.useState('');

  const enabled = FEATURES.refundsEnabled;

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Refunds (placeholder)</Text>
      <Text style={styles.muted}>
        Refunds are feature-flagged off in MVP. This screen is a scaffold for a future `POST /v1/refunds`.
      </Text>

      <Text style={styles.label}>paymentAttemptId</Text>
      <TextInput
        value={attemptId}
        onChangeText={setAttemptId}
        placeholder="uuid"
        autoCapitalize="none"
        autoCorrect={false}
        style={styles.input}
      />

      <Pressable
        onPress={() => {
          if (!enabled) {
            Alert.alert('Refunds disabled', 'This is a placeholder in MVP.');
            return;
          }
          Alert.alert('Not implemented', 'Refund endpoint is not wired up yet.');
        }}
        disabled={!enabled}
        style={[styles.btn, !enabled && styles.btnDisabled]}
      >
        <Text style={styles.btnText}>{enabled ? 'Submit refund' : 'Submit refund (disabled)'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 10 },
  h1: { fontSize: 18, fontWeight: '800' },
  muted: { color: '#555' },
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
});

