import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { BaseSheet } from '../components/BaseSheet';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

export function SplitPaySheet({ visible, onClose, total, currentSplitPay, onApply, onClear }) {
  const sheetRef = useRef(null);
  const [splitCount, setSplitCount] = useState(2);

  useEffect(() => {
    if (visible && currentSplitPay?.splits?.length > 0) {
      setSplitCount(currentSplitPay.splits.length);
    } else if (visible) {
      setSplitCount(2);
    }
  }, [visible, currentSplitPay]);

  const splitAmount = total > 0 ? (total / splitCount).toFixed(2) : '0.00';

  const handleApply = () => {
    const splits = Array.from({ length: splitCount }, (_, i) => ({
      id: `split_${i + 1}`,
      amount: parseFloat(splitAmount),
      label: `Person ${i + 1}`,
      paid: false,
    }));
    onApply(true, splits);
    sheetRef.current?.close();
  };

  const handleClear = () => {
    onClear();
    sheetRef.current?.close();
  };

  return (
    <BaseSheet ref={sheetRef} visible={visible} onClose={onClose} title="Split Payment" snapHeight={420}>
      <View style={styles.content}>
        <Text style={styles.totalLabel}>
          Total: ${total.toFixed(2)}
        </Text>

        <Text style={styles.sectionLabel}>Number of ways to split</Text>
        <View style={styles.splitRow}>
          {[2, 3, 4].map((count) => (
            <TouchableOpacity
              key={count}
              onPress={() => setSplitCount(count)}
              style={[styles.splitBtn, splitCount === count && styles.splitBtnActive]}
            >
              <Text style={[styles.splitBtnText, splitCount === count && styles.splitBtnTextActive]}>
                {count} ways
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.preview}>
          {Array.from({ length: splitCount }, (_, i) => (
            <View key={i} style={styles.previewRow}>
              <Text style={styles.previewLabel}>Person {i + 1}</Text>
              <Text style={styles.previewAmount}>${splitAmount}</Text>
            </View>
          ))}
        </View>

        <View style={styles.actions}>
          {currentSplitPay?.enabled && (
            <TouchableOpacity onPress={handleClear} style={styles.clearBtn}>
              <Text style={styles.clearText}>Remove Split</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={handleApply} style={styles.applyBtn}>
            <Text style={styles.applyText}>Apply Split Pay</Text>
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
  totalLabel: {
    ...typography.headline,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  sectionLabel: {
    ...typography.footnote,
    color: colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  splitRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  splitBtn: {
    flex: 1,
    height: touchTargets.standard,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.pill,
    backgroundColor: colors.pillBackground,
  },
  splitBtnActive: {
    backgroundColor: colors.brandLight,
    borderWidth: 1.5,
    borderColor: colors.brand,
  },
  splitBtnText: {
    ...typography.subheadline,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  splitBtnTextActive: {
    color: colors.brand,
    fontWeight: '700',
  },
  preview: {
    backgroundColor: colors.background,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  previewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
    minHeight: 32,
  },
  previewLabel: {
    ...typography.subheadline,
    color: colors.textSecondary,
  },
  previewAmount: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '600',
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
  applyText: {
    ...typography.headline,
    color: colors.textInverse,
    fontWeight: '700',
  },
});
