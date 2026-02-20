import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { BaseSheet } from '../components/BaseSheet';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

const PRESETS = [
  { label: '10%', type: 'percent', value: 0.10 },
  { label: '15%', type: 'percent', value: 0.15 },
  { label: '20%', type: 'percent', value: 0.20 },
  { label: '25%', type: 'percent', value: 0.25 },
];

export function DiscountSheet({ visible, onClose, currentDiscount, onApply, onClear }) {
  const sheetRef = useRef(null);
  const [discountType, setDiscountType] = useState('percent');
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (visible) {
      if (currentDiscount?.type) {
        setDiscountType(currentDiscount.type);
        setInputValue(
          currentDiscount.type === 'percent'
            ? String(Math.round(currentDiscount.value * 100))
            : String(currentDiscount.value),
        );
      } else {
        setDiscountType('percent');
        setInputValue('');
      }
    }
  }, [visible, currentDiscount]);

  const handlePreset = (preset) => {
    setDiscountType(preset.type);
    setInputValue(String(Math.round(preset.value * 100)));
  };

  const handleApply = () => {
    const raw = parseFloat(inputValue);
    if (isNaN(raw) || raw <= 0) return;
    const value = discountType === 'percent' ? raw / 100 : raw;
    onApply(discountType, value);
    sheetRef.current?.close();
  };

  const handleClear = () => {
    onClear();
    sheetRef.current?.close();
  };

  return (
    <BaseSheet ref={sheetRef} visible={visible} onClose={onClose} title="Apply Discount" snapHeight={440}>
      <View style={styles.content}>
        {/* Type toggle */}
        <View style={styles.typeRow}>
          {['percent', 'dollar'].map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => { setDiscountType(t); setInputValue(''); }}
              style={[styles.typeBtn, discountType === t && styles.typeBtnActive]}
            >
              <Text style={[styles.typeBtnText, discountType === t && styles.typeBtnTextActive]}>
                {t === 'percent' ? '% Percent' : '$ Dollar'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Presets (percent only) */}
        {discountType === 'percent' && (
          <View style={styles.presets}>
            {PRESETS.map((p) => (
              <TouchableOpacity
                key={p.label}
                onPress={() => handlePreset(p)}
                style={[
                  styles.presetBtn,
                  inputValue === String(Math.round(p.value * 100)) && styles.presetBtnActive,
                ]}
              >
                <Text
                  style={[
                    styles.presetText,
                    inputValue === String(Math.round(p.value * 100)) && styles.presetTextActive,
                  ]}
                >
                  {p.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Custom input */}
        <View style={styles.inputRow}>
          <Text style={styles.prefix}>{discountType === 'percent' ? '%' : '$'}</Text>
          <TextInput
            style={styles.input}
            value={inputValue}
            onChangeText={setInputValue}
            placeholder="0"
            placeholderTextColor={colors.textTertiary}
            keyboardType="decimal-pad"
            autoFocus={discountType === 'dollar'}
          />
        </View>

        <View style={styles.actions}>
          {currentDiscount?.type && (
            <TouchableOpacity onPress={handleClear} style={styles.clearBtn}>
              <Text style={styles.clearText}>Remove</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            onPress={handleApply}
            style={[styles.applyBtn, !inputValue && styles.applyBtnDisabled]}
            disabled={!inputValue}
          >
            <Text style={styles.applyText}>Apply Discount</Text>
          </TouchableOpacity>
        </View>
      </View>
    </BaseSheet>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
  },
  typeRow: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: radii.md,
    padding: spacing.xxs,
    marginBottom: spacing.lg,
  },
  typeBtn: {
    flex: 1,
    height: touchTargets.standard,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.sm,
  },
  typeBtnActive: {
    backgroundColor: colors.surface,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  typeBtnText: {
    ...typography.subheadline,
    color: colors.textSecondary,
  },
  typeBtnTextActive: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  presets: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  presetBtn: {
    flex: 1,
    height: touchTargets.standard,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.pill,
    backgroundColor: colors.pillBackground,
  },
  presetBtnActive: {
    backgroundColor: colors.brandLight,
    borderWidth: 1.5,
    borderColor: colors.brand,
  },
  presetText: {
    ...typography.subheadline,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  presetTextActive: {
    color: colors.brand,
    fontWeight: '700',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
    minHeight: touchTargets.standard,
  },
  prefix: {
    ...typography.headline,
    color: colors.textSecondary,
    marginRight: spacing.xs,
  },
  input: {
    flex: 1,
    ...typography.headline,
    color: colors.textPrimary,
    paddingVertical: spacing.md,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  clearBtn: {
    flex: 1,
    height: touchTargets.primaryCTA,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.destructive,
  },
  clearText: {
    ...typography.headline,
    color: colors.destructive,
  },
  applyBtn: {
    flex: 2,
    height: touchTargets.primaryCTA,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.lg,
    backgroundColor: colors.brand,
  },
  applyBtnDisabled: {
    opacity: 0.5,
  },
  applyText: {
    ...typography.headline,
    color: colors.textInverse,
    fontWeight: '700',
  },
});
