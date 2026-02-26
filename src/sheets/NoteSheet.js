import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { BaseSheet } from '../components/BaseSheet';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

const MAX_CHARS = 200;

export function NoteSheet({ visible, currentNote, onSave, onClose }) {
  const [text, setText] = useState(currentNote || '');

  const handleSave = () => {
    if (onSave) onSave(text.trim());
    if (onClose) onClose();
  };

  return (
    <BaseSheet visible={visible} onClose={onClose} snapHeight={380}>
      <View style={styles.header}>
        <Text style={styles.title}>Checkout Note</Text>
        {text.trim().length > 0 && (
          <TouchableOpacity
            onPress={() => { setText(''); onSave && onSave(''); onClose && onClose(); }}
            style={styles.clearBtn}
          >
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.inputWrap}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={(t) => t.length <= MAX_CHARS && setText(t)}
          placeholder="Add a note for this checkout…"
          placeholderTextColor={colors.textTertiary}
          multiline
          textAlignVertical="top"
          returnKeyType="default"
        />
        <Text style={styles.counter}>{text.length}/{MAX_CHARS}</Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>Save Note</Text>
        </TouchableOpacity>
      </View>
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
    marginBottom: spacing.md,
  },
  title: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  clearBtn: {
    minHeight: touchTargets.minimum,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  clearText: {
    ...typography.footnote,
    color: colors.danger,
    fontWeight: '600',
  },
  inputWrap: {
    marginHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
  },
  input: {
    minHeight: 120,
    padding: spacing.md,
    ...typography.body,
    color: colors.textPrimary,
  },
  counter: {
    ...typography.caption1,
    color: colors.textTertiary,
    textAlign: 'right',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xs,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  saveBtn: {
    height: touchTargets.primaryCTA,
    backgroundColor: colors.brand,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    ...typography.headline,
    color: colors.textInverse,
    fontWeight: '700',
  },
});
