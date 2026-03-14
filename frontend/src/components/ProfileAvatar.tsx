import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { Colors, Fonts, Radii } from '@/src/constants/design';

type ProfileAvatarProps = {
  name: string;
  size?: number;
  uri?: string;
};

export function ProfileAvatar({ name, size = 64, uri }: ProfileAvatarProps) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      {uri ? (
        <Image source={{ uri }} style={styles.image} />
      ) : (
        <Text style={styles.initials}>{initials}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: { width: '100%', height: '100%', borderRadius: Radii.pill },
  initials: { fontFamily: Fonts.heading, color: 'white', fontSize: 20 },
});
