import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, radii, touchTargets, typography, spacing } from '../constants/theme';

export function TipOption({ preset, selected, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.card, selected && styles.cardSelected]}
      onPress={() => onPress(preset)}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={`${preset.percent}% tip, $${preset.amount.toFixed(2)}`}
      accessibilityState={{ selected }}
    >
      <Text style={[styles.percent, selected && styles.textSelected]}>
        {preset.percent}%
      </Text>
      <Text style={[styles.amount, selected && styles.amountSelected]}>
        ${preset.amount.toFixed(2)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: touchTargets.customerCTA,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
  },
  cardSelected: {
    backgroundColor: colors.brand,
  },
  percent: {
    ...typography.headline,
    color: colors.brand,
    fontWeight: '700',
  },
  amount: {
    ...typography.footnote,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
  textSelected: {
    color: colors.textInverse,
  },
  amountSelected: {
    color: 'rgba(255,255,255,0.75)',
  },
});
