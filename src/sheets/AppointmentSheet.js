import React, { useEffect, useCallback, useRef } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Animated,
  StyleSheet,
  Easing,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, typography, touchTargets, radii, sheetConfig, shadows } from '../constants/theme';

const SNAP_HEIGHT = 540;

export function AppointmentSheet({ visible, appointment, onClose, onCheckout }) {
  const insets = useSafeAreaInsets();
  const progress = useRef(new Animated.Value(0)).current;

  const openSheet = useCallback(() => {
    Animated.spring(progress, {
      toValue: 1,
      tension: 65,
      friction: 11,
      useNativeDriver: true,
    }).start();
  }, [progress]);

  const closeSheet = useCallback((onFinish) => {
    Animated.timing(progress, {
      toValue: 0,
      duration: sheetConfig.closeDuration,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished && onFinish) onFinish();
    });
  }, [progress]);

  useEffect(() => {
    if (visible) {
      progress.setValue(0);
      openSheet();
    }
  }, [visible, openSheet, progress]);

  const handleClose = useCallback(() => closeSheet(onClose), [closeSheet, onClose]);
  const handleCheckout = useCallback(() => closeSheet(onCheckout), [closeSheet, onCheckout]);

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [SNAP_HEIGHT, 0],
  });

  const backdropOpacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.5],
  });

  if (!visible || !appointment) return null;

  const services = appointment.services || [];
  const subtotal = services.reduce((s, svc) => s + (svc.price ?? 0), 0);

  return (
    <Modal
      transparent
      animationType="none"
      statusBarTranslucent
      visible={visible}
      onRequestClose={handleClose}
    >
      <Animated.View
        style={[styles.backdrop, { opacity: backdropOpacity }]}
        pointerEvents="none"
      />
      <TouchableOpacity
        style={StyleSheet.absoluteFill}
        onPress={handleClose}
        activeOpacity={1}
      />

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

        {/* Customer row */}
        <View style={styles.customerRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{appointment.clientInitials || 'SC'}</Text>
          </View>
          <View style={styles.customerInfo}>
            <Text style={styles.customerName}>{appointment.clientName}</Text>
            {appointment.membership && (
              <View style={styles.membershipBadge}>
                <Text style={styles.membershipText}>{appointment.membership}</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.divider} />

        {/* Services list */}
        <ScrollView style={styles.servicesList} showsVerticalScrollIndicator={false}>
          {services.map((svc, i) => (
            <View
              key={svc.id}
              style={[
                styles.serviceRow,
                i < services.length - 1 && styles.serviceRowBorder,
              ]}
            >
              <View style={styles.serviceInfo}>
                <Text style={styles.serviceName}>{svc.name}</Text>
                <Text style={styles.serviceDetail}>{svc.provider}</Text>
              </View>
              <Text style={styles.servicePrice}>${svc.price.toFixed(2)}</Text>
            </View>
          ))}

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Est. Total</Text>
            <Text style={styles.totalValue}>${subtotal.toFixed(2)}</Text>
          </View>

          <Text style={styles.membershipNote}>Membership discount applied</Text>
        </ScrollView>

        {/* CTAs */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.checkoutBtn}
            onPress={handleCheckout}
            activeOpacity={0.85}
          >
            <Text style={styles.checkoutBtnText}>Checkout →</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleClose} style={styles.editLink}>
            <Text style={styles.editLinkText}>Edit Appointment</Text>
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
  customerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radii.full,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    ...typography.headline,
    color: colors.textInverse,
    fontWeight: '700',
  },
  customerInfo: {
    flex: 1,
  },
  customerName: {
    ...typography.headline,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  membershipBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.successLight,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  membershipText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.success,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  servicesList: {
    paddingHorizontal: spacing.lg,
    maxHeight: 230,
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
  serviceDetail: {
    ...typography.caption1,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
  servicePrice: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.separator,
    marginTop: spacing.xs,
  },
  totalLabel: {
    ...typography.subheadline,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  totalValue: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  membershipNote: {
    ...typography.caption1,
    color: colors.textTertiary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  checkoutBtn: {
    height: touchTargets.primaryCTA,
    backgroundColor: colors.brand,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  checkoutBtnText: {
    ...typography.headline,
    color: colors.textInverse,
    fontWeight: '700',
  },
  editLink: {
    height: touchTargets.minimum,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editLinkText: {
    ...typography.footnote,
    color: colors.textTertiary,
  },
});
