import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { jobRequests } from '@/src/constants/data';
import { Routes } from '@/src/navigation/routes';
import { router } from 'expo-router';

export default function JobRequestsScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Job Requests" subtitle="Respond quickly to keep your rating high." />
      </View>
      <View style={styles.list}>
        {jobRequests.map((job) => (
          <Card key={job.id} style={styles.card}>
            <Text style={styles.cardTitle}>{job.issue}</Text>
            <Text style={styles.cardSubtitle}>
              {job.customer} • {job.distance}
            </Text>
            <View style={styles.row}>
              <Text style={styles.price}>{job.payout}</Text>
              <View style={styles.buttonRow}>
                <ModernButton title="Reject" variant="outline" fullWidth={false} />
                <ModernButton
                  title="Accept"
                  fullWidth={false}
                  onPress={() => router.push(Routes.app.mechanicAcceptReject)}
                />
              </View>
            </View>
          </Card>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  list: { marginTop: Spacing.lg, gap: Spacing.md },
  card: { gap: Spacing.xs },
  cardTitle: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  cardSubtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontFamily: Fonts.heading, color: Colors.primary, fontSize: 16 },
  buttonRow: { flexDirection: 'row', gap: Spacing.sm },
});
