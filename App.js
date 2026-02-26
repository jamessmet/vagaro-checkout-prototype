import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CheckoutProvider } from './src/context/CheckoutContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <CheckoutProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </CheckoutProvider>
    </SafeAreaProvider>
  );
}
