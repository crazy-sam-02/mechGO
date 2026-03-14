import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';

type InputFieldProps = TextInputProps & {
  label?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  helperText?: string;
  errorMessage?: string;
  isInvalid?: boolean;
};

export function InputField({
  label,
  icon,
  rightIcon,
  onRightIconPress,
  helperText,
  errorMessage,
  isInvalid,
  ...props
}: InputFieldProps) {
  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.inputRow, isInvalid && styles.inputRowInvalid]}>
        {icon ? (
          <Ionicons name={icon} size={18} color={isInvalid ? Colors.danger : Colors.textMuted} />
        ) : null}
        <TextInput placeholderTextColor={Colors.textMuted} style={styles.input} {...props} />
        {rightIcon ? (
          <Pressable onPress={onRightIconPress} accessibilityRole="button" hitSlop={8}>
            <Ionicons name={rightIcon} size={18} color={Colors.textMuted} />
          </Pressable>
        ) : null}
      </View>
      {errorMessage ? (
        <Text style={styles.error}>{errorMessage}</Text>
      ) : helperText ? (
        <Text style={styles.helper}>{helperText}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: Spacing.xs },
  label: { fontFamily: Fonts.bodyMedium, color: Colors.text, fontSize: 13 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.lg,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  inputRowInvalid: {
    borderColor: Colors.danger,
    backgroundColor: 'rgba(239,68,68,0.06)',
  },
  input: { flex: 1, fontFamily: Fonts.body, color: Colors.text, fontSize: 15 },
  helper: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  error: { fontFamily: Fonts.body, color: Colors.danger, fontSize: 12 },
});
