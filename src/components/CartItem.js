import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

export function CartItem({ serviceName, staffName, price, duration, onRemove, showRemove }) {
  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.serviceName} numberOfLines={1}>
          {serviceName}
        </Text>
        <Text style={styles.staffName} numberOfLines={1}>
          {staffName}
          {duration ? ` · ${duration} min` : ''}
        </Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.price}>${price.toFixed(2)}</Text>
        {showRemove && onRemove && (
          <TouchableOpacity
            onPress={onRemove}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={styles.removeBtn}
            accessibilityLabel={`Remove ${serviceName}`}
            accessibilityRole="button"
          >
            <Text style={styles.removeIcon}>✕</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    minHeight: touchTargets.minimum,
  },
  info: {
    flex: 1,
    marginRight: spacing.md,
  },
  serviceName: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  staffName: {
    ...typography.footnote,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  price: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  removeBtn: {
    width: touchTargets.minimum,
    height: touchTargets.minimum,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.full,
  },
  removeIcon: {
    fontSize: 14,
    color: colors.textTertiary,
  },
});
