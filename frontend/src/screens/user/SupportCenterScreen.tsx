import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { StatusBadge } from '@/src/components/StatusBadge';
import { ListItem } from '@/src/components/ListItem';
import { EmptyStateView } from '@/src/components/EmptyStateView';
import { NetworkErrorView } from '@/src/components/NetworkErrorView';
import { useNetworkStatus } from '@/src/hooks/useNetworkStatus';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';
import { toHref } from '@/src/utils/navigation';

const faqs = [
  { title: 'How do I reschedule a booking?', subtitle: 'Manage it from the booking timeline.' },
  { title: 'What if my mechanic cancels?', subtitle: 'We auto-assign a new mechanic.' },
  { title: 'Payment failed but charged', subtitle: 'Raise a ticket for a refund review.' },
];

export default function SupportCenterScreen() {
  const { isOffline } = useNetworkStatus();

  if (isOffline) {
    return (
      <Screen>
        <NetworkErrorView
          title="Support offline"
          message="Connect to the internet to load support resources."
          onRetry={() => undefined}
        />
      </Screen>
    );
  }

  // Demo refund status and alert
  const refundStatus = 'Processing';
  const proactiveAlert = 'Your refund request is being reviewed.';

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Support center</Text>
        <Text style={styles.subtitle}>Quick answers and live help when you need it.</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick actions</Text>
        <ListItem
          title="Live support chat"
          subtitle="Connect with a support agent"
          leftIcon="chatbubble"
          onPress={() => router.push(toHref(Routes.app.userChat))}
        />
        <ListItem
          title="Raise a ticket"
          subtitle="Report payment or service issues"
          leftIcon="alert-circle"
          onPress={() => undefined}
        />
        <View style={{ marginTop: 12 }}>
          <StatusBadge label={`Refund status: ${refundStatus}`} tone="info" />
          <Text style={{ color: Colors.warning, marginTop: 4 }}>{proactiveAlert}</Text>
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>FAQs</Text>
        {faqs.length === 0 ? (
          <EmptyStateView
            title="No FAQs available"
            message="Check back later or reach out to support."
            icon="help-circle"
          />
        ) : (
          <View style={styles.list}>
            {faqs.map((faq) => (
              <ListItem key={faq.title} title={faq.title} subtitle={faq.subtitle} />
            ))}
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 24, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  section: { marginTop: Spacing.lg, gap: Spacing.sm },
  sectionTitle: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  list: { gap: Spacing.sm },
});
