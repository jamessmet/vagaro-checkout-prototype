import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

const OPTIONS = [
  { id: 'text',  label: 'Text'  },
  { id: 'email', label: 'Email' },
  { id: 'print', label: 'Print' },
  { id: 'skip',  label: 'Skip'  },
];

export function ReceiptOptions({ onSelect }) {
  return (
    <View style={styles.row}>
      {OPTIONS.map((opt, i) => (
        <TouchableOpacity
          key={opt.id}
          style={[
            styles.btn,
            i < OPTIONS.length - 1 && styles.btnBorderRight,
          ]}
          onPress={() => onSelect && onSelect(opt.id)}
          activeOpacity={0.7}
        >
          <Text style={styles.label}>{opt.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    overflow: 'hidden',
  },
  btn: {
    flex: 1,
    height: touchTargets.standard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnBorderRight: {
    borderRightWidth: 1,
    borderRightColor: colors.border,
  },
  label: {
    ...typography.footnote,
    color: colors.brand,
    fontWeight: '500',
  },
});
