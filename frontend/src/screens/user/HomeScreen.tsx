import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { InputField } from '@/src/components/InputField';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { BookingCard } from '@/src/components/BookingCard';
import { MechanicCard } from '@/src/components/MechanicCard';
import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';
import { featuredMechanics, serviceCategories, upcomingBookings } from '@/src/constants/data';
import { Routes } from '@/src/navigation/routes';

export default function HomeScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header
          title="Hi, Shreya"
          subtitle="Your ride is safe with premium care."
          actionLabel="Nearby"
          onActionPress={() => router.push(Routes.app.userSearchMechanic)}
        />
      </View>
      <InputField placeholder="Search services" icon="search" />
      <Card style={styles.banner}>
        <Text style={styles.bannerTitle}>24/7 Rescue Dispatch</Text>
        <Text style={styles.bannerText}>Get a mechanic at your doorstep in under 25 minutes.</Text>
      </Card>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Service Categories</Text>
        <Text style={styles.link} onPress={() => router.push(Routes.app.userServiceCategories)}>
          View all
        </Text>
      </View>
      <FlatList
        data={serviceCategories}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryRow}
        renderItem={({ item }) => (
          <Card style={styles.categoryCard} glass>
            <Ionicons
              name={item.icon as keyof typeof Ionicons.glyphMap}
              size={20}
              color={Colors.accent}
            />
            <Text style={styles.categoryTitle}>{item.title}</Text>
            <Text style={styles.categorySubtitle}>{item.subtitle}</Text>
          </Card>
        )}
      />
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Upcoming Booking</Text>
        <Text style={styles.link} onPress={() => router.push(Routes.app.userBookings)}>
          See all
        </Text>
      </View>
      {upcomingBookings.slice(0, 1).map((booking) => (
        <BookingCard
          key={booking.id}
          service={booking.service}
          status={booking.status}
          date={booking.date}
          address={booking.address}
          price={booking.price}
          cta="Track"
          onPress={() => router.push(Routes.app.userTracking)}
        />
      ))}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Top Mechanics</Text>
        <Text style={styles.link} onPress={() => router.push(Routes.app.userSearchMechanic)}>
          View all
        </Text>
      </View>
      <View style={styles.stack}>
        {featuredMechanics.map((mechanic) => (
          <MechanicCard
            key={mechanic.id}
            name={mechanic.name}
            rating={mechanic.rating}
            distance={mechanic.distance}
            specialty={mechanic.specialty}
            cta="Book"
            onPress={() => router.push(Routes.app.userMechanicProfile)}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  banner: { marginTop: Spacing.lg, gap: Spacing.xs },
  bannerTitle: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  bannerText: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  sectionHeader: {
    marginTop: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: { fontFamily: Fonts.heading, fontSize: 18, color: Colors.text },
  link: { fontFamily: Fonts.bodyMedium, color: Colors.accent, fontSize: 13 },
  categoryRow: { paddingVertical: Spacing.md, gap: Spacing.md },
  categoryCard: {
    width: 180,
    gap: Spacing.xs,
    borderRadius: Radii.lg,
  },
  categoryTitle: { fontFamily: Fonts.heading, fontSize: 15, color: Colors.text },
  categorySubtitle: { fontFamily: Fonts.body, fontSize: 12, color: Colors.textMuted },
  stack: { gap: Spacing.md, marginTop: Spacing.md },
});
