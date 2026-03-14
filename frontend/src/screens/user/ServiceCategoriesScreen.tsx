import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { serviceCategories } from '@/src/constants/data';

export default function ServiceCategoriesScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Service Categories" subtitle="Choose the right fix for your vehicle." />
      </View>
      <FlatList
        data={serviceCategories}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.iconCircle}>
              <Ionicons
                name={item.icon as keyof typeof Ionicons.glyphMap}
                size={18}
                color={Colors.accent}
              />
            </View>
            <View style={styles.textBlock}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
            </View>
          </Card>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  list: { marginTop: Spacing.lg, gap: Spacing.md },
  card: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(34,197,94,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBlock: { flex: 1 },
  cardTitle: { fontFamily: Fonts.heading, color: Colors.text, fontSize: 16 },
  cardSubtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
});
