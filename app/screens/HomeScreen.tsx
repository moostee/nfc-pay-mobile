import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getApiBaseUrl, useAppStore } from '../state/useAppStore';

export function HomeScreen({ navigation }: { navigation: { navigate: (name: string) => void } }) {
  const environment = useAppStore((s) => s.environment);
  const apiBaseUrlOverride = useAppStore((s) => s.apiBaseUrlOverride);

  const effectiveBaseUrl = useMemo(
    () => getApiBaseUrl({ environment, apiBaseUrlOverride }),
    [environment, apiBaseUrlOverride],
  );

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>NFCPay (MVP)</Text>
      <Text style={styles.muted}>Environment: {environment}</Text>
      <Text style={styles.muted}>API: {effectiveBaseUrl}</Text>

      <Pressable onPress={() => navigation.navigate('SettingsTab')} style={styles.btn}>
        <Text style={styles.btnText}>Open settings</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center', gap: 10 },
  h1: { fontSize: 22, fontWeight: '800' },
  muted: { color: '#555' },
  btn: { marginTop: 10, padding: 12, borderRadius: 10, backgroundColor: '#111', alignSelf: 'flex-start' },
  btnText: { color: '#fff', fontWeight: '700' },
});

