import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, typography, touchTargets, radii, shadows } from '../constants/theme';

export function CompletionScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { tipAmount, total } = route.params || {};

  // Animation values
  const circleScale = useRef(new Animated.Value(0)).current;
  const checkOpacity = useRef(new Animated.Value(0)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Sequence: circle scale → check appears → content fades in
    // No setState inside callbacks
    Animated.sequence([
      Animated.spring(circleScale, {
        toValue: 1,
        tension: 60,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(checkOpacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(contentOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [circleScale, checkOpacity, contentOpacity]);

  const handleDone = () => {
    navigation.popToTop();
  };

  const receiptRows = [
    total && { label: 'Total Charged', value: `$${total.toFixed(2)}` },
    tipAmount > 0 && { label: 'Tip', value: `$${tipAmount.toFixed(2)}` },
  ].filter(Boolean);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <StatusBar style="dark" />

      <View style={styles.content}>
        {/* Success animation */}
        <Animated.View style={[styles.circleWrap, { transform: [{ scale: circleScale }] }]}>
          <View style={styles.circle}>
            <Animated.Text style={[styles.checkmark, { opacity: checkOpacity }]}>
              ✓
            </Animated.Text>
          </View>
        </Animated.View>

        {/* Text + receipt — no client name, no provider data */}
        <Animated.View style={[styles.textBlock, { opacity: contentOpacity }]}>
          <Text style={styles.successTitle}>Payment Complete!</Text>
          <Text style={styles.successSubtitle}>
            Your payment has been processed successfully.
          </Text>

          {receiptRows.length > 0 && (
            <View style={styles.receiptCard}>
              {receiptRows.map((row) => (
                <View key={row.label} style={styles.receiptRow}>
                  <Text style={styles.receiptLabel}>{row.label}</Text>
                  <Text style={styles.receiptValue}>{row.value}</Text>
                </View>
              ))}
            </View>
          )}
        </Animated.View>
      </View>

      {/* CTA */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
        <TouchableOpacity
          onPress={handleDone}
          style={styles.doneBtn}
          accessibilityRole="button"
          accessibilityLabel="Done — return to schedule"
        >
          <Text style={styles.doneBtnText}>Done</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  circleWrap: {
    marginBottom: spacing.xxl,
  },
  circle: {
    width: 100,
    height: 100,
    borderRadius: radii.full,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.medium,
  },
  checkmark: {
    fontSize: 52,
    color: colors.textInverse,
    fontWeight: '700',
    lineHeight: 60,
  },
  textBlock: {
    alignItems: 'center',
    width: '100%',
  },
  successTitle: {
    ...typography.title2,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  successSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  receiptCard: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    ...shadows.small,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    minHeight: 24,
  },
  receiptLabel: {
    ...typography.subheadline,
    color: colors.textSecondary,
  },
  receiptValue: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  doneBtn: {
    height: touchTargets.customerCTA,
    backgroundColor: colors.brand,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.medium,
  },
  doneBtnText: {
    ...typography.headline,
    color: colors.textInverse,
    fontWeight: '700',
    fontSize: 18,
  },
});
