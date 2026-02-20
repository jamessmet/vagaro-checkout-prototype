import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { BaseSheet } from '../components/BaseSheet';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

export function ContactlessSheet({ visible, onClose, onSelectContactless }) {
  const sheetRef = useRef(null);

  const handleSelect = () => {
    onSelectContactless('contactless');
    sheetRef.current?.close();
  };

  return (
    <BaseSheet ref={sheetRef} visible={visible} onClose={onClose} title="Tap to Pay" snapHeight={260}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>📱</Text>
        </View>

        <Text style={styles.heading}>Contactless Payment</Text>
        <Text style={styles.description}>
          Accept contactless card, Apple Pay, and Google Pay payments directly from your device.
        </Text>

        <TouchableOpacity onPress={handleSelect} style={styles.btn}>
          <Text style={styles.btnText}>Use Tap to Pay</Text>
        </TouchableOpacity>
      </View>
    </BaseSheet>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: radii.xl,
    backgroundColor: colors.brandLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  icon: {
    fontSize: 36,
  },
  heading: {
    ...typography.title2,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  btn: {
    width: '100%',
    height: touchTargets.primaryCTA,
    backgroundColor: colors.brand,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    ...typography.headline,
    color: colors.textInverse,
    fontWeight: '700',
  },
});
