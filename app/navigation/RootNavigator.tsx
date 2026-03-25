import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { MainTabs } from './MainTabs';
import { AuthScreen } from '../screens/AuthScreen';
import { useAppStore } from '../state/useAppStore';

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const auth = useAppStore((s) => s.auth);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!auth ? (
          <Stack.Screen name="Auth" component={AuthScreen as any} />
        ) : (
          <Stack.Screen name="Main" component={MainTabs as any} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

