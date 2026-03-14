import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';

export default function RoleSelectScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header
          title="Choose your workspace"
          subtitle="Switch between user, mechanic, and admin modes."
        />
      </View>
      <View style={styles.grid}>
        <Card glass>
          <Text style={styles.cardTitle}>User App</Text>
          <Text style={styles.cardDesc}>Book mechanics, track repairs, manage profile.</Text>
          <ModernButton
            title="Enter"
            onPress={() => router.push(Routes.app.userHome)}
            fullWidth={false}
          />
        </Card>
        <Card>
          <Text style={styles.cardTitle}>Mechanic App</Text>
          <Text style={styles.cardDesc}>Accept jobs, navigate, update status.</Text>
          <ModernButton
            title="Enter"
            onPress={() => router.push(Routes.app.mechanicHome)}
            fullWidth={false}
          />
        </Card>
        <Card glass>
          <Text style={styles.cardTitle}>Admin Panel</Text>
          <Text style={styles.cardDesc}>Monitor KPIs, manage bookings & teams.</Text>
          <ModernButton
            title="Enter"
            onPress={() => router.push(Routes.app.adminHome)}
            fullWidth={false}
          />
        </Card>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  grid: { marginTop: Spacing.xl, gap: Spacing.lg },
  cardTitle: { fontFamily: Fonts.heading, fontSize: 18, color: Colors.text },
  cardDesc: { fontFamily: Fonts.body, color: Colors.textMuted, marginVertical: Spacing.sm },
});
