import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCheckout } from '../context/CheckoutContext';
import { colors, spacing, typography, touchTargets } from '../constants/theme';

export function TapToPayScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { totals } = useCheckout();
  const scale = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(null);

  useEffect(() => {
    // NFC pulse loop — scale 1.0 ↔ 1.08
    pulseAnim.current = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.08, duration: 750, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1.0,  duration: 750, useNativeDriver: true }),
      ]),
    );
    pulseAnim.current.start();

    // Auto-navigate after 2 s
    const timer = setTimeout(() => {
      pulseAnim.current?.stop();
      navigation.navigate('TipScreen');
    }, 2000);

    return () => {
      clearTimeout(timer);
      pulseAnim.current?.stop();
    };
  }, [navigation, scale]);

  const handleCancel = () => {
    pulseAnim.current?.stop();
    navigation.goBack();
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <StatusBar hidden />

      {/* Cancel */}
      <TouchableOpacity
        style={styles.cancelBtn}
        onPress={handleCancel}
        activeOpacity={0.7}
      >
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>

      {/* Center content */}
      <View style={styles.content}>
        {/* NFC wave icon with pulse */}
        <Animated.View style={[styles.nfcWrap, { transform: [{ scale }] }]}>
          <Ionicons name="wifi" size={96} color="white" style={styles.nfcIcon} />
        </Animated.View>

        <Text style={styles.amount}>${totals.total.toFixed(2)}</Text>
        <Text style={styles.instruction}>Hold device near reader</Text>
        <Text style={styles.subInstruction}>
          Supports contactless cards · Apple Pay · Google Pay
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.dark,
  },
  cancelBtn: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.lg,
    minHeight: touchTargets.minimum,
    justifyContent: 'center',
    zIndex: 10,
  },
  cancelText: {
    ...typography.body,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
  },
  nfcWrap: {
    marginBottom: spacing.xxxl,
    // Rotate so NFC "waves" face upward like a contactless icon
    transform: [{ rotate: '90deg' }, { scaleX: -1 }],
  },
  nfcIcon: {
    opacity: 0.95,
  },
  amount: {
    fontSize: 40,
    fontWeight: '700',
    color: 'white',
    marginBottom: spacing.md,
  },
  instruction: {
    ...typography.body,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subInstruction: {
    ...typography.footnote,
    color: 'rgba(255,255,255,0.4)',
    textAlign: 'center',
  },
});
