import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/src/components/Card';
import { Colors, Fonts, Spacing } from '@/src/constants/design';

type PriceItem = {
  label: string;
  value: string;
  highlight?: boolean;
};

type PriceBreakdownProps = {
  title?: string;
  items: PriceItem[];
  totalLabel?: string;
  totalValue: string;
};

export function PriceBreakdown({
  title = 'Price breakdown',
  items,
  totalLabel = 'Total',
  totalValue,
}: PriceBreakdownProps) {
  return (
    <Card style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.list}>
        {items.map((item) => (
          <View key={item.label} style={styles.row}>
            <Text style={[styles.label, item.highlight && styles.highlight]}>{item.label}</Text>
            <Text style={[styles.value, item.highlight && styles.highlight]}>{item.value}</Text>
          </View>
        ))}
      </View>
      <View style={styles.divider} />
      <View style={styles.row}>
        <Text style={styles.totalLabel}>{totalLabel}</Text>
        <Text style={styles.totalValue}>{totalValue}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: Spacing.sm },
  title: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  list: { gap: Spacing.xs },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { fontFamily: Fonts.body, fontSize: 12, color: Colors.textMuted },
  value: { fontFamily: Fonts.bodyMedium, fontSize: 12, color: Colors.text },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: Spacing.xs },
  totalLabel: { fontFamily: Fonts.heading, fontSize: 14, color: Colors.text },
  totalValue: { fontFamily: Fonts.heading, fontSize: 14, color: Colors.text },
  highlight: { color: Colors.warning },
});
