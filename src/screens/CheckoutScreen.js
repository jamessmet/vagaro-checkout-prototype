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
import { Ionicons } from '@expo/vector-icons';
import { useCheckout } from '../context/CheckoutContext';
import { CartItem } from '../components/CartItem';
import { TotalsBlock } from '../components/TotalsBlock';
import { ModifierPillRow } from '../components/ModifierPillRow';
import { PaymentFooter } from '../components/PaymentFooter';
import { DiscountSheet } from '../sheets/DiscountSheet';
import { FeeSheet } from '../sheets/FeeSheet';
import { NoteSheet } from '../sheets/NoteSheet';
import { SplitPaySheet } from '../sheets/SplitPaySheet';
import { MoreSheet } from '../sheets/MoreSheet';
import { PaymentMethodSheet } from '../sheets/PaymentMethodSheet';
import { ContactlessSheet } from '../sheets/ContactlessSheet';
import { colors, spacing, typography, touchTargets, radii, shadows } from '../constants/theme';

export function CheckoutScreen({ navigation }) {
  const {
    cartItems,
    removeCartItem,
    additionalDiscount,
    setAdditionalDiscount,
    fee,
    setFee,
    note,
    setNote,
    paymentMethod,
    setPaymentMethod,
    totals,
    activeModifiers,
  } = useCheckout();

  const [activeSheet, setActiveSheet] = useState(null);
  // 'discount'|'fee'|'note'|'splitPay'|'more'|'paymentMethod'|'contactless'

  const openSheet  = (name) => setActiveSheet(name);
  const closeSheet = ()     => setActiveSheet(null);

  const handleCharge = () => {
    navigation.navigate('TapToPayScreen');
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <StatusBar style="dark" />

      {/* Nav header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={24} color={colors.brand} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Checkout</Text>
          <Text style={styles.headerSub}>Sarah Chen</Text>
        </View>
        <TouchableOpacity style={styles.headerRight} activeOpacity={0.7}>
          <Ionicons name="time-outline" size={22} color={colors.textTertiary} />
        </TouchableOpacity>
      </View>

      {/* Customer strip */}
      <View style={styles.customerStrip}>
        <View style={styles.customerAvatar}>
          <Text style={styles.customerAvatarText}>SC</Text>
        </View>
        <Text style={styles.customerName}>Sarah Chen</Text>
        <View style={styles.vipBadge}>
          <Text style={styles.vipText}>VIP Color Club</Text>
        </View>
      </View>

      {/* Scrollable body */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Cart */}
        <View style={styles.card}>
          {cartItems.map((item, i) => (
            <View key={item.id}>
              {i > 0 && <View style={styles.itemDivider} />}
              <CartItem
                item={item}
                onEdit={() => {}}
                onRemove={cartItems.length > 1 ? removeCartItem : undefined}
              />
            </View>
          ))}
        </View>

        {/* Modifier pills */}
        <ModifierPillRow
          onDiscountPress={() => openSheet('discount')}
          onFeePress={()      => openSheet('fee')}
          onNotePress={()     => openSheet('note')}
          onPointsPress={()   => {}}
          onSplitPayPress={() => openSheet('splitPay')}
          onMorePress={()     => openSheet('more')}
          activeModifiers={activeModifiers}
        />

        {/* Note preview */}
        {note ? (
          <TouchableOpacity
            style={styles.notePreview}
            onPress={() => openSheet('note')}
            activeOpacity={0.7}
          >
            <Ionicons name="document-text-outline" size={14} color={colors.brand} />
            <Text style={styles.noteText} numberOfLines={2}>{note}</Text>
          </TouchableOpacity>
        ) : null}

        {/* Totals */}
        <View style={styles.card}>
          <TotalsBlock totals={totals} />
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Sticky footer */}
      <PaymentFooter
        paymentMethod={paymentMethod}
        chargeAmount={totals.total}
        onMethodPress={() => openSheet('paymentMethod')}
        onCharge={handleCharge}
      />

      {/* Sheets */}
      <DiscountSheet
        visible={activeSheet === 'discount'}
        currentDiscount={additionalDiscount}
        onApply={setAdditionalDiscount}
        onClear={() => setAdditionalDiscount(null)}
        onClose={closeSheet}
      />
      <FeeSheet
        visible={activeSheet === 'fee'}
        currentFee={fee}
        onApply={(name, amount) => setFee({ name, amount })}
        onClear={() => setFee(null)}
        onClose={closeSheet}
      />
      <NoteSheet
        visible={activeSheet === 'note'}
        currentNote={note}
        onSave={setNote}
        onClose={closeSheet}
      />
      <SplitPaySheet
        visible={activeSheet === 'splitPay'}
        total={totals.total}
        onApply={() => closeSheet()}
        onClear={closeSheet}
        onClose={closeSheet}
      />
      <MoreSheet
        visible={activeSheet === 'more'}
        onClose={closeSheet}
        onSelectOption={(id) => {
          closeSheet();
          if (id === 'send') setTimeout(() => openSheet('contactless'), 300);
        }}
      />
      <PaymentMethodSheet
        visible={activeSheet === 'paymentMethod'}
        selectedMethodId={paymentMethod}
        onSelect={setPaymentMethod}
        onClose={closeSheet}
      />
      <ContactlessSheet
        visible={activeSheet === 'contactless'}
        onSelect={(id) => console.log('Contactless:', id)}
        onClose={closeSheet}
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    minHeight: touchTargets.standard,
  },
  backBtn: {
    width: touchTargets.minimum,
    height: touchTargets.minimum,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -spacing.sm,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  headerSub: {
    ...typography.caption1,
    color: colors.textTertiary,
    marginTop: 1,
  },
  headerRight: {
    width: touchTargets.minimum,
    height: touchTargets.minimum,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customerStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  customerAvatar: {
    width: 36,
    height: 36,
    borderRadius: radii.full,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customerAvatarText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textInverse,
  },
  customerName: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  vipBadge: {
    backgroundColor: colors.successLight,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  vipText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.success,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: spacing.lg,
    gap: spacing.sm,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    marginHorizontal: spacing.lg,
    overflow: 'hidden',
    ...shadows.small,
  },
  itemDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginLeft: spacing.lg,
  },
  notePreview: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.brandLight,
    marginHorizontal: spacing.lg,
    padding: spacing.md,
    borderRadius: radii.md,
    gap: spacing.sm,
    borderLeftWidth: 3,
    borderLeftColor: colors.brand,
  },
  noteText: {
    flex: 1,
    ...typography.footnote,
    color: colors.textSecondary,
  },
});
