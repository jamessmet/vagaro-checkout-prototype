import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BaseSheet } from '../components/BaseSheet';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

const OPTIONS = [
  { id: 'text',  label: 'Send via Text',  icon: 'chatbubble-outline',  desc: 'Customer pays by tapping a link in a text message' },
  { id: 'email', label: 'Send via Email', icon: 'mail-outline',         desc: 'Customer pays by clicking a link in their email' },
  { id: 'qr',    label: 'Show QR Code',   icon: 'qr-code-outline',      desc: 'Customer scans a QR code with their device' },
];

export function ContactlessSheet({ visible, onClose, onSelect }) {
  return (
    <BaseSheet visible={visible} onClose={onClose} snapHeight={440}>
      <View style={styles.header}>
        <Text style={styles.title}>Send to Customer</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="close" size={20} color={colors.textTertiary} />
        </TouchableOpacity>
      </View>

      {/* Warning banner */}
      <View style={styles.warningBanner}>
        <Ionicons name="warning-outline" size={16} color={colors.warning} />
        <Text style={styles.warningText}>
          Transaction will cancel if customer leaves before completing.
        </Text>
      </View>

      {OPTIONS.map((opt) => (
        <TouchableOpacity
          key={opt.id}
          style={styles.optionRow}
          onPress={() => { onSelect && onSelect(opt.id); onClose && onClose(); }}
          activeOpacity={0.7}
        >
          <View style={styles.optionIcon}>
            {opt.id === 'qr' ? (
              <View style={styles.qrPlaceholder}>
                <Ionicons name="qr-code" size={24} color={colors.textTertiary} />
              </View>
            ) : (
              <Ionicons name={opt.icon} size={22} color={colors.brand} />
            )}
          </View>
          <View style={styles.optionInfo}>
            <Text style={styles.optionLabel}>{opt.label}</Text>
            <Text style={styles.optionDesc} numberOfLines={2}>{opt.desc}</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={colors.textTertiary} />
        </TouchableOpacity>
      ))}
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
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.warningLight,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    padding: spacing.md,
    borderRadius: radii.md,
    gap: spacing.sm,
    borderLeftWidth: 3,
    borderLeftColor: colors.warning,
  },
  warningText: {
    flex: 1,
    ...typography.footnote,
    color: colors.warning,
    lineHeight: 18,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    minHeight: touchTargets.standard + 8,
    gap: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: radii.sm,
    backgroundColor: colors.brandLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: radii.sm,
    backgroundColor: colors.pillBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionInfo: {
    flex: 1,
  },
  optionLabel: {
    ...typography.subheadline,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  optionDesc: {
    ...typography.caption1,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
    lineHeight: 16,
  },
});
