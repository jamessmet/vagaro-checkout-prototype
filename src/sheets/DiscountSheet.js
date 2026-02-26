import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BaseSheet } from '../components/BaseSheet';
import { PRESET_DISCOUNTS } from '../constants/mockData';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

export function DiscountSheet({ visible, currentDiscount, onApply, onClear, onClose }) {
  const [promoCode, setPromoCode] = useState('');

  const handleApplyPreset = (preset) => {
    if (onApply) onApply(preset);
    if (onClose) onClose();
  };

  const handleApplyPromo = () => {
    if (promoCode.trim()) {
      if (onApply) onApply({ id: 'promo', label: promoCode, value: 10, type: 'percent' });
      if (onClose) onClose();
    }
  };

  return (
    <BaseSheet visible={visible} onClose={onClose} snapHeight={460}>
      <View style={styles.header}>
        <Text style={styles.title}>Discount</Text>
        {currentDiscount && (
          <TouchableOpacity
            onPress={() => { onClear && onClear(); onClose && onClose(); }}
            style={styles.clearBtn}
          >
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.sectionLabel}>PRESETS</Text>
      {PRESET_DISCOUNTS.map((preset) => {
        const isActive = currentDiscount?.id === preset.id;
        return (
          <TouchableOpacity
            key={preset.id}
            style={[styles.presetRow, isActive && styles.presetRowActive]}
            onPress={() => handleApplyPreset(preset)}
            activeOpacity={0.7}
          >
            <Text style={[styles.presetLabel, isActive && styles.presetLabelActive]}>
              {preset.label}
            </Text>
            <Text style={[styles.presetValue, isActive && styles.presetValueActive]}>
              {preset.type === 'percent' ? `${preset.value}%` : `$${preset.value}`}
            </Text>
            {isActive && <Ionicons name="checkmark" size={16} color={colors.brand} />}
          </TouchableOpacity>
        );
      })}

      <View style={styles.divider} />

      <Text style={styles.sectionLabel}>PROMO CODE</Text>
      <View style={styles.promoRow}>
        <TextInput
          style={styles.promoInput}
          value={promoCode}
          onChangeText={setPromoCode}
          placeholder="Enter code"
          placeholderTextColor={colors.textTertiary}
          autoCapitalize="characters"
          returnKeyType="done"
        />
        <TouchableOpacity
          style={[styles.applyBtn, !promoCode.trim() && styles.applyBtnDisabled]}
          onPress={handleApplyPromo}
          disabled={!promoCode.trim()}
        >
          <Text style={styles.applyBtnText}>Apply</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: spacing.lg }} />
    </BaseSheet>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  clearBtn: {
    minHeight: touchTargets.minimum,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  clearText: {
    ...typography.footnote,
    color: colors.danger,
    fontWeight: '600',
  },
  sectionLabel: {
    ...typography.caption1,
    color: colors.textTertiary,
    fontWeight: '600',
    letterSpacing: 0.5,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xs,
  },
  presetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    minHeight: touchTargets.standard,
    gap: spacing.sm,
  },
  presetRowActive: {
    backgroundColor: colors.brandLight,
  },
  presetLabel: {
    flex: 1,
    ...typography.subheadline,
    color: colors.textPrimary,
  },
  presetLabelActive: {
    color: colors.brand,
    fontWeight: '500',
  },
  presetValue: {
    ...typography.subheadline,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  presetValueActive: {
    color: colors.brand,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  promoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  promoInput: {
    flex: 1,
    height: touchTargets.standard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    ...typography.subheadline,
    color: colors.textPrimary,
  },
  applyBtn: {
    height: touchTargets.standard,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.brand,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyBtnDisabled: {
    opacity: 0.4,
  },
  applyBtnText: {
    ...typography.footnote,
    color: colors.textInverse,
    fontWeight: '700',
  },
});
