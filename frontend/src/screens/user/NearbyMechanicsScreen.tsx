
import React, { useState, useMemo } from "react";
import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import { Screen } from "@/src/components/Screen";
import { InputField } from "@/src/components/InputField";
import { Card } from "@/src/components/Card";
import { StatusBadge } from "@/src/components/StatusBadge";
import { ModernButton } from "@/src/components/ModernButton";
import { router } from "expo-router";
import { Routes } from "@/src/navigation/routes";
import { nearbyMechanics } from "@/src/constants/data";
import { Spacing, Fonts, Colors, Radii } from "@/src/constants/design";

export default function NearbyMechanicsScreen() {

  const [query, setQuery] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<"All" | "Low" | "Medium" | "High">("All");
  const [etaRange, setEtaRange] = useState<"All" | "<15" | "15-20" | ">20">("All");
  const [minRating, setMinRating] = useState<number>(0);

  const filters = ["All", "Engine", "Brakes", "Battery", "Electrical", "Bike", "Car"];

  const filteredMechanics = useMemo(() => {
    return nearbyMechanics.filter((m: typeof nearbyMechanics[number]) => {

      if (activeFilter !== "All" && !m.specialty.toLowerCase().includes(activeFilter.toLowerCase())) {
        return false;
      }

      const priceNum = Number(m.price.replace(/\D/g, ""));
      if (priceRange === "Low" && priceNum > 550) return false;
      if (priceRange === "Medium" && (priceNum <= 550 || priceNum > 600)) return false;
      if (priceRange === "High" && priceNum <= 600) return false;

      const etaNum = Number(m.eta.replace(/\D/g, ""));
      if (etaRange === "<15" && etaNum >= 15) return false;
      if (etaRange === "15-20" && (etaNum < 15 || etaNum > 20)) return false;
      if (etaRange === ">20" && etaNum <= 20) return false;

      if (minRating > 0 && m.rating < minRating) return false;

      if (
        query &&
        !m.name.toLowerCase().includes(query.toLowerCase()) &&
        !m.specialty.toLowerCase().includes(query.toLowerCase())
      ) {
        return false;
      }

      return true;
    });
  }, [activeFilter, priceRange, etaRange, minRating, query]);

  return (
    <Screen>

      <View style={styles.header}>
        <Text style={styles.title}>Nearby Mechanics</Text>
        <Text style={styles.subtitle}>Verified pros around your location.</Text>
      </View>

      <InputField
        placeholder="Search by service or name"
        icon="search"
        value={query}
        onChangeText={setQuery}
      />

      {/* SERVICE FILTER */}
      <View style={styles.filterRow}>
        {filters.map((f) => (
          <Pressable
            key={f}
            style={[
              styles.filterChip,
              activeFilter === f && styles.activeChip,
            ]}
            onPress={() => setActiveFilter(f)}
          >
            <Text style={activeFilter === f ? styles.activeText : styles.chipText}>
              {f}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* MECHANIC LIST */}
      <FlatList
        data={filteredMechanics}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Card style={styles.card} glass>

            <View style={styles.cardTop}>
              <View>
                <Text style={styles.name}>{item.name}</Text>

                <Text style={styles.meta}>
                  {item.specialty} • {item.distance}
                </Text>

                {item.availableNow && (
                  <StatusBadge label="Available now" tone="success" />
                )}
              </View>

              <View style={styles.ratingBadge}>
                <Text style={styles.ratingText}>
                  ⭐ {item.rating.toFixed(1)}
                </Text>
              </View>
            </View>

            <Text style={styles.meta}>
              ETA {item.eta} • Starting {item.price}
            </Text>

            <View style={styles.actions}>
              <ModernButton
                title="View"
                variant="outline"
                onPress={() => router.push(Routes.app.userMechanicDetails)}
              />

              <ModernButton
                title="Book"
                onPress={() => router.push(Routes.app.userBooking)}
              />
            </View>

          </Card>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({

  header: {
    marginTop: Spacing.xl,
    gap: Spacing.xs,
  },

  title: {
    fontFamily: Fonts.display,
    fontSize: 24,
    color: Colors.text,
  },

  subtitle: {
    fontFamily: Fonts.body,
    color: Colors.textMuted,
    fontSize: 13,
  },

  list: {
    marginTop: Spacing.lg,
    gap: Spacing.md,
  },

  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 10,
    gap: 8,
  },

  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: Colors.surfaceMuted,
  },

  activeChip: {
    backgroundColor: Colors.accent,
  },

  chipText: {
    color: Colors.text,
  },

  activeText: {
    color: "#fff",
  },

  card: {
    gap: Spacing.sm,
    borderRadius: Radii.xl,
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    fontFamily: Fonts.heading,
    fontSize: 16,
    color: Colors.text,
  },

  meta: {
    fontFamily: Fonts.body,
    color: Colors.textMuted,
    fontSize: 12,
  },

  ratingBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    backgroundColor: "rgba(34,197,94,0.12)",
  },

  ratingText: {
    color: Colors.accent,
    fontSize: 12,
  },

  actions: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },

});