import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSheetAnimation } from '../hooks/useSheetAnimation';
import { colors, spacing, typography, touchTargets, radii, sheetConfig, shadows } from '../constants/theme';

export function AppointmentSheet({ visible, appointment, onClose, onCheckout }) {
  const insets = useSafeAreaInsets();
  const snapHeight = 520;
  const { translateY, backdropOpacity, openSheet, closeSheet } = useSheetAnimation(snapHeight);

  useEffect(() => {
    if (visible) openSheet();
  }, [visible, openSheet]);

  const handleClose = () => {
    closeSheet(onClose);
  };

  const handleCheckout = () => {
    closeSheet(onCheckout);
  };

  if (!visible || !appointment) return null;

  const subtotal = appointment.services.reduce((sum, s) => sum + s.price, 0);
  const scheduledTime = new Date(appointment.scheduledAt).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <Modal
      transparent
      animationType="none"
      statusBarTranslucent
      visible={visible}
      onRequestClose={handleClose}
    >
      {/* Backdrop */}
      <Animated.View
        style={[styles.backdrop, { opacity: backdropOpacity }]}
        pointerEvents="none"
      />
      <TouchableOpacity
        style={StyleSheet.absoluteFill}
        onPress={handleClose}
        activeOpacity={1}
      />

      {/* Sheet */}
      <Animated.View
        style={[
          styles.sheet,
          {
            transform: [{ translateY }],
            paddingBottom: insets.bottom + spacing.lg,
          },
        ]}
      >
        {/* Handle */}
        <View style={styles.handle} />

        {/* Client info */}
        <View style={styles.clientRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{appointment.clientAvatarInitials}</Text>
          </View>
          <View style={styles.clientInfo}>
            <Text style={styles.clientName}>{appointment.clientName}</Text>
            <Text style={styles.clientPhone}>{appointment.clientPhone}</Text>
          </View>
          <View style={styles.timeChip}>
            <Text style={styles.timeChipText}>{scheduledTime}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Services */}
        <ScrollView
          style={styles.servicesList}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.sectionLabel}>Services</Text>
          {appointment.services.map((service, index) => (
            <View
              key={service.id}
              style={[styles.serviceRow, index < appointment.services.length - 1 && styles.serviceRowBorder]}
            >
              <View style={styles.serviceInfo}>
                <Text style={styles.serviceName}>{service.name}</Text>
                <Text style={styles.serviceDetails}>
                  {service.staffName} · {service.durationMinutes} min
                </Text>
              </View>
              <Text style={styles.servicePrice}>${service.price.toFixed(2)}</Text>
            </View>
          ))}

          <View style={styles.subtotalRow}>
            <Text style={styles.subtotalLabel}>Subtotal</Text>
            <Text style={styles.subtotalValue}>${subtotal.toFixed(2)}</Text>
          </View>
        </ScrollView>

        {/* Footer CTA */}
        <View style={styles.footer}>
          <TouchableOpacity
            onPress={handleClose}
            style={styles.cancelBtn}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <Text style={styles.cancelText}>Close</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleCheckout}
            style={styles.checkoutBtn}
            accessibilityRole="button"
            accessibilityLabel="Checkout"
          >
            <Text style={styles.checkoutText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.backdrop,
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.surface,
    borderTopLeftRadius: sheetConfig.borderRadius,
    borderTopRightRadius: sheetConfig.borderRadius,
    ...shadows.large,
  },
  handle: {
    width: sheetConfig.handleWidth,
    height: sheetConfig.handleHeight,
    backgroundColor: colors.sheetHandle,
    borderRadius: sheetConfig.handleHeight / 2,
    alignSelf: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  clientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radii.full,
    backgroundColor: colors.brandLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    ...typography.headline,
    color: colors.brand,
    fontWeight: '700',
  },
  clientInfo: {
    flex: 1,
  },
  clientName: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  clientPhone: {
    ...typography.footnote,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
  timeChip: {
    backgroundColor: colors.brandLight,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  timeChipText: {
    ...typography.footnote,
    color: colors.brand,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  servicesList: {
    paddingHorizontal: spacing.lg,
    maxHeight: 240,
  },
  sectionLabel: {
    ...typography.footnote,
    color: colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    minHeight: touchTargets.minimum,
  },
  serviceRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  serviceInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  serviceName: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  serviceDetails: {
    ...typography.caption1,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
  servicePrice: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  subtotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.separator,
    marginTop: spacing.xs,
  },
  subtotalLabel: {
    ...typography.subheadline,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  subtotalValue: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  cancelBtn: {
    flex: 1,
    height: touchTargets.primaryCTA,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  cancelText: {
    ...typography.headline,
    color: colors.textSecondary,
  },
  checkoutBtn: {
    flex: 2,
    height: touchTargets.primaryCTA,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.lg,
    backgroundColor: colors.brand,
  },
  checkoutText: {
    ...typography.headline,
    color: colors.textInverse,
    fontWeight: '700',
  },
});
