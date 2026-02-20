import { useRef, useCallback } from 'react';
import { Animated, Easing } from 'react-native';

const RING_DURATION = 1200;
const RING_STAGGER = 300;

/**
 * Three-ring NFC pulse loop.
 * Rings stagger via Animated.delay inside Animated.parallel.
 * useNativeDriver: true throughout.
 */
export function useNfcAnimation() {
  const ring1 = useRef(new Animated.Value(0)).current;
  const ring2 = useRef(new Animated.Value(0)).current;
  const ring3 = useRef(new Animated.Value(0)).current;
  const loopRef = useRef(null);

  const createRingAnimation = (ringValue, delay) =>
    Animated.sequence([
      Animated.delay(delay),
      Animated.timing(ringValue, {
        toValue: 1,
        duration: RING_DURATION,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(ringValue, {
        toValue: 0,
        duration: 0,
        useNativeDriver: true,
      }),
    ]);

  const startPulse = useCallback(() => {
    ring1.setValue(0);
    ring2.setValue(0);
    ring3.setValue(0);

    loopRef.current = Animated.loop(
      Animated.parallel([
        createRingAnimation(ring1, 0),
        createRingAnimation(ring2, RING_STAGGER),
        createRingAnimation(ring3, RING_STAGGER * 2),
      ]),
    );
    loopRef.current.start();
  }, [ring1, ring2, ring3]);

  const stopPulse = useCallback(() => {
    if (loopRef.current) {
      loopRef.current.stop();
      loopRef.current = null;
    }
    ring1.setValue(0);
    ring2.setValue(0);
    ring3.setValue(0);
  }, [ring1, ring2, ring3]);

  const ringStyle = (ringValue) => ({
    opacity: ringValue.interpolate({
      inputRange: [0, 0.3, 1],
      outputRange: [0, 0.6, 0],
    }),
    transform: [
      {
        scale: ringValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0.6, 1.8],
        }),
      },
    ],
  });

  return {
    ring1,
    ring2,
    ring3,
    ringStyle,
    startPulse,
    stopPulse,
  };
}
