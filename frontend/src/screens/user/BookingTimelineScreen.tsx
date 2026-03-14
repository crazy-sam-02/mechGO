import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/src/components/Screen';
import { TimelineStepper } from '@/src/components/TimelineStepper';
import { StatusBadge } from '@/src/components/StatusBadge';
import { Colors, Fonts, Spacing } from '@/src/constants/design';

const steps = [
  {
    title: 'Booking accepted',
    subtitle: 'Mechanic confirmed the request.',
    state: 'completed' as const,
  },
  { title: 'Mechanic en route', subtitle: 'ETA 12 minutes.', state: 'active' as const },
  {
    title: 'Mechanic arrived',
    subtitle: 'Arrival confirmation pending.',
    state: 'upcoming' as const,
  },
  { title: 'Service in progress', subtitle: 'Diagnostics underway.', state: 'upcoming' as const },
  { title: 'Completed', subtitle: 'Payment confirmed.', state: 'upcoming' as const },
];

export default function BookingTimelineScreen() {
  const [isReassigning] = React.useState(false);
  const timelineSteps = isReassigning
    ? [
        {
          title: 'Mechanic cancelled',
          subtitle: 'We are finding a new mechanic now.',
          state: 'active' as const,
        },
        {
          title: 'Reassigning',
          subtitle: 'ETA will update once assigned.',
          state: 'upcoming' as const,
        },
      ]
    : steps;

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Booking timeline</Text>
        <Text style={styles.subtitle}>Live status and progress updates.</Text>
      </View>
      <View style={styles.badges}>
        <StatusBadge label="ETA changes" tone="info" />
        <StatusBadge
          label={isReassigning ? 'Reassigning' : 'Mechanic online'}
          tone={isReassigning ? 'warning' : 'success'}
        />
      </View>
      <TimelineStepper steps={timelineSteps} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 24, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  badges: {
    marginTop: Spacing.md,
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
});
