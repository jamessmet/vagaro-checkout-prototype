import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { AppointmentSheet } from './AppointmentSheet';
import { MOCK_CALENDAR_DAY, MOCK_APPOINTMENT } from '../constants/mockData';
import { colors, spacing, typography, touchTargets, radii, shadows } from '../constants/theme';

function StatusBadge({ status }) {
  const isCompleted = status === 'completed';
  return (
    <View style={[styles.badge, isCompleted ? styles.badgeCompleted : styles.badgeConfirmed]}>
      <Text style={[styles.badgeText, isCompleted ? styles.badgeTextCompleted : styles.badgeTextConfirmed]}>
        {isCompleted ? 'Completed' : 'Confirmed'}
      </Text>
    </View>
  );
}

export function CalendarScreen({ navigation }) {
  const [sheetVisible, setSheetVisible] = useState(false);
  const [selectedApptId, setSelectedApptId] = useState(null);

  const handleApptPress = (apptId) => {
    // For prototype, always use the mock appointment
    setSelectedApptId(apptId);
    setSheetVisible(true);
  };

  const handleCheckout = () => {
    setSheetVisible(false);
    navigation.navigate('CheckoutScreen', { appointmentId: selectedApptId });
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Schedule</Text>
          <Text style={styles.headerDate}>{MOCK_CALENDAR_DAY.dayLabel}</Text>
        </View>
        <TouchableOpacity style={styles.headerAction}>
          <Text style={styles.headerActionText}>+ New</Text>
        </TouchableOpacity>
      </View>

      {/* Timeline */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionLabel}>Today's Appointments</Text>

        {MOCK_CALENDAR_DAY.appointments.map((appt) => (
          <TouchableOpacity
            key={appt.id}
            onPress={() => handleApptPress(appt.id)}
            style={[styles.apptCard, appt.status === 'completed' && styles.apptCardCompleted]}
            activeOpacity={0.7}
          >
            <View style={styles.apptTime}>
              <Text style={styles.timeText}>{appt.time}</Text>
              <Text style={styles.durationText}>{appt.duration} min</Text>
            </View>

            <View style={styles.apptDivider} />

            <View style={styles.apptInfo}>
              <View style={styles.apptInfoTop}>
                <Text style={styles.clientName}>{appt.clientName}</Text>
                <StatusBadge status={appt.status} />
              </View>
              <Text style={styles.servicesText} numberOfLines={1}>
                {appt.services.join(', ')}
              </Text>
            </View>

            {appt.status === 'confirmed' && (
              <View style={styles.apptChevron}>
                <Text style={styles.chevronText}>›</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Appointment Detail Sheet */}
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
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    ...typography.largeTitle,
    color: colors.textPrimary,
  },
  headerDate: {
    ...typography.subheadline,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
  headerAction: {
    height: touchTargets.standard,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.brand,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerActionText: {
    ...typography.subheadline,
    color: colors.textInverse,
    fontWeight: '600',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.sm,
  },
  sectionLabel: {
    ...typography.footnote,
    color: colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
  },
  apptCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.md,
    minHeight: touchTargets.standard,
    ...shadows.small,
  },
  apptCardCompleted: {
    opacity: 0.6,
  },
  apptTime: {
    width: 60,
    alignItems: 'flex-end',
    marginRight: spacing.md,
  },
  timeText: {
    ...typography.footnote,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  durationText: {
    ...typography.caption1,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
  apptDivider: {
    width: 3,
    height: '100%',
    minHeight: 40,
    backgroundColor: colors.brand,
    borderRadius: 2,
    marginRight: spacing.md,
  },
  apptInfo: {
    flex: 1,
  },
  apptInfoTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xxs,
  },
  clientName: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  servicesText: {
    ...typography.caption1,
    color: colors.textTertiary,
  },
  apptChevron: {
    paddingLeft: spacing.sm,
  },
  chevronText: {
    fontSize: 20,
    color: colors.textTertiary,
  },
  badge: {
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: radii.xs,
  },
  badgeConfirmed: {
    backgroundColor: colors.brandLight,
  },
  badgeCompleted: {
    backgroundColor: colors.successLight,
  },
  badgeText: {
    ...typography.caption1,
    fontWeight: '600',
  },
  badgeTextConfirmed: {
    color: colors.brand,
  },
  badgeTextCompleted: {
    color: colors.success,
  },
});
