import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../constants/theme';

function Row({ label, value, bold, color }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.label, bold && styles.bold, color && { color }]}>{label}</Text>
      <Text style={[styles.value, bold && styles.bold, color && { color }]}>{value}</Text>
    </View>
  );
}

export function TotalsBlock({
  subtotal,
  discount,
  discountLabel,
  fee,
  feeLabel,
  taxRate,
  taxAmount,
  tip,
  total,
  hidePrices,
}) {
  if (hidePrices) {
    // TipScreen: only show tip + total
    return (
      <View style={styles.container}>
        {tip > 0 && <Row label="Tip" value={`$${tip.toFixed(2)}`} />}
        <View style={styles.separator} />
        <Row label="Total" value={`$${total.toFixed(2)}`} bold />
      </View>
    );
  }

  const hasDiscount = discount && discount > 0;
  const hasFee = fee && fee > 0;
  const taxDisplay = taxAmount !== undefined ? taxAmount : subtotal * taxRate;

  return (
    <View style={styles.container}>
      <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />

      {hasDiscount && (
        <Row
          label={discountLabel || 'Discount'}
          value={`-$${discount.toFixed(2)}`}
          color={colors.success}
        />
      )}

      {hasFee && (
        <Row
          label={feeLabel || 'Fee'}
          value={`+$${fee.toFixed(2)}`}
        />
      )}

      <Row
        label={`Tax (${(taxRate * 100).toFixed(2)}%)`}
        value={`$${taxDisplay.toFixed(2)}`}
      />

      {tip > 0 && <Row label="Tip" value={`$${tip.toFixed(2)}`} />}

      <View style={styles.separator} />

      <Row label="Total" value={`$${total.toFixed(2)}`} bold />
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
    fontSize: 17,
    color: colors.textPrimary,
  },
  separator: {
    height: 1,
    backgroundColor: colors.separator,
    marginVertical: spacing.sm,
  },
});
