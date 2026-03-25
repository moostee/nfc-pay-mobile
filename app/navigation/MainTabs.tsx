import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { DriverStack } from './DriverStack';
import { PassengerStack } from './PassengerStack';
import { HistoryStack } from './HistoryStack';
import { RefundScreen } from '../screens/RefundScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { useAppStore } from '../state/useAppStore';

export type MainTabParamList = {
  HomeTab: undefined;
  HistoryTab: undefined;
  RefundTab: undefined;
  SettingsTab: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabs() {
  const role = useAppStore((s) => s.auth?.role);

  return (
    <Tab.Navigator screenOptions={{ headerShown: true }}>
      <Tab.Screen
        name="HomeTab"
        component={(role === 'driver' ? DriverStack : PassengerStack) as any}
        options={{ title: role === 'driver' ? 'Driver' : 'Passenger', headerShown: false }}
      />
      <Tab.Screen name="HistoryTab" component={HistoryStack as any} options={{ title: 'History', headerShown: false }} />
      <Tab.Screen name="RefundTab" component={RefundScreen as any} options={{ title: 'Refund' }} />
      <Tab.Screen name="SettingsTab" component={SettingsScreen as any} options={{ title: 'Settings' }} />
    </Tab.Navigator>
  );
}

