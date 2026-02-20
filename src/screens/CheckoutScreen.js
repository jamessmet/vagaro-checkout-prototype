import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useCheckoutState } from '../hooks/useCheckoutState';
import { CartItem } from '../components/CartItem';
import { TotalsBlock } from '../components/TotalsBlock';
import { ModifierPillRow } from '../components/ModifierPillRow';
import { PaymentFooter } from '../components/PaymentFooter';
import { NoteSheet } from '../sheets/NoteSheet';
import { DiscountSheet } from '../sheets/DiscountSheet';
import { FeeSheet } from '../sheets/FeeSheet';
import { SplitPaySheet } from '../sheets/SplitPaySheet';
import { MoreSheet } from '../sheets/MoreSheet';
import { PAYMENT_METHODS } from '../constants/mockData';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

export function CheckoutScreen({ navigation, route }) {
  const {
    state,
    activeModifiers,
    removeCartItem,
    applyDiscount,
    clearDiscount,
    applyFee,
    clearFee,
    setNote,
    setSplitPay,
    setPaymentMethod,
  } = useCheckoutState();

  const [activeSheet, setActiveSheet] = useState(null); // 'discount'|'fee'|'note'|'splitPay'|'more'

  const openSheet = (name) => setActiveSheet(name);
  const closeSheet = () => setActiveSheet(null);

  const handleCharge = () => {
    navigation.navigate('TapToPayScreen', {
      total: state.total,
      subtotal: state.subtotal,
      paymentMethodId: state.selectedPaymentMethodId,
    });
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <StatusBar style="dark" />

      {/* Nav header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          accessibilityLabel="Back"
          accessibilityRole="button"
        >
          <Text style={styles.backText}>‹ Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Scrollable body */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Cart section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Services</Text>
          <View style={styles.card}>
            {state.cartItems.map((item, index) => (
              <View key={item.id}>
                <CartItem
                  serviceName={item.name}
                  staffName={item.staffName}
                  price={item.price}
                  duration={item.durationMinutes}
                  showRemove={state.cartItems.length > 1}
                  onRemove={() => removeCartItem(item.id)}
                />
                {index < state.cartItems.length - 1 && <View style={styles.rowDivider} />}
              </View>
            ))}
          </View>
        </View>

        {/* Modifier pills */}
        <ModifierPillRow
          onDiscountPress={() => openSheet('discount')}
          onFeePress={() => openSheet('fee')}
          onNotePress={() => openSheet('note')}
          onSplitPayPress={() => openSheet('splitPay')}
          onMorePress={() => openSheet('more')}
          activeModifiers={activeModifiers}
        />

        {/* Note preview */}
        {state.note ? (
          <TouchableOpacity
            onPress={() => openSheet('note')}
            style={styles.notePreview}
          >
            <Text style={styles.noteLabel}>Note</Text>
            <Text style={styles.noteText} numberOfLines={2}>{state.note}</Text>
          </TouchableOpacity>
        ) : null}

        {/* Totals */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Summary</Text>
          <View style={styles.card}>
            <TotalsBlock
              subtotal={state.subtotal}
              discount={state.discountAmount}
              discountLabel={state.discount.label}
              fee={state.fee.amount}
              feeLabel={state.fee.name}
              taxRate={state.taxRate}
              taxAmount={state.taxAmount}
              tip={state.tipAmount}
              total={state.total}
            />
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Payment footer */}
      <PaymentFooter
        paymentMethods={PAYMENT_METHODS}
        selectedMethodId={state.selectedPaymentMethodId}
        onMethodSelect={setPaymentMethod}
        chargeAmount={state.total}
        onCharge={handleCharge}
      />

      {/* Secondary sheets */}
      <DiscountSheet
        visible={activeSheet === 'discount'}
        onClose={closeSheet}
        currentDiscount={state.discount}
        onApply={applyDiscount}
        onClear={clearDiscount}
      />
      <FeeSheet
        visible={activeSheet === 'fee'}
        onClose={closeSheet}
        currentFee={state.fee}
        onApply={applyFee}
        onClear={clearFee}
      />
      <NoteSheet
        visible={activeSheet === 'note'}
        onClose={closeSheet}
        currentNote={state.note}
        onSave={setNote}
      />
      <SplitPaySheet
        visible={activeSheet === 'splitPay'}
        onClose={closeSheet}
        total={state.total}
        currentSplitPay={state.splitPay}
        onApply={setSplitPay}
        onClear={() => setSplitPay(false, [])}
      />
      <MoreSheet
        visible={activeSheet === 'more'}
        onClose={closeSheet}
        onSelectOption={(id) => console.log('More option:', id)}
      />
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
  backBtn: {
    minWidth: 60,
    minHeight: touchTargets.minimum,
    justifyContent: 'center',
  },
  backText: {
    ...typography.body,
    color: colors.brand,
  },
  headerTitle: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  headerRight: {
    minWidth: 60,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: spacing.lg,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    ...typography.footnote,
    color: colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    overflow: 'hidden',
  },
  rowDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginLeft: spacing.lg,
  },
  notePreview: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.md,
    borderRadius: radii.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.brand,
    gap: spacing.sm,
  },
  noteLabel: {
    ...typography.footnote,
    color: colors.brand,
    fontWeight: '600',
  },
  noteText: {
    flex: 1,
    ...typography.footnote,
    color: colors.textSecondary,
  },
  bottomSpacer: {
    height: spacing.huge,
  },
});
