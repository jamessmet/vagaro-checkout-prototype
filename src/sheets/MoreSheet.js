import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { BaseSheet } from '../components/BaseSheet';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

const MORE_OPTIONS = [
  { id: 'refund',    label: 'Refund',          icon: '↩',  destructive: false },
  { id: 'void',     label: 'Void Transaction', icon: '✕',  destructive: true  },
  { id: 'receipt',  label: 'Send Receipt',     icon: '📧', destructive: false },
  { id: 'print',    label: 'Print Receipt',    icon: '🖨', destructive: false },
];

export function MoreSheet({ visible, onClose, onSelectOption }) {
  const sheetRef = useRef(null);

  const handleOption = (optionId) => {
    if (onSelectOption) onSelectOption(optionId);
    sheetRef.current?.close();
  };

  return (
    <BaseSheet ref={sheetRef} visible={visible} onClose={onClose} title="More Options" snapHeight={380}>
      <View style={styles.content}>
        {MORE_OPTIONS.map((option, index) => (
          <TouchableOpacity
            key={option.id}
            onPress={() => handleOption(option.id)}
            style={[
              styles.optionRow,
              index < MORE_OPTIONS.length - 1 && styles.optionBorder,
            ]}
            accessibilityRole="button"
            accessibilityLabel={option.label}
          >
            <View style={[styles.optionIcon, option.destructive && styles.optionIconDestructive]}>
              <Text style={styles.optionIconText}>{option.icon}</Text>
            </View>
            <Text style={[styles.optionLabel, option.destructive && styles.optionLabelDestructive]}>
              {option.label}
            </Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        ))}
      </View>
    </BaseSheet>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    minHeight: touchTargets.standard,
  },
  optionBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: radii.sm,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  optionIconDestructive: {
    backgroundColor: '#FFE5E5',
  },
  optionIconText: {
    fontSize: 16,
  },
  optionLabel: {
    flex: 1,
    ...typography.body,
    color: colors.textPrimary,
  },
  optionLabelDestructive: {
    color: colors.destructive,
  },
  chevron: {
    fontSize: 20,
    color: colors.textTertiary,
  },
});
