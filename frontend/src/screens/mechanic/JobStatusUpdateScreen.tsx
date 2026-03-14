import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';

export default function JobStatusUpdateScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Job Status" subtitle="Update progress in real time." />
      </View>
      <Card style={styles.card}>
        <Text style={styles.stepTitle}>Current Step</Text>
        <Text style={styles.stepText}>Diagnosing issue</Text>
      </Card>
      <View style={styles.buttonRow}>
        <ModernButton title="Start Repair" />
        <ModernButton
          title="Mark Completed"
          variant="outline"
          onPress={() => router.push(Routes.app.mechanicJobCompletion)}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  card: { marginTop: Spacing.lg, gap: Spacing.xs },
  stepTitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  stepText: { fontFamily: Fonts.heading, color: Colors.text, fontSize: 18 },
  buttonRow: { marginTop: Spacing.lg, gap: Spacing.md },
});
