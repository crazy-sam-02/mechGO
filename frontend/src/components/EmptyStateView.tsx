import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { EmptyState } from '@/src/components/EmptyState';
import { ModernButton } from '@/src/components/ModernButton';
import { Spacing } from '@/src/constants/design';

type EmptyStateViewProps = {
  title: string;
  message: string;
  icon?: keyof typeof Ionicons.glyphMap;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyStateView({
  title,
  message,
  icon,
  actionLabel,
  onAction,
}: EmptyStateViewProps) {
  return (
    <View style={styles.wrapper}>
      <EmptyState title={title} message={message} icon={icon} />
      {actionLabel && onAction ? <ModernButton title={actionLabel} onPress={onAction} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: Spacing.md },
});
