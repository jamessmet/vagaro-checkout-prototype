import React from 'react';
import { ScrollView, TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

const PILLS = [
  { id: 'discount', label: 'Discount',  activeKey: 'hasDiscount', gold: false },
  { id: 'fee',      label: 'Fee',       activeKey: 'hasFee',      gold: false },
  { id: 'note',     label: 'Note',      activeKey: 'hasNote',     gold: false },
  { id: 'points',   label: 'Points',    activeKey: null,          gold: true  },
  { id: 'splitPay', label: 'Split Pay', activeKey: 'hasSplitPay', gold: false },
  { id: 'more',     label: 'More…',     activeKey: null,          gold: false },
];

export function ModifierPillRow({
  onDiscountPress,
  onFeePress,
  onNotePress,
  onPointsPress,
  onSplitPayPress,
  onMorePress,
  activeModifiers = {},
}) {
  const pressHandlers = {
    discount: onDiscountPress,
    fee:      onFeePress,
    note:     onNotePress,
    points:   onPointsPress,
    splitPay: onSplitPayPress,
    more:     onMorePress,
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
          const isGold = pill.gold;

          return (
            <TouchableOpacity
              key={pill.id}
              onPress={pressHandlers[pill.id]}
              style={[
                styles.pill,
                isGold && styles.pillGold,
                isActive && styles.pillActive,
                isGold && isActive && styles.pillGoldActive,
              ]}
              activeOpacity={0.7}
            >
              {isActive && (
                <Ionicons
                  name="checkmark"
                  size={12}
                  color={isGold ? colors.textInverse : colors.textInverse}
                  style={{ marginRight: 4 }}
                />
              )}
              <Text
                style={[
                  styles.pillText,
                  isGold && styles.pillTextGold,
                  isActive && styles.pillTextActive,
                ]}
              >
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
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: touchTargets.minimum,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.surface,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.brand,
  },
  pillGold: {
    borderColor: colors.gold,
  },
  pillActive: {
    backgroundColor: colors.brand,
    borderColor: colors.brand,
  },
  pillGoldActive: {
    backgroundColor: colors.gold,
    borderColor: colors.gold,
  },
  pillText: {
    ...typography.footnote,
    color: colors.brand,
    fontWeight: '500',
  },
  pillTextGold: {
    color: colors.gold,
  },
  pillTextActive: {
    color: colors.textInverse,
  },
});
