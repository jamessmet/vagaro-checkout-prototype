import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BaseSheet } from '../components/BaseSheet';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

const METHOD_OPTIONS = [
  { id: 'tap',    label: 'Tap to Pay'    },
  { id: 'card',   label: 'Visa ••4242'   },
  { id: 'cash',   label: 'Cash'          },
  { id: 'reader', label: 'Card Reader'   },
];

function MethodPicker({ selected, onSelect, label }) {
  const [open, setOpen] = useState(false);
  return (
    <View>
      <Text style={styles.inputLabel}>{label}</Text>
      <TouchableOpacity
        style={styles.pickerBtn}
        onPress={() => setOpen((v) => !v)}
      >
        <Text style={styles.pickerText}>
          {METHOD_OPTIONS.find((m) => m.id === selected)?.label || 'Select method'}
        </Text>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={14} color={colors.textTertiary} />
      </TouchableOpacity>
      {open && (
        <View style={styles.dropdown}>
          {METHOD_OPTIONS.map((m) => (
            <TouchableOpacity
              key={m.id}
              style={styles.dropdownItem}
              onPress={() => { onSelect(m.id); setOpen(false); }}
            >
              <Text style={[styles.dropdownLabel, selected === m.id && { color: colors.brand, fontWeight: '600' }]}>
                {m.label}
              </Text>
              {selected === m.id && <Ionicons name="checkmark" size={14} color={colors.brand} />}
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

export function SplitPaySheet({ visible, total, onApply, onClear, onClose }) {
  const [method1, setMethod1] = useState('card');
  const [amount1, setAmount1] = useState('');
  const [method2, setMethod2] = useState('tap');

  const amt1 = parseFloat(amount1) || 0;
  const remaining = parseFloat(Math.max(0, (total || 0) - amt1).toFixed(2));
  const isBalanced = remaining === 0 && amt1 > 0;

  const handleApply = () => {
    if (!isBalanced) return;
    if (onApply) onApply({ method1, amount1: amt1, method2, amount2: remaining });
    if (onClose) onClose();
  };

  return (
    <BaseSheet visible={visible} onClose={onClose} snapHeight={520}>
      <View style={styles.header}>
        <Text style={styles.title}>Split Payment</Text>
        <TouchableOpacity onPress={() => { onClear && onClear(); onClose && onClose(); }} style={styles.clearBtn}>
          <Text style={styles.clearText}>Cancel</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.body}>
        <MethodPicker label="Method 1" selected={method1} onSelect={setMethod1} />
        <View style={styles.field}>
          <Text style={styles.inputLabel}>Amount</Text>
          <View style={styles.amountRow}>
            <Text style={styles.dollarSign}>$</Text>
            <TextInput
              style={styles.amountInput}
              value={amount1}
              onChangeText={setAmount1}
              placeholder="0.00"
              placeholderTextColor={colors.textTertiary}
              keyboardType="decimal-pad"
            />
          </View>
        </View>

        <MethodPicker label="Method 2" selected={method2} onSelect={setMethod2} />
        <View style={styles.remainingRow}>
          <Text style={styles.remainingLabel}>Remaining:</Text>
          <Text style={[styles.remainingValue, isBalanced && styles.remainingZero]}>
            ${remaining.toFixed(2)}
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.applyBtn, !isBalanced && styles.applyBtnDisabled]}
          onPress={handleApply}
          disabled={!isBalanced}
        >
          <Text style={styles.applyBtnText}>Charge Split Payment</Text>
        </TouchableOpacity>
      </View>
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
    color: colors.textTertiary,
    fontWeight: '500',
  },
  body: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  inputLabel: {
    ...typography.footnote,
    color: colors.textSecondary,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  pickerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    height: touchTargets.standard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
  },
  pickerText: {
    flex: 1,
    ...typography.subheadline,
    color: colors.textPrimary,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    marginTop: spacing.xs,
    overflow: 'hidden',
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    height: touchTargets.standard,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  dropdownLabel: {
    flex: 1,
    ...typography.subheadline,
    color: colors.textPrimary,
  },
  field: {
    gap: spacing.xs,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: touchTargets.standard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    gap: spacing.xs,
  },
  dollarSign: {
    ...typography.headline,
    color: colors.textSecondary,
  },
  amountInput: {
    flex: 1,
    ...typography.headline,
    color: colors.textPrimary,
  },
  remainingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  remainingLabel: {
    ...typography.subheadline,
    color: colors.textSecondary,
  },
  remainingValue: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  remainingZero: {
    color: colors.success,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  applyBtn: {
    height: touchTargets.primaryCTA,
    backgroundColor: colors.brand,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyBtnDisabled: {
    opacity: 0.4,
  },
  applyBtnText: {
    ...typography.headline,
    color: colors.textInverse,
    fontWeight: '700',
  },
});
