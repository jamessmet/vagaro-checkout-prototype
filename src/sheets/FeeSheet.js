import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { BaseSheet } from '../components/BaseSheet';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

export function FeeSheet({ visible, currentFee, onApply, onClear, onClose }) {
  const [feeName, setFeeName] = useState(currentFee?.name || '');
  const [feeAmount, setFeeAmount] = useState(
    currentFee?.amount ? String(currentFee.amount) : '',
  );

  const canApply = feeName.trim().length > 0 && parseFloat(feeAmount) > 0;

  const handleApply = () => {
    if (!canApply) return;
    if (onApply) onApply(feeName.trim(), parseFloat(feeAmount));
    if (onClose) onClose();
  };

  return (
    <BaseSheet visible={visible} onClose={onClose} snapHeight={360}>
      <View style={styles.header}>
        <Text style={styles.title}>Add a Fee</Text>
        {currentFee?.amount > 0 && (
          <TouchableOpacity
            onPress={() => { onClear && onClear(); onClose && onClose(); }}
            style={styles.clearBtn}
          >
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.fields}>
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Fee name</Text>
          <TextInput
            style={styles.input}
            value={feeName}
            onChangeText={setFeeName}
            placeholder="e.g. Service charge"
            placeholderTextColor={colors.textTertiary}
            returnKeyType="next"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Amount ($)</Text>
          <TextInput
            style={styles.input}
            value={feeAmount}
            onChangeText={setFeeAmount}
            placeholder="0.00"
            placeholderTextColor={colors.textTertiary}
            keyboardType="decimal-pad"
            returnKeyType="done"
          />
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.applyBtn, !canApply && styles.applyBtnDisabled]}
          onPress={handleApply}
          disabled={!canApply}
        >
          <Text style={styles.applyBtnText}>Apply Fee</Text>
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
    marginBottom: spacing.md,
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
  fields: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  field: {
    gap: spacing.xs,
  },
  fieldLabel: {
    ...typography.footnote,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  input: {
    height: touchTargets.standard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    ...typography.subheadline,
    color: colors.textPrimary,
    backgroundColor: colors.surface,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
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
