import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { BaseSheet } from '../components/BaseSheet';
import { colors, spacing, typography, touchTargets, radii } from '../constants/theme';

const MAX_CHARS = 200;

export function NoteSheet({ visible, onClose, currentNote, onSave }) {
  const sheetRef = useRef(null);
  const [text, setText] = useState(currentNote || '');

  useEffect(() => {
    if (visible) setText(currentNote || '');
  }, [visible, currentNote]);

  const handleSave = () => {
    onSave(text.trim());
    sheetRef.current?.close();
  };

  const handleClear = () => {
    setText('');
    onSave('');
    sheetRef.current?.close();
  };

  return (
    <BaseSheet ref={sheetRef} visible={visible} onClose={onClose} title="Add Note" snapHeight={380}>
      <View style={styles.content}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={(t) => setText(t.slice(0, MAX_CHARS))}
          placeholder="Add a note about this appointment..."
          placeholderTextColor={colors.textTertiary}
          multiline
          numberOfLines={5}
          maxLength={MAX_CHARS}
          autoFocus
          textAlignVertical="top"
        />
        <Text style={styles.charCount}>
          {text.length}/{MAX_CHARS}
        </Text>

        <View style={styles.actions}>
          {currentNote ? (
            <TouchableOpacity onPress={handleClear} style={styles.clearBtn}>
              <Text style={styles.clearText}>Clear Note</Text>
            </TouchableOpacity>
          ) : null}
          <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
            <Text style={styles.saveText}>Save Note</Text>
          </TouchableOpacity>
        </View>
      </View>
    </BaseSheet>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
  },
  input: {
    ...typography.body,
    color: colors.textPrimary,
    backgroundColor: colors.background,
    borderRadius: radii.md,
    padding: spacing.md,
    minHeight: 120,
    borderWidth: 1,
    borderColor: colors.border,
  },
  charCount: {
    ...typography.caption1,
    color: colors.textTertiary,
    textAlign: 'right',
    marginTop: spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  clearBtn: {
    flex: 1,
    height: touchTargets.primaryCTA,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.destructive,
  },
  clearText: {
    ...typography.headline,
    color: colors.destructive,
  },
  saveBtn: {
    flex: 2,
    height: touchTargets.primaryCTA,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.lg,
    backgroundColor: colors.brand,
  },
  saveText: {
    ...typography.headline,
    color: colors.textInverse,
    fontWeight: '700',
  },
});
