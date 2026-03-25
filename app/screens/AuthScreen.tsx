import React, { useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import type { Role } from '../state/useAppStore';
import { useAppStore } from '../state/useAppStore';

export function AuthScreen() {
  const existingAuth = useAppStore((s) => s.auth);
  const setAuth = useAppStore((s) => s.setAuth);

  const [userId, setUserId] = useState(existingAuth?.userId ?? '');
  const [merchantId, setMerchantId] = useState(existingAuth?.merchantId ?? '');
  const [role, setRole] = useState<Role>(existingAuth?.role ?? 'driver');

  const canContinue = useMemo(() => userId.trim().length > 0, [userId]);

  const save = () => {
    const trimmedUserId = userId.trim();
    if (!trimmedUserId) {
      Alert.alert('Missing user id', 'Enter a value for X-User-Id.');
      return;
    }

    const trimmedMerchantId = merchantId.trim();
    setAuth({
      userId: trimmedUserId,
      role,
      merchantId: trimmedMerchantId ? trimmedMerchantId : undefined,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Auth stub (MVP)</Text>
      <Text style={styles.muted}>
        This is a local-only stub that sets request headers.
      </Text>

      <Text style={styles.h2}>Role</Text>
      <View style={styles.rowWrap}>
        {(['driver', 'passenger'] as const).map((r) => {
          const selected = r === role;
          return (
            <Pressable
              key={r}
              onPress={() => setRole(r)}
              style={[styles.pill, selected && styles.pillSelected]}
            >
              <Text style={[styles.pillText, selected && styles.pillTextSelected]}>{r}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.h2}>X-User-Id</Text>
      <TextInput
        value={userId}
        onChangeText={setUserId}
        placeholder="uuid (or any non-empty string for now)"
        autoCapitalize="none"
        autoCorrect={false}
        style={styles.input}
      />

      <Text style={styles.h2}>merchantId (optional)</Text>
      <TextInput
        value={merchantId}
        onChangeText={setMerchantId}
        placeholder="merchant_123"
        autoCapitalize="none"
        autoCorrect={false}
        style={styles.input}
      />

      <Pressable onPress={save} disabled={!canContinue} style={[styles.btn, !canContinue && styles.btnDisabled]}>
        <Text style={styles.btnText}>Continue</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  h1: { fontSize: 22, fontWeight: '800' },
  h2: { fontSize: 16, fontWeight: '700', marginTop: 8 },
  muted: { color: '#555' },
  rowWrap: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  pill: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#bbb',
    backgroundColor: '#fff',
  },
  pillSelected: { borderColor: '#111', backgroundColor: '#111' },
  pillText: { color: '#111', fontWeight: '600' },
  pillTextSelected: { color: '#fff' },
  input: {
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  btn: { marginTop: 8, paddingVertical: 12, paddingHorizontal: 12, borderRadius: 10, backgroundColor: '#111' },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: '#fff', fontWeight: '800', textAlign: 'center' },
});

