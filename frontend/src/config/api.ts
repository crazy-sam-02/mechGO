import { Platform } from 'react-native';

export const API_BASE_URL =
  Platform.OS === 'android'
    ? 'http://192.168.1.3:5000'
    : 'http://localhost:5000';
