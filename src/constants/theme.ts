import '@/global.css';
import { Platform } from 'react-native';

export const colors = {
  primary: '#1d1d1d',
  background: '#1d1d1d',
  surface: '#eaeaea',
  textPrimary: '#000000',
  textInverse: '#f8f8f8',
  textMuted: '#aeaeae',
  border: '#1d1d1d',
  error: '#ff3333',
};

export const Colors = {
  light: {
    text: '#000000',
    background: '#f8f8f8',
    backgroundElement: '#eaeaea',
    backgroundSelected: '#cbd3dc',
    textSecondary: '#aeaeae',
  },
  dark: {
    text: '#f8f8f8',
    background: '#1d1d1d',
    backgroundElement: '#1d1d1d',
    backgroundSelected: '#2a2a2a',
    textSecondary: '#777777',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const radius = {
  sm: 0, 
};

export const Fonts = Platform.select({
  ios: {
    sans: 'Arial',
    mono: 'monospace',
  },
  default: {
    sans: 'Arial',
    mono: 'monospace',
  },
  web: {
    sans: 'Arial, sans-serif',
    mono: 'monospace',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;