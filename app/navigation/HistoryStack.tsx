import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { HistoryScreen } from '../screens/history/HistoryScreen';
import { HistoryReceiptScreen } from '../screens/history/HistoryReceiptScreen';

export type HistoryStackParamList = {
  HistoryList: undefined;
  HistoryReceipt: { receiptId: string };
};

const Stack = createNativeStackNavigator<HistoryStackParamList>();

export function HistoryStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HistoryList" component={HistoryScreen as any} options={{ title: 'History' }} />
      <Stack.Screen name="HistoryReceipt" component={HistoryReceiptScreen as any} options={{ title: 'Receipt' }} />
    </Stack.Navigator>
  );
}

