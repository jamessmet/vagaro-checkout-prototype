import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { TIP_OPTIONS } from '../constants/mockData';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

export function TipScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { subtotal, checkoutTotal } = route.params || {};
  const [selectedTipId, setSelectedTipId] = useState(null);
  const [customAmount, setCustomAmount] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  const computedTip = () => {
    if (!selectedTipId) return 0;
    const option = TIP_OPTIONS.find((o) => o.id === selectedTipId);
    if (!option) return 0;
    if (option.isCustom) return parseFloat(customAmount) || 0;
    // Tip computed against pre-tax subtotal
    return (subtotal || 0) * option.percent;
  };

  const tipAmount = computedTip();
  // Final total = checkout total (with tax/fee) + tip
  const total = (checkoutTotal || subtotal || 0) + tipAmount;

  const handleSelectTip = (option) => {
    setSelectedTipId(option.id);
    if (option.isCustom) {
      setShowCustomInput(true);
    } else {
      setShowCustomInput(false);
      setCustomAmount('');
    }
  };

  const handleConfirm = () => {
    navigation.navigate('CompletionScreen', {
      tipAmount,
      total,
    });
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerSpacer} />
        <Text style={styles.headerTitle}>Add a Tip?</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Staff appreciation message — customer-facing, no provider data */}
        <View style={styles.staffSection}>
          <View style={styles.staffAvatar}>
            <Text style={styles.staffAvatarText}>✨</Text>
          </View>
          <Text style={styles.thankYouText}>How was your service today?</Text>
          <Text style={styles.thankYouSubtext}>
            100% of your tip goes directly to your service provider.
          </Text>
        </View>

        {/* Tip options */}
        <View style={styles.optionsGrid}>
          {TIP_OPTIONS.map((option) => {
            const isSelected = selectedTipId === option.id;
            const tipValue = option.isCustom
              ? null
              : (subtotal || 0) * option.percent;

            return (
              <TouchableOpacity
                key={option.id}
                onPress={() => handleSelectTip(option)}
                style={[styles.optionCard, isSelected && styles.optionCardActive]}
                accessibilityRole="button"
                accessibilityLabel={option.label}
                accessibilityState={{ selected: isSelected }}
              >
                <Text style={[styles.optionLabel, isSelected && styles.optionLabelActive]}>
                  {option.label}
                </Text>
                {tipValue !== null && (
                  <Text style={[styles.optionAmount, isSelected && styles.optionAmountActive]}>
                    ${tipValue.toFixed(2)}
                  </Text>
                )}
                {option.isCustom && (
                  <Text style={[styles.optionAmount, isSelected && styles.optionAmountActive]}>
                    Enter amount
                  </Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Custom amount input */}
        {showCustomInput && (
          <View style={styles.customInputRow}>
            <Text style={styles.prefix}>$</Text>
            <TextInput
              style={styles.customInput}
              value={customAmount}
              onChangeText={setCustomAmount}
              placeholder="0.00"
              placeholderTextColor={colors.textTertiary}
              keyboardType="decimal-pad"
              autoFocus
            />
          </View>
        )}

        {/* Total preview — no subtotal/tax/service details (customer-facing) */}
        <View style={styles.totalPreview}>
          {tipAmount > 0 && (
            <View style={styles.totalRow}>
              <Text style={styles.totalRowLabel}>Tip</Text>
              <Text style={styles.totalRowValue}>${tipAmount.toFixed(2)}</Text>
            </View>
          )}
          <View style={[styles.totalRow, styles.totalRowBold]}>
            <Text style={styles.totalBoldLabel}>Total</Text>
            <Text style={styles.totalBoldValue}>${total.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* CTA */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
        <TouchableOpacity
          onPress={handleConfirm}
          style={[styles.confirmBtn, !selectedTipId && styles.confirmBtnDisabled]}
          disabled={!selectedTipId}
          accessibilityRole="button"
          accessibilityLabel="Confirm tip"
          accessibilityHint={!selectedTipId ? 'Select a tip option above to continue' : undefined}
        >
          <Text style={styles.confirmBtnText}>
            {selectedTipId === 'no_tip'
              ? 'No Tip'
              : tipAmount > 0
              ? `Add $${tipAmount.toFixed(2)} Tip`
              : 'Confirm'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    minHeight: touchTargets.standard,
  },
  headerTitle: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  headerSpacer: {
    width: 60,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  staffSection: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  staffAvatar: {
    width: 72,
    height: 72,
    borderRadius: radii.full,
    backgroundColor: colors.brandLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  staffAvatarText: {
    fontSize: 32,
  },
  thankYouText: {
    ...typography.title2,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  thankYouSubtext: {
    ...typography.footnote,
    color: colors.textTertiary,
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  optionCard: {
    width: '47%',
    minHeight: 80,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionCardActive: {
    borderColor: colors.brand,
    backgroundColor: colors.brandLight,
  },
  optionLabel: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  optionLabelActive: {
    color: colors.brand,
  },
  optionAmount: {
    ...typography.footnote,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
  optionAmountActive: {
    color: colors.brandDark,
  },
  customInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.brand,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
    minHeight: touchTargets.standard,
  },
  prefix: {
    ...typography.headline,
    color: colors.textSecondary,
    marginRight: spacing.xs,
  },
  customInput: {
    flex: 1,
    ...typography.headline,
    color: colors.textPrimary,
    paddingVertical: spacing.md,
  },
  totalPreview: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
    minHeight: 28,
  },
  totalRowBold: {
    borderTopWidth: 1,
    borderTopColor: colors.separator,
    marginTop: spacing.xs,
    paddingTop: spacing.sm,
  },
  totalRowLabel: {
    ...typography.subheadline,
    color: colors.textSecondary,
  },
  totalRowValue: {
    ...typography.subheadline,
    color: colors.textPrimary,
  },
  totalBoldLabel: {
    ...typography.headline,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  totalBoldValue: {
    ...typography.headline,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: colors.background,
  },
  confirmBtn: {
    height: touchTargets.customerCTA,
    backgroundColor: colors.brand,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmBtnDisabled: {
    opacity: 0.4,
  },
  confirmBtnText: {
    ...typography.headline,
    color: colors.textInverse,
    fontWeight: '700',
    fontSize: 18,
  },
});
