import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/src/components/Screen';
import { PriceBreakdown } from '@/src/components/PriceBreakdown';
import { ModernButton } from '@/src/components/ModernButton';
import { StatusBadge } from '@/src/components/StatusBadge';
import { Colors, Fonts, Spacing } from '@/src/constants/design';

export default function InvoiceScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Invoice</Text>
        <Text style={styles.subtitle}>Payment confirmation and receipt.</Text>
      </View>
      <StatusBadge label="Paid" tone="success" />
      <PriceBreakdown
        title="Service summary"
        items={[
          { label: 'Service fee', value: 'INR 780' },
          { label: 'Parts', value: 'INR 250' },
          { label: 'Taxes', value: 'INR 80' },
        ]}
        totalValue="INR 1,110"
      />
      <View style={styles.meta}>
        <Text style={styles.label}>Invoice ID</Text>
        <Text style={styles.value}>INV-2403-0051</Text>
        <Text style={styles.label}>Payment method</Text>
        <Text style={styles.value}>Visa ending 4242</Text>
      </View>
      <ModernButton title="Download invoice" onPress={() => undefined} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 24, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  meta: { marginTop: Spacing.lg, gap: Spacing.xs },
  label: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  value: { fontFamily: Fonts.bodyMedium, color: Colors.text, fontSize: 13 },
});
