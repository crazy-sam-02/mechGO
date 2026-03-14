import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { currentJobs } from '@/src/constants/data';
import { Routes } from '@/src/navigation/routes';

export default function CurrentJobsScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Current Jobs" subtitle="Stay on top of active requests." />
      </View>
      <View style={styles.list}>
        {currentJobs.map((job) => (
          <Card key={job.id} style={styles.card}>
            <Text style={styles.cardTitle}>{job.issue}</Text>
            <Text style={styles.cardSubtitle}>
              {job.customer} • {job.distance}
            </Text>
            <Text style={styles.meta}>
              ETA {job.eta} • {job.status}
            </Text>
            <View style={styles.actions}>
              <ModernButton
                title="Navigate"
                variant="outline"
                fullWidth={false}
                onPress={() => router.push(Routes.app.mechanicNavigation)}
              />
              <ModernButton
                title="Update"
                fullWidth={false}
                onPress={() => router.push(Routes.app.mechanicJobStatus)}
              />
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
  meta: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  actions: { flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.sm },
});
