import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { AppointmentSheet } from '../sheets/AppointmentSheet';
import { MOCK_APPOINTMENT } from '../constants/mockData';
import { colors, spacing, typography, touchTargets, radii, shadows } from '../constants/theme';

const HOUR_HEIGHT = 72;
const TIME_COL_W  = 52;
const HOURS_START = 8;
const HOURS = [
  '8 AM', '9 AM', '10 AM', '11 AM', '12 PM',
  '1 PM', '2 PM', '3 PM', '4 PM', '5 PM', '6 PM', '7 PM',
];
const TOTAL_H    = HOURS.length * HOUR_HEIGHT;
const APPT_TOP   = (10 - HOURS_START) * HOUR_HEIGHT; // 144
const APPT_HEIGHT = 2.5 * HOUR_HEIGHT;               // 180

export function CalendarScreen({ navigation }) {
  const [sheetVisible, setSheetVisible] = useState(false);

  const handleCheckout = () => {
    navigation.navigate('CheckoutScreen');
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Schedule</Text>
          <Text style={styles.headerDate}>Tue, Feb 24</Text>
        </View>
        <TouchableOpacity style={styles.headerBtn} activeOpacity={0.7}>
          <Ionicons name="time-outline" size={22} color={colors.textTertiary} />
        </TouchableOpacity>
      </View>

      {/* Day timeline */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Relative container — all items absolutely positioned inside */}
        <View style={{ height: TOTAL_H, position: 'relative' }}>
          {/* Hour rows */}
          {HOURS.map((label, i) => (
            <View
              key={label}
              style={[styles.hourRow, { top: i * HOUR_HEIGHT }]}
              pointerEvents="none"
            >
              <Text style={styles.timeLabel}>{label}</Text>
              <View style={styles.hourLine} />
            </View>
          ))}

          {/* Sarah Chen appointment block */}
          <TouchableOpacity
            style={[
              styles.apptBlock,
              {
                top: APPT_TOP + 2,
                height: APPT_HEIGHT - 4,
                left: TIME_COL_W + 8,
                right: 8,
              },
            ]}
            onPress={() => setSheetVisible(true)}
            activeOpacity={0.85}
          >
            {/* Left accent bar */}
            <View style={styles.apptAccent} />

            <View style={styles.apptContent}>
              <View style={styles.apptTopRow}>
                <Text style={styles.apptClient} numberOfLines={1}>
                  Sarah Chen
                </Text>
                {/* Provider initials avatar */}
                <View style={styles.providerAvatar}>
                  <Text style={styles.providerAvatarText}>MR</Text>
                </View>
              </View>
              <Text style={styles.apptServices} numberOfLines={1}>
                Balayage + Blowout
              </Text>
              <Text style={styles.apptMeta}>10:00 AM · 2.5 hrs · Mia Russo</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={{ height: spacing.huge }} />
      </ScrollView>

      {/* Appointment detail sheet */}
      <AppointmentSheet
        visible={sheetVisible}
        appointment={MOCK_APPOINTMENT}
        onClose={() => setSheetVisible(false)}
        onCheckout={handleCheckout}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    ...typography.title2,
    color: colors.textPrimary,
  },
  headerDate: {
    ...typography.footnote,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
  headerBtn: {
    width: touchTargets.minimum,
    height: touchTargets.minimum,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: spacing.sm,
  },
  hourRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: HOUR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: 2,
  },
  timeLabel: {
    width: TIME_COL_W,
    ...typography.caption1,
    color: colors.textTertiary,
    textAlign: 'right',
    paddingRight: spacing.sm,
    paddingTop: 2,
    fontWeight: '500',
  },
  hourLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
    marginTop: 8,
  },
  apptBlock: {
    position: 'absolute',
    backgroundColor: colors.brand,
    borderRadius: radii.sm,
    flexDirection: 'row',
    overflow: 'hidden',
    ...shadows.medium,
  },
  apptAccent: {
    width: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  apptContent: {
    flex: 1,
    padding: spacing.sm,
  },
  apptTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xxs,
  },
  apptClient: {
    ...typography.footnote,
    color: colors.textInverse,
    fontWeight: '700',
    flex: 1,
  },
  providerAvatar: {
    width: 22,
    height: 22,
    borderRadius: radii.full,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.xs,
  },
  providerAvatarText: {
    fontSize: 9,
    fontWeight: '700',
    color: colors.textInverse,
  },
  apptServices: {
    ...typography.caption1,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: spacing.xxs,
  },
  apptMeta: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.65)',
  },
});
