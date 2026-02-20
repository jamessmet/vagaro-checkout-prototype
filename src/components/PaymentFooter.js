import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, typography, touchTargets, radii, shadows } from '../constants/theme';

export function PaymentFooter({
  paymentMethods,
  selectedMethodId,
  onMethodSelect,
  chargeAmount,
  onCharge,
  isLoading,
}) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + spacing.md }]}>
      {/* Payment method pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.methodsContent}
      >
        {paymentMethods.map((method) => {
          const selected = method.id === selectedMethodId;
          return (
            <TouchableOpacity
              key={method.id}
              onPress={() => onMethodSelect(method.id)}
              style={[styles.methodPill, selected && styles.methodPillSelected]}
              accessibilityRole="button"
              accessibilityLabel={method.label}
              accessibilityState={{ selected }}
            >
              <Text style={styles.methodIcon}>{method.icon}</Text>
              <Text style={[styles.methodLabel, selected && styles.methodLabelSelected]}>
                {method.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Charge CTA */}
      <TouchableOpacity
        onPress={onCharge}
        disabled={isLoading}
        style={styles.cta}
        accessibilityRole="button"
        accessibilityLabel={`Charge $${chargeAmount ? chargeAmount.toFixed(2) : '0.00'}`}
      >
        {isLoading ? (
          <ActivityIndicator color={colors.textInverse} />
        ) : (
          <Text style={styles.ctaText}>
            Charge ${chargeAmount ? chargeAmount.toFixed(2) : '0.00'}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.lg,
    ...shadows.small,
  },
  methodsContent: {
    gap: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: spacing.md,
  },
  methodPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: touchTargets.minimum,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.pillBackground,
    borderRadius: radii.pill,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  methodPillSelected: {
    backgroundColor: colors.brandLight,
    borderColor: colors.brand,
  },
  methodIcon: {
    fontSize: 16,
  },
  methodLabel: {
    ...typography.footnote,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  methodLabelSelected: {
    color: colors.brand,
    fontWeight: '600',
  },
  cta: {
    height: touchTargets.primaryCTA,
    backgroundColor: colors.brand,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    ...typography.headline,
    color: colors.textInverse,
    fontWeight: '700',
  },
});
