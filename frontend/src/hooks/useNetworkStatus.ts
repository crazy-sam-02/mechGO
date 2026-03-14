import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import * as Network from 'expo-network';
import type { NetworkState } from 'expo-network';

type NetworkStatus = {
  isConnected: boolean | null;
  isInternetReachable: boolean | null;
  isOffline: boolean;
};

const normalizeState = (connected: boolean | null, reachable: boolean | null): NetworkStatus => {
  const isOffline = connected === false || reachable === false;
  return {
    isConnected: connected,
    isInternetReachable: reachable,
    isOffline,
  };
};

export const useNetworkStatus = () => {
  const [status, setStatus] = useState<NetworkStatus>(normalizeState(null, null));

  useEffect(() => {
    let isActive = true;
    let cleanup: (() => void) | undefined;

    const update = (connected: boolean | null, reachable: boolean | null) => {
      if (!isActive) {
        return;
      }
      setStatus(normalizeState(connected, reachable));
    };

    const init = async () => {
      try {
        const state = await Network.getNetworkStateAsync();
        update(state.isConnected ?? null, state.isInternetReachable ?? state.isConnected ?? null);
      } catch {
        update(null, null);
      }
    };

    init();

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const handleOnline = () => {
        update(window.navigator.onLine, window.navigator.onLine);
      };
      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOnline);
      cleanup = () => {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOnline);
      };
    } else if ('addNetworkStateListener' in Network) {
      const subscription = Network.addNetworkStateListener((state: NetworkState) => {
        update(state.isConnected ?? null, state.isInternetReachable ?? state.isConnected ?? null);
      });
      cleanup = () => subscription.remove();
    }

    return () => {
      isActive = false;
      if (cleanup) {
        cleanup();
      }
    };
  }, []);

  return status;
};
