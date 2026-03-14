import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useRouter, useSegments } from 'expo-router';

import { Routes } from '@/src/navigation/routes';
import {
  getApiErrorMessage,
  isUnauthorizedError,
  setUnauthorizedHandler,
} from '@/src/services/api';
import * as authService from '@/src/services/authService';
import {
  clearStoredUser,
  clearToken,
  getStoredUser,
  getToken,
  setStoredUser,
  setToken,
} from '@/src/services/tokenStorage';

type User = {
  id: string;
  name: string;
  email: string;
  role?: string;
  phone?: string;
};

type AuthContextValue = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  getAuthErrorMessage: (error: unknown) => string;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const getHomeRoute = (user: User | null) => {
  if (user?.role === 'mechanic') {
    return Routes.app.mechanicHome;
  }
  if (user?.role === 'admin') {
    return Routes.app.adminHome;
  }
  return Routes.app.userHome;
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setTokenState] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const segments = useSegments();

  const logout = useCallback(async () => {
    setUser(null);
    setTokenState(null);
    await clearToken();
    await clearStoredUser();
    router.replace(Routes.auth.login);
  }, [router]);

  const login = useCallback(
    async (email: string, password: string) => {
      const { token: nextToken, user: nextUser } = await authService.login(email, password);
      setTokenState(nextToken);
      setUser(nextUser);
      await setToken(nextToken);
      await setStoredUser(nextUser);
      router.replace(getHomeRoute(nextUser));
    },
    [router],
  );

  const register = useCallback(
    async (payload: { name: string; email: string; password: string; phone?: string }) => {
      const { token: nextToken, user: nextUser } = await authService.register(payload);
      setTokenState(nextToken);
      setUser(nextUser);
      await setToken(nextToken);
      await setStoredUser(nextUser);
      router.replace(getHomeRoute(nextUser));
    },
    [router],
  );

  const refreshProfile = useCallback(async () => {
    try {
      const profile = await authService.getProfile();
      setUser(profile);
      await setStoredUser(profile);
    } catch (error) {
      if (isUnauthorizedError(error)) {
        await logout();
      }
    }
  }, [logout]);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      logout();
    });
    return () => setUnauthorizedHandler(null);
  }, [logout]);

  useEffect(() => {
    const bootstrap = async () => {
      const storedToken = await getToken();
      const storedUser = await getStoredUser();
      if (storedToken) {
        setTokenState(storedToken);
      }
      if (storedUser) {
        setUser(storedUser);
      }
      if (storedToken) {
        await refreshProfile();
      }
      setIsLoading(false);
    };
    bootstrap();
  }, [refreshProfile]);

  useEffect(() => {
    if (isLoading) {
      return;
    }
    const inAuthGroup = segments[0] === '(auth)';
    if (!token && !inAuthGroup) {
      router.replace(Routes.auth.login);
    }
    if (token && inAuthGroup) {
      router.replace(getHomeRoute(user));
    }
  }, [isLoading, segments, router, token, user]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      isLoading,
      login,
      register,
      logout,
      refreshProfile,
      getAuthErrorMessage: getApiErrorMessage,
    }),
    [user, token, isLoading, login, register, logout, refreshProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
