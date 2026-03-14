import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/src/components/EmptyState';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';

type NetworkErrorViewProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
  onUseCache?: () => void;
  showCachedAction?: boolean;
};

export function NetworkErrorView({
  title = 'Connection issue',
  message = 'We could not load fresh data. Check your connection and try again.',
  onRetry,
  onUseCache,
  showCachedAction = false,
}: NetworkErrorViewProps) {
  return (
    <View style={styles.wrapper}>
      <EmptyState title={title} message={message} icon="wifi" />
      <View style={styles.actions}>
        {onRetry ? <ModernButton title="Retry" onPress={onRetry} /> : null}
        {showCachedAction && onUseCache ? (
          <View style={styles.cacheRow}>
            <Text style={styles.cacheText}>Show cached results</Text>
            <ModernButton title="Use cache" variant="outline" onPress={onUseCache} />
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: Spacing.md },
  actions: { gap: Spacing.md },
  cacheRow: { gap: Spacing.sm },
  cacheText: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
});
