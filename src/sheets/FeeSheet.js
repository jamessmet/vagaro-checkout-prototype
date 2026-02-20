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

export function FeeSheet({ visible, onClose, currentFee, onApply, onClear }) {
  const sheetRef = useRef(null);
  const [feeName, setFeeName] = useState('');
  const [feeAmount, setFeeAmount] = useState('');

  useEffect(() => {
    if (visible) {
      setFeeName(currentFee?.name || '');
      setFeeAmount(currentFee?.amount ? String(currentFee.amount) : '');
    }
  }, [visible, currentFee]);

  const handleApply = () => {
    const amount = parseFloat(feeAmount);
    if (isNaN(amount) || amount <= 0) return;
    onApply(feeName.trim() || 'Service Fee', amount);
    sheetRef.current?.close();
  };

  const handleClear = () => {
    onClear();
    sheetRef.current?.close();
  };

  const canApply = feeAmount && parseFloat(feeAmount) > 0;

  return (
    <BaseSheet ref={sheetRef} visible={visible} onClose={onClose} title="Add Fee" snapHeight={380}>
      <View style={styles.content}>
        <Text style={styles.fieldLabel}>Amount</Text>
        <View style={styles.amountRow}>
          <Text style={styles.prefix}>$</Text>
          <TextInput
            style={styles.amountInput}
            value={feeAmount}
            onChangeText={setFeeAmount}
            placeholder="0.00"
            placeholderTextColor={colors.textTertiary}
            keyboardType="decimal-pad"
            autoFocus
          />
        </View>

        <Text style={styles.fieldLabel}>Fee Name (optional)</Text>
        <TextInput
          style={styles.input}
          value={feeName}
          onChangeText={setFeeName}
          placeholder="Defaults to 'Service Fee'"
          placeholderTextColor={colors.textTertiary}
          returnKeyType="done"
        />

        <View style={styles.actions}>
          {currentFee?.amount > 0 && (
            <TouchableOpacity onPress={handleClear} style={styles.clearBtn}>
              <Text style={styles.clearText}>Remove</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            onPress={handleApply}
            style={[styles.applyBtn, !canApply && styles.applyBtnDisabled]}
            disabled={!canApply}
          >
            <Text style={styles.applyText}>Add Fee</Text>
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
  fieldLabel: {
    ...typography.footnote,
    color: colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
    marginTop: spacing.md,
  },
  input: {
    ...typography.body,
    color: colors.textPrimary,
    backgroundColor: colors.background,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    minHeight: touchTargets.standard,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    minHeight: touchTargets.standard,
  },
  prefix: {
    ...typography.headline,
    color: colors.textSecondary,
    marginRight: spacing.xs,
  },
  amountInput: {
    flex: 1,
    ...typography.headline,
    color: colors.textPrimary,
    paddingVertical: spacing.md,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xl,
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
