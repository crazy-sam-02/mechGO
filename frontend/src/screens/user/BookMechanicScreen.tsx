import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { InputField } from '@/src/components/InputField';
import { MechanicCard } from '@/src/components/MechanicCard';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { featuredMechanics } from '@/src/constants/data';
import { Routes } from '@/src/navigation/routes';

export default function BookMechanicScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Book a Mechanic</Text>
        <Text style={styles.subtitle}>Select an expert near you.</Text>
      </View>
      <View style={styles.form}>
        <InputField label="Pickup Location" placeholder="Add your location" icon="location" />
        <InputField label="Vehicle" placeholder="Honda Activa 5G" icon="car" />
        <InputField label="Issue" placeholder="Describe the issue" icon="construct" />
        <ModernButton
          title="Continue to Booking"
          onPress={() => router.push(Routes.app.userBooking)}
        />
      </View>
      <Text style={styles.section}>Recommended Mechanics</Text>
      <FlatList
        data={featuredMechanics}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <MechanicCard
            name={item.name}
            rating={item.rating}
            distance={item.distance}
            specialty={item.specialty}
            cta="Select"
            onPress={() => router.push(Routes.app.userMechanicDetails)}
          />
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 24, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  form: { marginTop: Spacing.lg, gap: Spacing.md },
  section: { marginTop: Spacing.xl, fontFamily: Fonts.heading, fontSize: 18, color: Colors.text },
  list: { marginTop: Spacing.md, gap: Spacing.md },
});
