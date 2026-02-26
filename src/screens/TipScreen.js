import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { TipOption } from '../components/TipOption';
import { useCheckout } from '../context/CheckoutContext';
import { TIP_PRESETS } from '../constants/mockData';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

export function TipScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { totals, setTipAmount } = useCheckout();
  const [selectedId, setSelectedId] = useState(null);
  const [customAmount, setCustomAmount] = useState('');
  const [showCustom, setShowCustom] = useState(false);

  const tipBase = totals.tipBase; // total before tip

  const resolvedTip = () => {
    if (!selectedId) return 0;
    if (selectedId === 'custom') return parseFloat(customAmount) || 0;
    const preset = TIP_PRESETS.find((p) => p.id === selectedId);
    if (!preset) return 0;
    // Recalculate from base (handles case where totals changed via discount/fee)
    return parseFloat((tipBase * preset.percent / 100).toFixed(2));
  };

  const tipAmount = resolvedTip();
  const finalTotal = tipBase + tipAmount;

  const handleSelectPreset = (preset) => {
    setSelectedId(preset.id);
    setShowCustom(false);
    setCustomAmount('');
  };

  const handleCustomPress = () => {
    setSelectedId('custom');
    setShowCustom(true);
  };

  const handleNoTip = () => {
    setSelectedId('notip');
    setShowCustom(false);
    setCustomAmount('');
  };

  const handleConfirm = () => {
    setTipAmount(tipAmount);
    navigation.navigate('CompletionScreen');
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <StatusBar style="dark" />

      {/* Skip link (operator escape) */}
      <TouchableOpacity
        style={[styles.skipBtn, { top: insets.top + 12 }]}
        onPress={() => {
          setTipAmount(0);
          navigation.navigate('CompletionScreen');
        }}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.heading}>
          <Text style={styles.title}>Add a tip</Text>
          <Text style={styles.subtitle}>for Mia Russo</Text>
        </View>

        {/* 2×2 tip grid */}
        <View style={styles.grid}>
          <View style={styles.gridRow}>
            <TipOption
              preset={TIP_PRESETS[0]}
              selected={selectedId === TIP_PRESETS[0].id}
              onPress={handleSelectPreset}
            />
            <TipOption
              preset={TIP_PRESETS[1]}
              selected={selectedId === TIP_PRESETS[1].id}
              onPress={handleSelectPreset}
            />
          </View>
          <View style={styles.gridRow}>
            <TipOption
              preset={TIP_PRESETS[2]}
              selected={selectedId === TIP_PRESETS[2].id}
              onPress={handleSelectPreset}
            />
            <TipOption
              preset={TIP_PRESETS[3]}
              selected={selectedId === TIP_PRESETS[3].id}
              onPress={handleSelectPreset}
            />
          </View>
        </View>

        {/* Custom amount */}
        <TouchableOpacity
          style={[styles.customRow, selectedId === 'custom' && styles.customRowActive]}
          onPress={handleCustomPress}
          activeOpacity={0.7}
        >
          <Text style={[styles.customLabel, selectedId === 'custom' && styles.customLabelActive]}>
            Custom amount
          </Text>
        </TouchableOpacity>

        {showCustom && (
          <View style={styles.customInputRow}>
            <Text style={styles.currencyPrefix}>$</Text>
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

        {/* No tip link */}
        <TouchableOpacity style={styles.noTipBtn} onPress={handleNoTip}>
          <Text style={[styles.noTipText, selectedId === 'notip' && styles.noTipSelected]}>
            No tip
          </Text>
        </TouchableOpacity>

        {/* Totals preview */}
        <View style={styles.totalsCard}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal</Text>
            <Text style={styles.totalValue}>${totals.subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Tax</Text>
            <Text style={styles.totalValue}>${totals.tax.toFixed(2)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Tip</Text>
            <Text style={styles.totalValue}>
              {tipAmount > 0 ? `$${tipAmount.toFixed(2)}` : '—'}
            </Text>
          </View>
          <View style={styles.totalDivider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalBoldLabel}>Total</Text>
            <Text style={styles.totalBoldValue}>${finalTotal.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky confirm */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.sm }]}>
        <TouchableOpacity
          style={[styles.confirmBtn, selectedId === null && styles.confirmBtnDisabled]}
          onPress={handleConfirm}
          disabled={selectedId === null}
          activeOpacity={0.85}
        >
          <Text style={styles.confirmBtnText}>
            {selectedId === null
              ? 'Confirm'
              : selectedId === 'notip'
              ? 'No Tip — Continue'
              : `Confirm $${finalTotal.toFixed(2)}`}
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
  skipBtn: {
    position: 'absolute',
    right: spacing.lg,
    zIndex: 10,
    minHeight: touchTargets.minimum,
    justifyContent: 'center',
  },
  skipText: {
    ...typography.footnote,
    color: colors.textTertiary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: spacing.huge,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.huge,
  },
  heading: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textTertiary,
  },
  grid: {
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  gridRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  customRow: {
    height: touchTargets.standard,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  customRowActive: {
    borderColor: colors.brand,
    backgroundColor: colors.brandLight,
  },
  customLabel: {
    ...typography.subheadline,
    color: colors.textSecondary,
  },
  customLabelActive: {
    color: colors.brand,
    fontWeight: '600',
  },
  customInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: touchTargets.standard,
    borderWidth: 1.5,
    borderColor: colors.brand,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    marginBottom: spacing.sm,
    gap: spacing.xs,
  },
  currencyPrefix: {
    ...typography.headline,
    color: colors.textSecondary,
  },
  customInput: {
    flex: 1,
    ...typography.headline,
    color: colors.textPrimary,
  },
  noTipBtn: {
    height: touchTargets.minimum,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  noTipText: {
    ...typography.footnote,
    color: colors.textTertiary,
  },
  noTipSelected: {
    color: colors.brand,
    fontWeight: '600',
  },
  totalsCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.md,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
    minHeight: 28,
  },
  totalLabel: {
    ...typography.subheadline,
    color: colors.textSecondary,
  },
  totalValue: {
    ...typography.subheadline,
    color: colors.textPrimary,
  },
  totalDivider: {
    height: 1,
    backgroundColor: colors.separator,
    marginVertical: spacing.xs,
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
    height: touchTargets.primaryCTA,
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
  },
});
