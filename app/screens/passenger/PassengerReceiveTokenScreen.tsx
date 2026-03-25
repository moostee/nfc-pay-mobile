import React, { useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Camera, type BarCodeScanningResult } from 'expo-camera';

import { parseIntentToken } from '../../utils/token';

export function PassengerReceiveTokenScreen({ navigation }: { navigation: { navigate: (name: string, params: any) => void } }) {
  const [input, setInput] = useState('');
  const [scanning, setScanning] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);

  const parsed = useMemo(() => parseIntentToken(input), [input]);

  const go = (raw: string) => {
    const p = parseIntentToken(raw);
    if ('error' in p) {
      Alert.alert('Invalid token', p.error);
      return;
    }
    navigation.navigate('PassengerResolveIntent', { intentToken: p.intentToken });
  };

  const onScanned = (result: BarCodeScanningResult) => {
    if (!result?.data) return;
    setScanning(false);
    go(String(result.data));
  };

  if (scanning) {
    return (
      <View style={styles.cameraWrap}>
        <Camera
          style={StyleSheet.absoluteFill}
          type={'back' as any}
          onBarCodeScanned={onScanned}
          barCodeScannerSettings={{ barCodeTypes: ['qr' as any] }}
        />
        <View style={styles.cameraOverlay}>
          <Text style={styles.cameraText}>Scan QR</Text>
          <Pressable onPress={() => setScanning(false)} style={[styles.btn, styles.btnSecondary]}>
            <Text style={[styles.btnText, styles.btnSecondaryText]}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Receive token</Text>

      <Text style={styles.label}>Paste token or deeplink</Text>
      <TextInput
        value={input}
        onChangeText={setInput}
        placeholder="intentToken or nfcpay://pay?t=..."
        autoCapitalize="none"
        autoCorrect={false}
        style={styles.input}
      />

      <View style={styles.row}>
        <Pressable
          onPress={async () => {
            if (hasCameraPermission !== true) {
              const res = await Camera.requestCameraPermissionsAsync();
              setHasCameraPermission(res.granted);
              if (!res.granted) {
                Alert.alert('Camera permission', 'Camera permission is required to scan QR codes.');
                return;
              }
            }
            setScanning(true);
          }}
          style={[styles.btn, styles.btnSecondary]}
        >
          <Text style={[styles.btnText, styles.btnSecondaryText]}>Scan QR</Text>
        </Pressable>

        <Pressable
          onPress={() => go(input)}
          disabled={'error' in parsed}
          style={[styles.btn, ('error' in parsed) && styles.btnDisabled]}
        >
          <Text style={styles.btnText}>Continue</Text>
        </Pressable>
      </View>

      {'error' in parsed ? (
        <Text style={styles.muted}>Tip: scan a QR or paste a deeplink/token.</Text>
      ) : (
        <Text style={styles.muted}>Parsed token: {parsed.intentToken}</Text>
      )}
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
  row: { flexDirection: 'row', gap: 10, marginTop: 10 },
  btn: { flex: 1, paddingVertical: 12, paddingHorizontal: 12, borderRadius: 10, backgroundColor: '#111' },
  btnSecondary: { backgroundColor: '#eee' },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: '#fff', fontWeight: '800', textAlign: 'center' },
  btnSecondaryText: { color: '#111' },
  muted: { marginTop: 10, color: '#555' },

  cameraWrap: { flex: 1, backgroundColor: '#000' },
  cameraOverlay: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    gap: 12,
  },
  cameraText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});

