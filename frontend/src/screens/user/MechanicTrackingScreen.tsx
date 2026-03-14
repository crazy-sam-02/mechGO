import React, { useState } from 'react';
import { Platform } from 'react-native';
let MapView: any, Marker: any, Polyline: any;
if (Platform.OS !== 'web') {
    // @ts-ignore
    MapView = require('react-native-maps').default;
    // @ts-ignore
    Marker = require('react-native-maps').Marker;
    // @ts-ignore
    Polyline = require('react-native-maps').Polyline;
}
import { ErrorBoundary } from '@/src/components/ErrorBoundary';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { ModernButton } from '@/src/components/ModernButton';
import { StatusBadge } from '@/src/components/StatusBadge';
import { LoadingIndicator } from '@/src/components/LoadingIndicator';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';
import { router } from 'expo-router';

export default function MechanicTrackingScreen() {
    const [isReassigning] = useState(false);
    const etaText = isReassigning ? 'ETA recalculating' : 'ETA 12 mins';

    // Demo mechanic and user locations, and ETA history
    const [mechanicLocation] = useState({ latitude: 28.6139, longitude: 77.209 });
    const [userLocation] = useState({ latitude: 28.620, longitude: 77.210 });
    const [etaHistory] = useState([
        { latitude: 28.6139, longitude: 77.209 },
        { latitude: 28.615, longitude: 77.2095 },
        { latitude: 28.617, longitude: 77.2097 },
        { latitude: 28.619, longitude: 77.2099 },
        { latitude: 28.620, longitude: 77.210 },
    ]);

    return (
        <ErrorBoundary>
            <Screen>
                <View style={styles.header}>
                    <Header title="Mechanic Tracking" subtitle="Live status with ETA updates." />
                </View>
                {isReassigning ? (
                    <Card style={styles.alertCard} glass>
                        <Text style={styles.alertTitle}>Mechanic cancelled — finding another mechanic</Text>
                        <Text style={styles.alertText}>We are reassigning the booking now.</Text>
                        <LoadingIndicator size="small" />
                    </Card>
                ) : null}
                <Card style={styles.mapCard} glass>
                    <View style={styles.mapHeader}>
                        <Text style={styles.mapTitle}>Live map</Text>
                        <View style={styles.badgeRow}>
                            <StatusBadge label="ETA updated" tone="info" />
                            <StatusBadge label="Location stale" tone="warning" />
                        </View>
                    </View>
                    <View style={styles.mapContainer}>
                        {Platform.OS !== 'web' && MapView ? (
                            <MapView
                                style={styles.map}
                                initialRegion={{
                                    latitude: 28.617,
                                    longitude: 77.2097,
                                    latitudeDelta: 0.01,
                                    longitudeDelta: 0.01,
                                }}
                            >
                                <Marker coordinate={userLocation} title="Your Location" pinColor="blue" />
                                <Marker coordinate={mechanicLocation} title="Mechanic" pinColor="green" />
                                <Polyline coordinates={etaHistory} strokeColor="#3B82F6" strokeWidth={3} />
                            </MapView>
                        ) : (
                            <Text style={styles.mapText}>Map is not supported on web.</Text>
                        )}
                    </View>
                    <Pressable style={styles.pinRow} onPress={() => undefined}>
                        <Ionicons name="pin" size={18} color={Colors.accent} />
                        <Text style={styles.pinText}>Drop a pin for pickup accuracy</Text>
                        <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
                    </Pressable>
                </Card>
                <Card style={styles.card} glass>
                    <Text style={styles.name}>Arjun Mehta</Text>
                    <Text style={styles.meta}>Bike mechanic • {etaText}</Text>
                    <ModernButton title="Call Mechanic" variant="outline" />
                    <ModernButton
                        title="View timeline"
                        onPress={() => router.push(Routes.app.userBookingTimeline)}
                        fullWidth={false}
                    />
                </Card>
            </Screen>
        </ErrorBoundary>
    );
}

const styles = StyleSheet.create({
    header: { marginTop: Spacing.xl },
    mapCard: { marginTop: Spacing.lg, gap: Spacing.sm },
    mapHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    mapTitle: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
    badgeRow: { flexDirection: 'row', gap: Spacing.xs },
    mapContainer: {
        height: 220,
        borderRadius: 24,
        overflow: 'hidden',
        marginBottom: 8,
    },
    map: {
        flex: 1,
        height: '100%',
        width: '100%',
    },
    mapText: { fontFamily: Fonts.bodyMedium, color: Colors.textMuted, fontSize: 12 },
    pinRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
        paddingVertical: Spacing.xs,
    },
    pinText: { flex: 1, fontFamily: Fonts.bodyMedium, fontSize: 12, color: Colors.text },
    alertCard: { marginTop: Spacing.lg, gap: Spacing.xs },
    alertTitle: { fontFamily: Fonts.heading, fontSize: 14, color: Colors.text },
    alertText: { fontFamily: Fonts.body, fontSize: 12, color: Colors.textMuted },
    card: { marginTop: Spacing.lg, gap: Spacing.sm },
    name: { fontFamily: Fonts.heading, fontSize: 18, color: Colors.text },
    meta: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
});
