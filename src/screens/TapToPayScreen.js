import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNfcAnimation } from '../hooks/useNfcAnimation';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

const RING_SIZE = 180;

export function TapToPayScreen({ navigation, route }) {
  const { total, subtotal, paymentMethodId } = route.params || {};
  const { ring1, ring2, ring3, ringStyle, startPulse, stopPulse } = useNfcAnimation();

  useEffect(() => {
    startPulse();
    return () => stopPulse();
  }, [startPulse, stopPulse]);

  const handleTap = () => {
    stopPulse();
    navigation.navigate('TipScreen', { subtotal, checkoutTotal: total });
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar hidden />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          accessibilityLabel="Back"
          accessibilityRole="button"
        >
          <Text style={styles.backText}>‹ Back</Text>
        </TouchableOpacity>
      </View>

      {/* Main content */}
      <View style={styles.content}>
        <Text style={styles.instructionLabel}>TOTAL</Text>
        <Text style={styles.totalAmount}>
          ${total ? total.toFixed(2) : '0.00'}
        </Text>

        {/* NFC animation rings */}
        <TouchableOpacity
          onPress={handleTap}
          style={styles.nfcContainer}
          activeOpacity={0.9}
          accessibilityLabel="Tap to accept payment"
          accessibilityRole="button"
        >
          {/* Rings (behind) */}
          <Animated.View style={[styles.ring, styles.ring1, ringStyle(ring1)]} />
          <Animated.View style={[styles.ring, styles.ring2, ringStyle(ring2)]} />
          <Animated.View style={[styles.ring, styles.ring3, ringStyle(ring3)]} />

          {/* Center icon */}
          <View style={styles.centerCircle}>
            <Text style={styles.nfcIcon}>📱</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.tapInstruction}>Tap card or device to pay</Text>
        <Text style={styles.tapSubInstruction}>
          Supports contactless cards, Apple Pay, Google Pay
        </Text>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          onPress={handleTap}
          style={styles.simulateBtn}
          accessibilityLabel="Simulate tap to pay"
          accessibilityRole="button"
        >
          <Text style={styles.simulateBtnText}>Simulate Payment</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.brand,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    minHeight: touchTargets.standard,
    justifyContent: 'center',
  },
  backBtn: {
    minHeight: touchTargets.standard,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  backText: {
    ...typography.body,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  instructionLabel: {
    ...typography.footnote,
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: 2,
    marginBottom: spacing.xs,
  },
  totalAmount: {
    fontSize: 52,
    fontWeight: '700',
    color: colors.textInverse,
    marginBottom: spacing.xxxl,
  },
  nfcContainer: {
    width: RING_SIZE,
    height: RING_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xxxl,
  },
  ring: {
    position: 'absolute',
    borderRadius: radii.full,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  ring1: {
    width: RING_SIZE * 0.95,
    height: RING_SIZE * 0.95,
  },
  ring2: {
    width: RING_SIZE * 0.72,
    height: RING_SIZE * 0.72,
  },
  ring3: {
    width: RING_SIZE * 0.50,
    height: RING_SIZE * 0.50,
  },
  centerCircle: {
    width: 80,
    height: 80,
    borderRadius: radii.full,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  nfcIcon: {
    fontSize: 36,
  },
  tapInstruction: {
    ...typography.headline,
    color: colors.textInverse,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  tapSubInstruction: {
    ...typography.footnote,
    color: 'rgba(255,255,255,0.65)',
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  simulateBtn: {
    height: touchTargets.primaryCTA,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  simulateBtnText: {
    ...typography.headline,
    color: colors.textInverse,
    fontWeight: '600',
  },
});
