import AsyncStorage from '@react-native-async-storage/async-storage';

type StoredUser = {
  id: string;
  name: string;
  email: string;
  role?: string;
  phone?: string;
};

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

export const setToken = async (token: string) => {
  await AsyncStorage.setItem(TOKEN_KEY, token);
};

export const getToken = async () => {
  return AsyncStorage.getItem(TOKEN_KEY);
};

export const clearToken = async () => {
  await AsyncStorage.removeItem(TOKEN_KEY);
};

export const setStoredUser = async (user: StoredUser | null) => {
  if (!user) {
    await AsyncStorage.removeItem(USER_KEY);
    return;
  }
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const getStoredUser = async (): Promise<StoredUser | null> => {
  const raw = await AsyncStorage.getItem(USER_KEY);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as StoredUser;
  } catch {
    return null;
  }
};

export const clearStoredUser = async () => {
  await AsyncStorage.removeItem(USER_KEY);
};
