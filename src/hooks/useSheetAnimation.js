import { useRef, useCallback } from 'react';
import { Animated, Easing } from 'react-native';
import { sheetConfig } from '../constants/theme';

/**
 * Single Animated.Value (progress 0→1) drives all sheet animations.
 * RULE: no setState inside animation callbacks — caller handles state via onFinish.
 */
export function useSheetAnimation(snapHeight = 400) {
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
        if (finished && onFinish) {
          onFinish();
        }
      });
    },
    [progress],
  );

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [snapHeight, 0],
  });

  const backdropOpacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.5],
  });

  return {
    progress,
    translateY,
    backdropOpacity,
    openSheet,
    closeSheet,
  };
}
