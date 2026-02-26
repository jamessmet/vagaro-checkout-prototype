import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, typography, touchTargets, radii, shadows } from '../constants/theme';

const METHOD_ICONS = {
  tap:    'wifi-outline',
  card:   'card-outline',
  reader: 'reader-outline',
  cash:   'cash-outline',
  check:  'document-text-outline',
  gift:   'gift-outline',
  bnpl:   'time-outline',
  send:   'phone-portrait-outline',
  split:  'git-branch-outline',
};

const METHOD_LABELS = {
  tap:    'Tap to Pay',
  card:   'Visa ••4242',
  reader: 'Card Reader',
  cash:   'Cash',
  check:  'Check',
  gift:   'Gift Card',
  bnpl:   'Buy Now Pay Later',
  send:   'Send to Customer',
  split:  'Split Pay',
};

export function PaymentFooter({
  paymentMethod = 'tap',
  chargeAmount = 0,
  onMethodPress,
  onCharge,
}) {
  const insets = useSafeAreaInsets();
  const icon = METHOD_ICONS[paymentMethod] || 'wifi-outline';
  const label = METHOD_LABELS[paymentMethod] || 'Tap to Pay';

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: insets.bottom + spacing.sm },
      ]}
    >
      <View style={styles.row}>
        {/* Left chip — payment method selector */}
        <TouchableOpacity
          style={styles.methodChip}
          onPress={onMethodPress}
          activeOpacity={0.7}
        >
          <Ionicons name={icon} size={16} color={colors.brand} />
          <Text style={styles.methodLabel} numberOfLines={1}>
            {label}
          </Text>
          <Ionicons name="chevron-up" size={13} color={colors.brand} />
        </TouchableOpacity>

        {/* Right — Pay button (fills remaining width) */}
        <TouchableOpacity style={styles.payButton} onPress={onCharge} activeOpacity={0.85}>
          <Text style={styles.payButtonText}>
            Pay ${chargeAmount.toFixed(2)}
          </Text>
        </TouchableOpacity>
      </View>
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  methodChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    height: touchTargets.primaryCTA,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.brandLight,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.brand,
    maxWidth: 148,
  },
  methodLabel: {
    ...typography.footnote,
    color: colors.brand,
    fontWeight: '600',
    flex: 1,
  },
  payButton: {
    flex: 1,
    height: touchTargets.primaryCTA,
    backgroundColor: colors.brand,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payButtonText: {
    ...typography.headline,
    color: colors.textInverse,
    fontWeight: '700',
  },
});
