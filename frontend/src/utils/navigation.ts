import type { Href } from 'expo-router';

type Pathname = string;

type HrefObject = { pathname: Pathname };

export const toHref = (pathname: Pathname) => ({ pathname }) as HrefObject as Href;
