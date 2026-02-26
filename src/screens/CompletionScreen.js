import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { ReceiptOptions } from '../components/ReceiptOptions';
import { useCheckout } from '../context/CheckoutContext';
import { colors, spacing, typography, touchTargets, radii, shadows } from '../constants/theme';

// SVG checkmark dimensions (100×100 viewBox)
const SVG_SIZE        = 120;
const CIRCLE_R        = 42;
const CX              = 50;
const CY              = 50;
const CIRCUMFERENCE   = 2 * Math.PI * CIRCLE_R; // ≈263.9

// Checkmark path M 22 50 L 42 70 L 78 32 — estimated length ≈ 85
const CHECK_PATH   = 'M 22 50 L 42 70 L 78 32';
const CHECK_LENGTH = 85;

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPath   = Animated.createAnimatedComponent(Path);

export function CompletionScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { totals } = useCheckout();

  const circleAnim = useRef(new Animated.Value(0)).current;
  const checkAnim  = useRef(new Animated.Value(0)).current;
  const scaleAnim  = useRef(new Animated.Value(1)).current;
  const fadeAnim   = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Haptic on mount
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});

    // 1. Circle draws (400ms)
    Animated.timing(circleAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: false,
    }).start();

    // 2. Checkmark draws (200ms) after circle
    setTimeout(() => {
      Animated.timing(checkAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }, 400);

    // 3. Scale pulse then fade-in content
    setTimeout(() => {
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 1.06, duration: 150, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1.0,  duration: 150, useNativeDriver: true }),
      ]).start();
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
    }, 600);
  }, [circleAnim, checkAnim, scaleAnim, fadeAnim]);

  const circleDash = circleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [CIRCUMFERENCE, 0],
  });
  const checkDash = checkAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [CHECK_LENGTH, 0],
  });

  const handleBack = () => navigation.popToTop();

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      {/* Top 40% — success green */}
      <View style={[styles.topSection, { paddingTop: insets.top + spacing.xl }]}>
        {/* Animated checkmark in white circle */}
        <Animated.View style={{ transform: [{ scale: scaleAnim }], marginBottom: spacing.lg }}>
          <View style={styles.checkCircle}>
            <Svg
              width={SVG_SIZE}
              height={SVG_SIZE}
              viewBox="0 0 100 100"
            >
              <AnimatedCircle
                cx={CX}
                cy={CY}
                r={CIRCLE_R}
                fill="none"
                stroke="white"
                strokeWidth={3}
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={circleDash}
                strokeLinecap="round"
                transform={`rotate(-90 ${CX} ${CY})`}
              />
              <AnimatedPath
                d={CHECK_PATH}
                fill="none"
                stroke="white"
                strokeWidth={4.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={CHECK_LENGTH}
                strokeDashoffset={checkDash}
              />
            </Svg>
          </View>
        </Animated.View>

        <Text style={styles.successTitle}>Payment complete</Text>
      </View>

      {/* Bottom 60% — white */}
      <View style={[styles.bottomSection, { paddingBottom: insets.bottom + spacing.md }]}>
        <Animated.View style={{ opacity: fadeAnim, flex: 1 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.bottomContent}
          >
            {/* Receipt summary card */}
            <View style={styles.receiptCard}>
              <Text style={styles.receiptName}>Sarah Chen</Text>
              <Text style={styles.receiptTotal}>${totals.total.toFixed(2)}</Text>
            </View>

            {/* Receipt options */}
            <View style={styles.section}>
              <ReceiptOptions onSelect={(id) => console.log('Receipt:', id)} />
            </View>

            {/* Rebook card */}
            <TouchableOpacity style={styles.rebookCard} activeOpacity={0.7}>
              <Ionicons name="calendar-outline" size={20} color={colors.brand} />
              <Text style={styles.rebookText}>Rebook Sarah Chen</Text>
              <Ionicons name="arrow-forward" size={16} color={colors.brand} />
            </TouchableOpacity>

            {/* Back to calendar */}
            <TouchableOpacity
              style={styles.backLink}
              onPress={handleBack}
              activeOpacity={0.7}
            >
              <Text style={styles.backLinkText}>Back to Calendar</Text>
            </TouchableOpacity>
          </ScrollView>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.success,
  },
  topSection: {
    flex: 2, // 40%
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircle: {
    width: SVG_SIZE,
    height: SVG_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: 'white',
    textAlign: 'center',
  },
  bottomSection: {
    flex: 3, // 60%
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  bottomContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    gap: spacing.md,
  },
  receiptCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...shadows.small,
  },
  receiptName: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  receiptTotal: {
    ...typography.title2,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  section: {
    gap: spacing.sm,
  },
  rebookCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.small,
  },
  rebookText: {
    flex: 1,
    ...typography.subheadline,
    color: colors.brand,
    fontWeight: '500',
  },
  backLink: {
    height: touchTargets.minimum,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backLinkText: {
    ...typography.footnote,
    color: colors.textTertiary,
  },
});
