import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { usersList } from '@/src/constants/data';

export default function UserManagementScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="User Management" subtitle="Control access and support requests." />
      </View>
      <View style={styles.list}>
        {usersList.map((user) => (
          <Card key={user.id} style={styles.card}>
            <View>
              <Text style={styles.name}>{user.name}</Text>
              <Text style={styles.meta}>
                Trips: {user.rides} • {user.status}
              </Text>
            </View>
            <ModernButton title="Block" variant="outline" fullWidth={false} />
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
