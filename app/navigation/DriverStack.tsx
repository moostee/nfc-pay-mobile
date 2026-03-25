import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { DriverCreateIntentScreen } from '../screens/driver/DriverCreateIntentScreen';
import { DriverShareTokenScreen } from '../screens/driver/DriverShareTokenScreen';

export type DriverStackParamList = {
  DriverCreateIntent: undefined;
  DriverShareToken: { intentToken: string; paymentIntentId: string; expiresAt: string };
};

const Stack = createNativeStackNavigator<DriverStackParamList>();

export function DriverStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="DriverCreateIntent" component={DriverCreateIntentScreen as any} options={{ title: 'Create intent' }} />
      <Stack.Screen name="DriverShareToken" component={DriverShareTokenScreen as any} options={{ title: 'Share token' }} />
    </Stack.Navigator>
  );
}

