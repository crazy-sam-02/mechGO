import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';

type ListItemProps = {
  title: string;
  subtitle?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightText?: string;
  onPress?: () => void;
};

export function ListItem({ title, subtitle, leftIcon, rightText, onPress }: ListItemProps) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      {leftIcon ? (
        <View style={styles.iconWrap}>
          <Ionicons name={leftIcon} size={16} color={Colors.accent} />
        </View>
      ) : null}
      <View style={styles.textBlock}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {rightText ? <Text style={styles.rightText}>{rightText}</Text> : null}
      <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderRadius: Radii.lg,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(34,197,94,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBlock: { flex: 1 },
  title: { fontFamily: Fonts.heading, color: Colors.text, fontSize: 14 },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  rightText: { fontFamily: Fonts.bodyMedium, color: Colors.text, fontSize: 12 },
});
