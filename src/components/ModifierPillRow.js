import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

const PILLS = [
  { id: 'discount', label: '% Discount', activeKey: 'hasDiscount' },
  { id: 'fee',      label: '+ Fee',      activeKey: 'hasFee'      },
  { id: 'note',     label: 'Note',    activeKey: 'hasNote'     },
  { id: 'splitPay', label: 'Split',   activeKey: 'hasSplitPay' },
  { id: 'more',     label: '··· More',   activeKey: null           },
];

export function ModifierPillRow({
  onDiscountPress,
  onFeePress,
  onNotePress,
  onSplitPayPress,
  onMorePress,
  activeModifiers = {},
}) {
  const pressHandlers = {
    discount: onDiscountPress,
    fee: onFeePress,
    note: onNotePress,
    splitPay: onSplitPayPress,
    more: onMorePress,
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {PILLS.map((pill) => {
          const isActive = pill.activeKey ? !!activeModifiers[pill.activeKey] : false;
          return (
            <TouchableOpacity
              key={pill.id}
              onPress={pressHandlers[pill.id]}
              style={[styles.pill, isActive && styles.pillActive]}
              accessibilityRole="button"
              accessibilityLabel={pill.label}
              accessibilityState={{ selected: isActive }}
              accessibilityHint={isActive ? 'Applied. Tap to edit.' : undefined}
            >
              <Text style={[styles.pillText, isActive && styles.pillTextActive]}>
                {pill.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  pill: {
    minHeight: touchTargets.minimum,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.pillBackground,
    borderRadius: radii.pill,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pillActive: {
    backgroundColor: colors.pillActiveBg,
  },
  pillText: {
    ...typography.footnote,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  pillTextActive: {
    color: colors.pillActiveText,
  },
});
