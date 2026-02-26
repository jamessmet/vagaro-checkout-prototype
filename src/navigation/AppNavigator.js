import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { CalendarScreen }    from '../screens/CalendarScreen';
import { CheckoutScreen }    from '../screens/CheckoutScreen';
import { TapToPayScreen }    from '../screens/TapToPayScreen';
import { TipScreen }         from '../screens/TipScreen';
import { CompletionScreen }  from '../screens/CompletionScreen';
import { colors, typography, touchTargets, radii, spacing, shadows } from '../constants/theme';

// ─── Stub screens ────────────────────────────────────────────────────────────

function CheckoutHomeScreen({ navigation }) {
  return (
    <SafeAreaView style={stub.screen} edges={['top']}>
      <View style={stub.header}>
        <Text style={stub.headerTitle}>Checkout</Text>
      </View>

      <View style={stub.body}>
        <Text style={stub.sectionLabel}>SAVED</Text>
        <TouchableOpacity
          style={stub.savedCard}
          onPress={() => navigation.navigate('CheckoutScreen')}
          activeOpacity={0.8}
        >
          <View style={stub.savedInfo}>
            <Text style={stub.savedName}>Jordan M.</Text>
            <Text style={stub.savedService}>Haircut · $65.00</Text>
          </View>
          <View style={stub.restoreBtn}>
            <Text style={stub.restoreText}>Restore</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function CustomersScreen() {
  return (
    <SafeAreaView style={stub.screen} edges={['top']}>
      <View style={stub.header}>
        <Text style={stub.headerTitle}>Customers</Text>
      </View>
      <View style={stub.emptyState}>
        <Ionicons name="people-outline" size={48} color={colors.textTertiary} />
        <Text style={stub.emptyText}>Customer list coming soon</Text>
      </View>
    </SafeAreaView>
  );
}

// ─── Tab navigator ────────────────────────────────────────────────────────────

const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.brand,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          borderTopColor: colors.border,
          backgroundColor: colors.surface,
        },
        tabBarLabelStyle: {
          ...typography.caption1,
          fontWeight: '500',
          marginBottom: 2,
        },
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            CalendarTab:  focused ? 'calendar'      : 'calendar-outline',
            CheckoutTab:  focused ? 'cart'           : 'cart-outline',
            CustomersTab: focused ? 'people'         : 'people-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="CalendarTab"
        component={CalendarScreen}
        options={{ tabBarLabel: 'Calendar' }}
      />
      <Tab.Screen
        name="CheckoutTab"
        component={CheckoutHomeScreen}
        options={{ tabBarLabel: 'Checkout', tabBarBadge: 1 }}
      />
      <Tab.Screen
        name="CustomersTab"
        component={CustomersScreen}
        options={{ tabBarLabel: 'Customers' }}
      />
    </Tab.Navigator>
  );
}

// ─── Root stack ───────────────────────────────────────────────────────────────

const Stack = createNativeStackNavigator();

export function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="MainTabs"        component={MainTabs}        />
      <Stack.Screen name="CheckoutScreen"  component={CheckoutScreen}  />
      <Stack.Screen name="TapToPayScreen"  component={TapToPayScreen}  options={{ animation: 'fade' }} />
      <Stack.Screen name="TipScreen"       component={TipScreen}       />
      <Stack.Screen name="CompletionScreen" component={CompletionScreen} options={{ animation: 'fade' }} />
    </Stack.Navigator>
  );
}

// ─── Stub styles ──────────────────────────────────────────────────────────────

const stub = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    ...typography.title2,
    color: colors.textPrimary,
  },
  body: {
    padding: spacing.lg,
  },
  sectionLabel: {
    ...typography.caption1,
    color: colors.textTertiary,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  savedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.small,
  },
  savedInfo: {
    flex: 1,
  },
  savedName: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  savedService: {
    ...typography.footnote,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
  restoreBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.brandLight,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.brand,
  },
  restoreText: {
    ...typography.footnote,
    color: colors.brand,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  emptyText: {
    ...typography.body,
    color: colors.textTertiary,
  },
});
