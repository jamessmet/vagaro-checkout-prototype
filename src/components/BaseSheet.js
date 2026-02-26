import React, { useEffect, useCallback, useRef } from 'react';
import {
  Modal,
  View,
  Animated,
  TouchableOpacity,
  StyleSheet,
  Easing,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, sheetConfig, shadows } from '../constants/theme';

export function BaseSheet({ visible, onClose, children, snapHeight = 440 }) {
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

  const closeSheet = useCallback(
    (onFinish) => {
      Animated.timing(progress, {
        toValue: 0,
        duration: sheetConfig.closeDuration,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished && onFinish) onFinish();
      });
    },
    [progress],
  );

  useEffect(() => {
    if (visible) {
      // Reset before opening so re-open always animates
      progress.setValue(0);
      openSheet();
    }
  }, [visible, openSheet, progress]);

  const handleClose = useCallback(() => {
    closeSheet(onClose);
  }, [closeSheet, onClose]);

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [snapHeight, 0],
  });

  const backdropOpacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.5],
  });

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
        style={styles.keyboardAvoid}
        pointerEvents="box-none"
      >
        <Animated.View
          style={[
            styles.sheet,
            {
              transform: [{ translateY }],
              paddingBottom: insets.bottom + 16,
            },
          ]}
        >
          {/* Drag handle */}
          <View style={styles.handle} />

          {/* Render children — pass closeSheet so sheets can trigger animated close */}
          {typeof children === 'function'
            ? children({ closeSheet: handleClose })
            : children}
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
  keyboardAvoid: {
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
    marginTop: 8,
    marginBottom: 8,
  },
});
