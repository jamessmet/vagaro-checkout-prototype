import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BaseSheet } from '../components/BaseSheet';
import { MORE_ACTIONS } from '../constants/mockData';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

function ActionRow({ action, onPress }) {
  return (
    <TouchableOpacity style={styles.actionRow} onPress={() => onPress && onPress(action.id)} activeOpacity={0.7}>
      <View style={styles.iconBox}>
        <Ionicons name={action.icon} size={20} color={colors.brand} />
      </View>
      <View style={styles.actionInfo}>
        <Text style={styles.actionLabel}>{action.label}</Text>
        <Text style={styles.actionDesc} numberOfLines={1}>{action.desc}</Text>
      </View>
      <Ionicons name="chevron-forward" size={16} color={colors.textTertiary} />
    </TouchableOpacity>
  );
}

function Section({ title, actions, onPress }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionHeader}>{title}</Text>
      {actions.map((action) => (
        <ActionRow key={action.id} action={action} onPress={onPress} />
      ))}
    </View>
  );
}

export function MoreSheet({ visible, onClose, onSelectOption }) {
  return (
    <BaseSheet visible={visible} onClose={onClose} snapHeight={700}>
      <View style={styles.header}>
        <Text style={styles.title}>More Options</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="close" size={20} color={colors.textTertiary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Section title="PAYMENT"  actions={MORE_ACTIONS.PAYMENT}  onPress={onSelectOption} />
        <Section title="CUSTOMER" actions={MORE_ACTIONS.CUSTOMER} onPress={onSelectOption} />
        <Section title="CART"     actions={MORE_ACTIONS.CART}     onPress={onSelectOption} />
        <View style={{ height: spacing.lg }} />
      </ScrollView>
    </BaseSheet>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  closeBtn: {
    width: touchTargets.minimum,
    height: touchTargets.minimum,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    marginTop: spacing.sm,
  },
  sectionHeader: {
    ...typography.caption1,
    color: colors.textTertiary,
    fontWeight: '600',
    letterSpacing: 0.5,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    minHeight: touchTargets.standard,
    gap: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: radii.sm,
    backgroundColor: colors.brandLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionInfo: {
    flex: 1,
  },
  actionLabel: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  actionDesc: {
    ...typography.caption1,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
});
