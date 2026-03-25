import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { PassengerReceiveTokenScreen } from '../screens/passenger/PassengerReceiveTokenScreen';
import { PassengerResolveIntentScreen } from '../screens/passenger/PassengerResolveIntentScreen';
import { PassengerConfirmPayScreen } from '../screens/passenger/PassengerConfirmPayScreen';
import { PassengerReceiptScreen } from '../screens/passenger/PassengerReceiptScreen';

export type PassengerStackParamList = {
  PassengerReceiveToken: undefined;
  PassengerResolveIntent: { intentToken: string };
  PassengerConfirmPay: { intentToken: string; resolved: { paymentIntentId: string; merchantId: string; amount: number; currency: string; status: string; expiresAt: string } };
  PassengerReceipt: { receiptId: string };
};

const Stack = createNativeStackNavigator<PassengerStackParamList>();

export function PassengerStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="PassengerReceiveToken" component={PassengerReceiveTokenScreen as any} options={{ title: 'Receive token' }} />
      <Stack.Screen name="PassengerResolveIntent" component={PassengerResolveIntentScreen as any} options={{ title: 'Resolve intent' }} />
      <Stack.Screen name="PassengerConfirmPay" component={PassengerConfirmPayScreen as any} options={{ title: 'Confirm & pay' }} />
      <Stack.Screen name="PassengerReceipt" component={PassengerReceiptScreen as any} options={{ title: 'Receipt' }} />
    </Stack.Navigator>
  );
}

