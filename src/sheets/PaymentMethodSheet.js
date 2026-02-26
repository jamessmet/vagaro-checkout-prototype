import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BaseSheet } from '../components/BaseSheet';
import {
  PAYMENT_METHODS_DIGITAL,
  PAYMENT_METHODS_CASH,
  PAYMENT_METHODS_ADVANCED,
} from '../constants/mockData';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

function SectionHeader({ title }) {
  return <Text style={styles.sectionHeader}>{title}</Text>;
}

function MethodRow({ method, selected, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.methodRow, selected && styles.methodRowSelected]}
      onPress={() => onPress(method.id)}
      activeOpacity={0.7}
    >
      <View style={[styles.methodIcon, selected && styles.methodIconSelected]}>
        <Ionicons
          name={method.icon}
          size={20}
          color={selected ? colors.textInverse : colors.textSecondary}
        />
      </View>
      <Text style={[styles.methodLabel, selected && styles.methodLabelSelected]}>
        {method.label}
      </Text>
      {selected && (
        <Ionicons name="checkmark" size={18} color={colors.brand} />
      )}
    </TouchableOpacity>
  );
}

export function PaymentMethodSheet({ visible, selectedMethodId, onSelect, onClose }) {
  const [advancedExpanded, setAdvancedExpanded] = useState(false);

  const handleSelect = (id) => {
    if (onSelect) onSelect(id);
    if (onClose) onClose();
  };

  return (
    <BaseSheet visible={visible} onClose={onClose} snapHeight={560}>
      {/* Sheet header */}
      <View style={styles.header}>
        <Text style={styles.title}>Pay with…</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="close" size={20} color={colors.textTertiary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Digital */}
        <SectionHeader title="DIGITAL" />
        {PAYMENT_METHODS_DIGITAL.map((m) => (
          <MethodRow
            key={m.id}
            method={m}
            selected={selectedMethodId === m.id}
            onPress={handleSelect}
          />
        ))}

        {/* Cash & Other */}
        <SectionHeader title="CASH & OTHER" />
        {PAYMENT_METHODS_CASH.map((m) => (
          <MethodRow
            key={m.id}
            method={m}
            selected={selectedMethodId === m.id}
            onPress={handleSelect}
          />
        ))}

        {/* Advanced — collapsible */}
        <TouchableOpacity
          style={styles.advancedToggle}
          onPress={() => setAdvancedExpanded((v) => !v)}
          activeOpacity={0.7}
        >
          <Text style={styles.advancedToggleText}>ADVANCED</Text>
          <Ionicons
            name={advancedExpanded ? 'chevron-up' : 'chevron-down'}
            size={14}
            color={colors.textTertiary}
          />
        </TouchableOpacity>

        {advancedExpanded &&
          PAYMENT_METHODS_ADVANCED.map((m) => (
            <MethodRow
              key={m.id}
              method={m}
              selected={selectedMethodId === m.id}
              onPress={handleSelect}
            />
          ))}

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
  sectionHeader: {
    ...typography.caption1,
    color: colors.textTertiary,
    fontWeight: '600',
    letterSpacing: 0.5,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xs,
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    minHeight: touchTargets.standard,
    gap: spacing.md,
  },
  methodRowSelected: {
    backgroundColor: colors.brandLight,
  },
  methodIcon: {
    width: 36,
    height: 36,
    borderRadius: radii.sm,
    backgroundColor: colors.pillBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodIconSelected: {
    backgroundColor: colors.brand,
  },
  methodLabel: {
    flex: 1,
    ...typography.subheadline,
    color: colors.textPrimary,
  },
  methodLabelSelected: {
    color: colors.brand,
    fontWeight: '500',
  },
  advancedToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.xs,
  },
  advancedToggleText: {
    ...typography.caption1,
    color: colors.textTertiary,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
