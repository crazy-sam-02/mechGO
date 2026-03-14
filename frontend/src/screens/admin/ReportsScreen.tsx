import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { reportHighlights, reportRows } from '@/src/constants/data';

export default function ReportsScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Reports" subtitle="Monthly performance and audit summaries." />
      </View>
      <View style={styles.grid}>
        {reportHighlights.map((item) => (
          <Card key={item.id} style={styles.statCard}>
            <Text style={styles.statLabel}>{item.label}</Text>
            <Text style={styles.statValue}>{item.value}</Text>
            <Text style={styles.statMeta}>{item.meta}</Text>
          </Card>
        ))}
      </View>
      <Card style={styles.table} glass>
        <Text style={styles.tableTitle}>Latest report runs</Text>
        {reportRows.map((row) => (
          <View key={row.id} style={styles.row}>
            <View>
              <Text style={styles.rowTitle}>{row.title}</Text>
              <Text style={styles.rowMeta}>{row.meta}</Text>
            </View>
            <Text style={styles.rowStatus}>{row.status}</Text>
          </View>
        ))}
      </Card>
      <ModernButton title="Export Reports" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  grid: { marginTop: Spacing.lg, gap: Spacing.md },
  statCard: { gap: Spacing.xs },
  statLabel: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  statValue: { fontFamily: Fonts.heading, fontSize: 18, color: Colors.text },
  statMeta: { fontFamily: Fonts.body, fontSize: 12, color: Colors.accent },
  table: { marginTop: Spacing.lg, gap: Spacing.md },
  tableTitle: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowTitle: { fontFamily: Fonts.bodyMedium, color: Colors.text },
  rowMeta: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  rowStatus: { fontFamily: Fonts.bodyMedium, color: Colors.primary },
});
