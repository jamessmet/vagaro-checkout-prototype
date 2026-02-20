import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CalendarScreen } from '../screens/CalendarScreen';
import { CheckoutScreen } from '../screens/CheckoutScreen';
import { TapToPayScreen } from '../screens/TapToPayScreen';
import { TipScreen } from '../screens/TipScreen';
import { CompletionScreen } from '../screens/CompletionScreen';

const Stack = createNativeStackNavigator();

export function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: 'transparent' },
      }}
    >
      <Stack.Screen name="CalendarScreen" component={CalendarScreen} />
      <Stack.Screen name="CheckoutScreen" component={CheckoutScreen} />
      <Stack.Screen name="TapToPayScreen" component={TapToPayScreen} />
      <Stack.Screen name="TipScreen" component={TipScreen} />
      <Stack.Screen name="CompletionScreen" component={CompletionScreen} />
    </Stack.Navigator>
  );
}
