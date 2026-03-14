import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';

type AddressSelectorProps = {
  label?: string;
  value?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  onPress?: () => void;
  isInvalid?: boolean;
};

export function AddressSelector({
  label = 'Address',
  value,
  placeholder = 'Select an address',
  helperText,
  errorMessage,
  onPress,
  isInvalid,
}: AddressSelectorProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        style={[styles.row, isInvalid && styles.rowInvalid]}
        onPress={onPress}
        accessibilityRole="button"
      >
        <Ionicons name="location" size={18} color={isInvalid ? Colors.danger : Colors.textMuted} />
        <Text style={[styles.value, !value && styles.placeholder]}>{value ?? placeholder}</Text>
        <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
      </Pressable>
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
  row: {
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
  rowInvalid: { borderColor: Colors.danger, backgroundColor: 'rgba(239,68,68,0.06)' },
  value: { flex: 1, fontFamily: Fonts.body, color: Colors.text, fontSize: 14 },
  placeholder: { color: Colors.textMuted },
  helper: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  error: { fontFamily: Fonts.body, color: Colors.danger, fontSize: 12 },
});
