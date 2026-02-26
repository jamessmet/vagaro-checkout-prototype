import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  PanResponder,
  StyleSheet,
} from 'react-native';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

const REVEAL_WIDTH = 136; // total width of Edit + Remove buttons
const SWIPE_THRESHOLD = 50;

export function CartItem({ item, onEdit, onRemove }) {
  const translateX = useRef(new Animated.Value(0)).current;
  const isOpen = useRef(false);

  const snapOpen = () => {
    Animated.spring(translateX, {
      toValue: -REVEAL_WIDTH,
      tension: 65,
      friction: 11,
      useNativeDriver: true,
    }).start();
    isOpen.current = true;
  };

  const snapClosed = () => {
    Animated.spring(translateX, {
      toValue: 0,
      tension: 65,
      friction: 11,
      useNativeDriver: true,
    }).start();
    isOpen.current = false;
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > 6 && Math.abs(g.dx) > Math.abs(g.dy),
      onPanResponderMove: (_, g) => {
        const base = isOpen.current ? -REVEAL_WIDTH : 0;
        const newX = Math.max(-REVEAL_WIDTH, Math.min(0, base + g.dx));
        translateX.setValue(newX);
      },
      onPanResponderRelease: (_, g) => {
        const base = isOpen.current ? -REVEAL_WIDTH : 0;
        const moved = base + g.dx;
        if (moved < -SWIPE_THRESHOLD) {
          snapOpen();
        } else {
          snapClosed();
        }
      },
    }),
  ).current;

  const hasDiscount = item.discountedPrice !== undefined && item.discountedPrice !== null;

  return (
    <View style={styles.wrapper}>
      {/* Action buttons — revealed on swipe left */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editAction}
          onPress={() => {
            snapClosed();
            if (onEdit) onEdit(item);
          }}
        >
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.removeAction}
          onPress={() => {
            snapClosed();
            if (onRemove) onRemove(item.id);
          }}
        >
          <Text style={styles.removeText}>Remove</Text>
        </TouchableOpacity>
      </View>

      {/* Swipeable content row */}
      <Animated.View
        style={[styles.content, { transform: [{ translateX }] }]}
        {...panResponder.panHandlers}
      >
        <View style={styles.info}>
          <Text style={styles.serviceName} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.providerName} numberOfLines={1}>
            {item.provider}
          </Text>
        </View>

        <View style={styles.priceBlock}>
          {hasDiscount ? (
            <>
              <View style={styles.discountBadge}>
                <Text style={styles.discountBadgeText}>{item.discountLabel}</Text>
              </View>
              <Text style={styles.originalPrice}>${item.price.toFixed(2)}</Text>
              <Text style={styles.discountedPrice}>${item.discountedPrice.toFixed(2)}</Text>
            </>
          ) : (
            <Text style={styles.price}>${item.price.toFixed(2)}</Text>
          )}
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.surface,
    overflow: 'hidden',
    minHeight: touchTargets.minimum,
  },
  actions: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    flexDirection: 'row',
    width: REVEAL_WIDTH,
  },
  editAction: {
    flex: 1,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editText: {
    ...typography.footnote,
    color: colors.textInverse,
    fontWeight: '600',
  },
  removeAction: {
    flex: 1,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: {
    ...typography.footnote,
    color: colors.textInverse,
    fontWeight: '600',
  },
  content: {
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
  providerName: {
    ...typography.caption1,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
  priceBlock: {
    alignItems: 'flex-end',
  },
  price: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  discountBadge: {
    backgroundColor: colors.successLight,
    borderRadius: radii.xs,
    paddingHorizontal: 5,
    paddingVertical: 2,
    marginBottom: 3,
  },
  discountBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.success,
  },
  originalPrice: {
    ...typography.caption1,
    color: colors.textTertiary,
    textDecorationLine: 'line-through',
    marginBottom: 1,
  },
  discountedPrice: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '700',
  },
});
