import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { Colors, Fonts } from '@/src/constants/design';

export default function AdminTabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.accent,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarStyle: {
          height: 70,
          borderTopWidth: 0,
          backgroundColor: 'rgba(255,255,255,0.9)',
        },
        tabBarLabelStyle: { fontFamily: Fonts.bodyMedium, fontSize: 10, paddingBottom: 6 },
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }) => <Ionicons name="grid" size={18} color={color} />,
        }}
      />
      <Tabs.Screen
        name="users"
        options={{
          title: 'Users',
          tabBarIcon: ({ color }) => <Ionicons name="people" size={18} color={color} />,
        }}
      />
      <Tabs.Screen
        name="mechanics"
        options={{
          title: 'Mechanics',
          tabBarIcon: ({ color }) => <Ionicons name="construct" size={18} color={color} />,
        }}
      />
      <Tabs.Screen
        name="bookings"
        options={{
          title: 'Bookings',
          tabBarIcon: ({ color }) => <Ionicons name="clipboard" size={18} color={color} />,
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          title: 'Analytics',
          tabBarIcon: ({ color }) => <Ionicons name="analytics" size={18} color={color} />,
        }}
      />
    </Tabs>
  );
}
