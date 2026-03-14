import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';
import { toHref } from '@/src/utils/navigation';

export default function ReviewScreen() {
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [tip, setTip] = useState('100');

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Rate your mechanic</Text>
        <Text style={styles.subtitle}>Share your experience and tip if you want.</Text>
      </View>
      <View style={styles.starRow}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Pressable key={index} onPress={() => setRating(index + 1)}>
            <Ionicons
              name={index < rating ? 'star' : 'star-outline'}
              size={28}
              color={Colors.accent}
            />
          </Pressable>
        ))}
      </View>
      <View style={styles.textarea}>
        <TextInput
          placeholder="Leave a short review"
          placeholderTextColor={Colors.textMuted}
          value={review}
          onChangeText={setReview}
          multiline
          style={styles.textInput}
        />
      </View>
      <View style={styles.tipRow}>
        {['50', '100', '200'].map((value) => (
          <Pressable
            key={value}
            onPress={() => setTip(value)}
            style={[styles.tipChip, tip === value && styles.tipChipActive]}
          >
            <Text style={[styles.tipText, tip === value && styles.tipTextActive]}>INR {value}</Text>
          </Pressable>
        ))}
      </View>
      <ModernButton
        title="Submit review"
        onPress={() => router.push(toHref(Routes.app.userInvoice))}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 24, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  starRow: { marginTop: Spacing.lg, flexDirection: 'row', gap: Spacing.sm },
  textarea: {
    marginTop: Spacing.lg,
    minHeight: 120,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    padding: Spacing.md,
  },
  textInput: { fontFamily: Fonts.body, color: Colors.text, fontSize: 14, minHeight: 90 },
  tipRow: { marginTop: Spacing.lg, flexDirection: 'row', gap: Spacing.sm },
  tipChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  tipChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  tipText: { fontFamily: Fonts.body, fontSize: 12, color: Colors.textMuted },
  tipTextActive: { color: 'white', fontFamily: Fonts.bodyMedium },
});
