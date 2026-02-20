import React, { useEffect, useImperativeHandle, forwardRef } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSheetAnimation } from '../hooks/useSheetAnimation';
import { colors, spacing, typography, touchTargets, sheetConfig, shadows } from '../constants/theme';

export const BaseSheet = forwardRef(function BaseSheet({
  visible,
  onClose,
  title,
  snapHeight = 400,
  showHandle = true,
  children,
}, ref) {
  const insets = useSafeAreaInsets();
  const { translateY, backdropOpacity, openSheet, closeSheet } = useSheetAnimation(snapHeight);

  // Expose close() so sheet action buttons can trigger the animated close
  useImperativeHandle(ref, () => ({
    close: () => closeSheet(onClose),
  }));

  // Open when becomes visible
  useEffect(() => {
    if (visible) {
      openSheet();
    }
  }, [visible, openSheet]);

  const handleClose = () => {
    // Animate out, then tell parent to set visible=false
    closeSheet(onClose);
  };

  if (!visible) return null;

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
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoiding}
        pointerEvents="box-none"
      >
        <Animated.View
          style={[
            styles.sheet,
            { transform: [{ translateY }], paddingBottom: insets.bottom + spacing.md },
          ]}
        >
          {showHandle && <View style={styles.handle} />}

          {title && (
            <View style={styles.header}>
              <Text style={styles.title}>{title}</Text>
              <TouchableOpacity
                onPress={handleClose}
                style={styles.closeBtn}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                accessibilityLabel="Close"
                accessibilityRole="button"
              >
                <Text style={styles.closeIcon}>✕</Text>
              </TouchableOpacity>
            </View>
          )}

          {children}
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.backdrop,
  },
  keyboardAvoiding: {
    flex: 1,
    justifyContent: 'flex-end',
    pointerEvents: 'box-none',
  },
  sheet: {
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
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  closeBtn: {
    width: touchTargets.minimum,
    height: touchTargets.minimum,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    fontSize: 16,
    color: colors.textTertiary,
  },
});
