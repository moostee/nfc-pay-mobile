import React, { useMemo, useState } from 'react';
import { Alert, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { ENVIRONMENTS, type EnvironmentName } from '../config/environments';
import { getApiBaseUrl, type Role, useAppStore } from '../state/useAppStore';

export function SettingsScreen() {
  const environment = useAppStore((s) => s.environment);
  const apiBaseUrlOverride = useAppStore((s) => s.apiBaseUrlOverride);
  const setEnvironment = useAppStore((s) => s.setEnvironment);
  const setApiBaseUrlOverride = useAppStore((s) => s.setApiBaseUrlOverride);
  const auth = useAppStore((s) => s.auth);
  const setAuth = useAppStore((s) => s.setAuth);

  const effectiveBaseUrl = useMemo(
    () => getApiBaseUrl({ environment, apiBaseUrlOverride }),
    [environment, apiBaseUrlOverride],
  );

  const [overrideDraft, setOverrideDraft] = useState(apiBaseUrlOverride ?? '');
  const [userIdDraft, setUserIdDraft] = useState(auth?.userId ?? '');
  const [merchantIdDraft, setMerchantIdDraft] = useState(auth?.merchantId ?? '');
  const [roleDraft, setRoleDraft] = useState<Role>(auth?.role ?? 'driver');

  const applyOverride = () => {
    const trimmed = overrideDraft.trim();
    if (!trimmed) {
      setApiBaseUrlOverride(undefined);
      return;
    }
    if (!/^https?:\/\//i.test(trimmed)) {
      Alert.alert('Invalid URL', 'Base URL must start with http:// or https://');
      return;
    }
    setApiBaseUrlOverride(trimmed);
  };

  const envOptions: EnvironmentName[] = ['dev', 'stage', 'prod'];

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Settings</Text>

      <Text style={styles.h2}>Auth stub</Text>
      <Text style={styles.muted}>Used to set request headers: X-User-Id and X-Role.</Text>

      <Text style={styles.label}>Role</Text>
      <View style={styles.rowWrap}>
        {(['driver', 'passenger'] as const).map((r) => {
          const selected = r === roleDraft;
          return (
            <Pressable
              key={r}
              onPress={() => setRoleDraft(r)}
              style={[styles.pill, selected && styles.pillSelected]}
            >
              <Text style={[styles.pillText, selected && styles.pillTextSelected]}>{r}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.label}>X-User-Id</Text>
      <TextInput
        value={userIdDraft}
        onChangeText={setUserIdDraft}
        placeholder="uuid (or any non-empty string)"
        autoCapitalize="none"
        autoCorrect={false}
        style={styles.input}
      />

      <Text style={styles.label}>merchantId (optional)</Text>
      <TextInput
        value={merchantIdDraft}
        onChangeText={setMerchantIdDraft}
        placeholder="merchant_123"
        autoCapitalize="none"
        autoCorrect={false}
        style={styles.input}
      />

      <View style={styles.row}>
        <Pressable
          onPress={() => {
            const trimmedUserId = userIdDraft.trim();
            if (!trimmedUserId) {
              Alert.alert('Missing user id', 'Enter a value for X-User-Id.');
              return;
            }
            const trimmedMerchantId = merchantIdDraft.trim();
            setAuth({
              userId: trimmedUserId,
              role: roleDraft,
              merchantId: trimmedMerchantId ? trimmedMerchantId : undefined,
            });
          }}
          style={styles.btn}
        >
          <Text style={styles.btnText}>Save auth</Text>
        </Pressable>
        <Pressable
          onPress={() => {
            setUserIdDraft('');
            setMerchantIdDraft('');
            setRoleDraft('driver');
            setAuth(undefined);
          }}
          style={[styles.btn, styles.btnSecondary]}
        >
          <Text style={[styles.btnText, styles.btnSecondaryText]}>Sign out</Text>
        </Pressable>
      </View>

      <Text style={styles.h2}>Environment</Text>
      <View style={styles.rowWrap}>
        {envOptions.map((env) => {
          const selected = env === environment;
          return (
            <Pressable
              key={env}
              onPress={() => setEnvironment(env)}
              style={[styles.pill, selected && styles.pillSelected]}
            >
              <Text style={[styles.pillText, selected && styles.pillTextSelected]}>{env}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.muted}>
        Default base URL for {environment}: {ENVIRONMENTS[environment].apiBaseUrl}
      </Text>

      <Text style={styles.h2}>API base URL override</Text>
      <TextInput
        value={overrideDraft}
        onChangeText={setOverrideDraft}
        placeholder="e.g. http://192.168.1.10:8080"
        autoCapitalize="none"
        autoCorrect={false}
        inputMode="url"
        style={styles.input}
      />
      <View style={styles.row}>
        <Pressable onPress={applyOverride} style={styles.btn}>
          <Text style={styles.btnText}>Apply override</Text>
        </Pressable>
        <Pressable
          onPress={() => {
            setOverrideDraft('');
            setApiBaseUrlOverride(undefined);
          }}
          style={[styles.btn, styles.btnSecondary]}
        >
          <Text style={[styles.btnText, styles.btnSecondaryText]}>Clear</Text>
        </Pressable>
      </View>

      <Text style={styles.h2}>Effective API base URL</Text>
      <Text selectable style={styles.mono}>
        {effectiveBaseUrl}
      </Text>

      <Text style={styles.muted}>
        Platform: {Platform.OS}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  h1: { fontSize: 22, fontWeight: '700' },
  h2: { fontSize: 16, fontWeight: '700', marginTop: 8 },
  label: { fontSize: 13, fontWeight: '700', color: '#333' },
  muted: { color: '#555' },
  mono: { fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }), color: '#111' },
  row: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  rowWrap: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  pill: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#bbb',
    backgroundColor: '#fff',
  },
  pillSelected: {
    borderColor: '#111',
    backgroundColor: '#111',
  },
  pillText: { color: '#111', fontWeight: '600' },
  pillTextSelected: { color: '#fff' },
  input: {
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  btn: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#111',
  },
  btnText: { color: '#fff', fontWeight: '700' },
  btnSecondary: { backgroundColor: '#eee' },
  btnSecondaryText: { color: '#111' },
});

