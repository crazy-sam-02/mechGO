import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { mechanicsList } from '@/src/constants/data';

export default function MechanicManagementScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header
          title="Mechanic Management"
          subtitle="Approve new mechanics and review performance."
        />
      </View>
      <View style={styles.list}>
        {mechanicsList.map((mechanic) => (
          <Card key={mechanic.id} style={styles.card}>
            <View>
              <Text style={styles.name}>{mechanic.name}</Text>
              <Text style={styles.meta}>
                Rating {mechanic.rating} • {mechanic.status}
              </Text>
            </View>
            <ModernButton
              title={mechanic.status === 'Pending' ? 'Approve' : 'View'}
              fullWidth={false}
            />
          </Card>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  list: { marginTop: Spacing.lg, gap: Spacing.md },
  card: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  meta: { fontFamily: Fonts.body, fontSize: 12, color: Colors.textMuted },
});
