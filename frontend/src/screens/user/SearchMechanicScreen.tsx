import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { InputField } from '@/src/components/InputField';
import { MechanicCard } from '@/src/components/MechanicCard';
import { StatusBadge } from '@/src/components/StatusBadge';
import { NetworkErrorView } from '@/src/components/NetworkErrorView';
import { EmptyStateView } from '@/src/components/EmptyStateView';
import { useNetworkStatus } from '@/src/hooks/useNetworkStatus';
import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';
import { nearbyMechanics } from '@/src/constants/data';
import { Routes } from '@/src/navigation/routes';
import { toHref } from '@/src/utils/navigation';

const filters = ['Rating 4.5+', 'Price low', 'Closest', 'Bike', 'Car'];

export default function SearchMechanicScreen() {
  const [activeFilter, setActiveFilter] = useState(filters[0]);
  const [query, setQuery] = useState('');
  const [hasCachedResults] = useState(true);
  const { isOffline } = useNetworkStatus();

  const results = useMemo(() => {
    if (!query.trim()) {
      return nearbyMechanics;
    }
    return nearbyMechanics.filter((mechanic) =>
      mechanic.name.toLowerCase().includes(query.trim().toLowerCase()),
    );
  }, [query]);

  if (isOffline && !hasCachedResults) {
    return (
      <Screen>
        <NetworkErrorView
          title="You're offline"
          message="We cannot load nearby mechanics while offline."
          onRetry={() => undefined}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Find a mechanic</Text>
        <Text style={styles.subtitle}>Filter by rating, pricing, and specialization.</Text>
      </View>
      <InputField
        placeholder="Search by service or name"
        icon="search"
        value={query}
        onChangeText={setQuery}
      />
      {isOffline && hasCachedResults ? (
        <View style={styles.cacheRow}>
          <StatusBadge label="Showing cached results" tone="warning" />
        </View>
      ) : null}
      <View style={styles.filterRow}>
        {filters.map((filter) => (
          <Pressable
            key={filter}
            onPress={() => setActiveFilter(filter)}
            style={[styles.filterChip, activeFilter === filter && styles.filterChipActive]}
          >
            <Text style={[styles.filterText, activeFilter === filter && styles.filterTextActive]}>
              {filter}
            </Text>
          </Pressable>
        ))}
      </View>
      {results.length === 0 ? (
        <EmptyStateView
          title="No mechanics found"
          message="Try a different search term or remove filters."
          icon="search"
        />
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item, index }) => (
            <View style={styles.cardWrap}>
              {index === 0 ? <StatusBadge label="Surge pricing" tone="warning" /> : null}
              <MechanicCard
                name={item.name}
                rating={item.rating}
                distance={item.distance}
                specialty={item.specialty}
                cta="View"
                onPress={() => router.push(toHref(Routes.app.userMechanicProfile))}
              />
            </View>
          )}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 24, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  filterRow: { marginTop: Spacing.md, flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radii.pill,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  filterText: { fontFamily: Fonts.body, fontSize: 12, color: Colors.textMuted },
  filterTextActive: { color: 'white', fontFamily: Fonts.bodyMedium },
  list: { marginTop: Spacing.lg, gap: Spacing.md },
  cardWrap: { gap: Spacing.sm },
  cacheRow: { marginTop: Spacing.sm },
});
