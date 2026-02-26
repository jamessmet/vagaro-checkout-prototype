import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../constants/theme';

function Row({ label, value, bold, green, muted, large }) {
  return (
    <View style={styles.row}>
      <Text
        style={[
          styles.label,
          bold && styles.bold,
          green && { color: colors.success },
          muted && { color: colors.textTertiary },
          large && styles.large,
        ]}
      >
        {label}
      </Text>
      <Text
        style={[
          styles.value,
          bold && styles.bold,
          green && { color: colors.success },
          muted && { color: colors.textTertiary },
          large && styles.large,
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

export function TotalsBlock({ totals }) {
  const {
    subtotal,
    membershipDiscount,
    additionalDiscountAmount,
    feeAmount,
    tax,
    tipAmount,
    total,
  } = totals;

  const hasMembership = membershipDiscount < 0;
  const hasAdditionalDiscount = additionalDiscountAmount < 0;
  const hasFee = feeAmount > 0;
  const hasTip = tipAmount > 0;

  return (
    <View style={styles.container}>
      <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />

      {hasMembership && (
        <Row
          label="Membership"
          value={`-$${Math.abs(membershipDiscount).toFixed(2)}`}
          green
        />
      )}

      {hasAdditionalDiscount && (
        <Row
          label="Discount"
          value={`-$${Math.abs(additionalDiscountAmount).toFixed(2)}`}
          green
        />
      )}

      {hasFee && (
        <Row label="Fee" value={`+$${feeAmount.toFixed(2)}`} />
      )}

      <Row label={`Tax (8.5%)`} value={`$${tax.toFixed(2)}`} muted />

      <Row label="Tip" value={hasTip ? `$${tipAmount.toFixed(2)}` : '—'} muted={!hasTip} />

      <View style={styles.separator} />

      <Row label="Total" value={`$${total.toFixed(2)}`} bold large />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    minHeight: 28,
  },
  label: {
    ...typography.subheadline,
    color: colors.textSecondary,
  },
  value: {
    ...typography.subheadline,
    color: colors.textPrimary,
  },
  bold: {
    fontWeight: '700',
  },
  large: {
    fontSize: 20,
    color: colors.textPrimary,
  },
  separator: {
    height: 1,
    backgroundColor: colors.separator,
    marginVertical: spacing.sm,
  },
});
