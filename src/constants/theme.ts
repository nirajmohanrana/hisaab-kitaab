import { Color } from "expo-router";
import { Platform } from "react-native";

export const Colors = {
  light: {
    text: Platform.select({
      ios: Color.ios.label,
      android: Color.android.dynamic.onSurface,
      default: Color.ios.label,
    }),
    textSecondary: Platform.select({
      ios: Color.ios.secondaryLabel,
      android: Color.android.dynamic.onSurfaceVariant,
      default: Color.ios.secondaryLabel,
    }),
    textTertiary: Platform.select({
      ios: Color.ios.tertiaryLabel,
      android: Color.android.dynamic.onSurfaceVariant,
      default: Color.ios.tertiaryLabel,
    }),
    placeholder: Platform.select({
      ios: Color.ios.placeholderText,
      android: Color.android.dynamic.onSurfaceVariant,
      default: Color.ios.placeholderText,
    }),
    background: Platform.select({
      ios: Color.ios.systemBackground,
      android: Color.android.dynamic.surface,
      default: Color.ios.systemBackground,
    }),
    backgroundElement: Platform.select({
      ios: Color.ios.secondarySystemBackground,
      android: Color.android.dynamic.surfaceContainerLow,
      default: Color.ios.secondarySystemBackground,
    }),
    backgroundSelected: Platform.select({
      ios: Color.ios.tertiarySystemBackground,
      android: Color.android.dynamic.surfaceContainerHigh,
      default: Color.ios.tertiarySystemBackground,
    }),
    backgroundGrouped: Platform.select({
      ios: Color.ios.systemGroupedBackground,
      android: Color.android.dynamic.surfaceContainerLowest,
      default: Color.ios.systemGroupedBackground,
    }),
    backgroundGroupedElement: Platform.select({
      ios: Color.ios.secondarySystemGroupedBackground,
      android: Color.android.dynamic.surfaceContainer,
      default: Color.ios.secondarySystemGroupedBackground,
    }),
    tint: Platform.select({
      ios: Color.ios.link,
      android: Color.android.dynamic.primary,
      default: Color.ios.link,
    }),
    success: Platform.select({
      ios: Color.ios.systemGreen,
      android: Color.android.dynamic.secondary,
      default: Color.ios.systemGreen,
    }),
    accent: Platform.select({
      ios: Color.ios.systemBlue,
      android: Color.android.dynamic.primary,
      default: Color.ios.systemBlue,
    }),
    onAccent: Platform.select({
      ios: Color.ios.systemBackground,
      android: Color.android.dynamic.onPrimary,
      default: Color.ios.systemBackground,
    }),
    tabBarBackground: Platform.select({
      ios: Color.ios.secondarySystemBackground,
      android: Color.android.dynamic.surfaceContainerLow,
      default: Color.ios.secondarySystemBackground,
    }),
    tabBarActiveBackground: Platform.select({
      ios: Color.ios.tertiarySystemBackground,
      android: Color.android.dynamic.secondaryContainer,
      default: Color.ios.tertiarySystemBackground,
    }),
    tabBarActiveTint: Platform.select({
      ios: Color.ios.link,
      android: Color.android.dynamic.onSecondaryContainer,
      default: Color.ios.link,
    }),
    tabBarInactiveTint: Platform.select({
      ios: Color.ios.tertiaryLabel,
      android: Color.android.dynamic.onSurfaceVariant,
      default: Color.ios.tertiaryLabel,
    }),
    separator: Platform.select({
      ios: Color.ios.separator,
      android: Color.android.dynamic.outlineVariant,
      default: Color.ios.separator,
    }),
    separatorOpaque: Platform.select({
      ios: Color.ios.opaqueSeparator,
      android: Color.android.dynamic.outline,
      default: Color.ios.opaqueSeparator,
    }),
    error: Platform.select({
      ios: Color.ios.systemRed,
      android: Color.android.dynamic.error,
      default: Color.ios.systemRed,
    }),
  },
  dark: {
    text: Platform.select({
      ios: Color.ios.label,
      android: Color.android.dynamic.onSurface,
      default: Color.ios.label,
    }),
    textSecondary: Platform.select({
      ios: Color.ios.secondaryLabel,
      android: Color.android.dynamic.onSurfaceVariant,
      default: Color.ios.secondaryLabel,
    }),
    textTertiary: Platform.select({
      ios: Color.ios.tertiaryLabel,
      android: Color.android.dynamic.onSurfaceVariant,
      default: Color.ios.tertiaryLabel,
    }),
    placeholder: Platform.select({
      ios: Color.ios.placeholderText,
      android: Color.android.dynamic.onSurfaceVariant,
      default: Color.ios.placeholderText,
    }),
    background: Platform.select({
      ios: Color.ios.systemBackground,
      android: Color.android.dynamic.surface,
      default: Color.ios.systemBackground,
    }),
    backgroundElement: Platform.select({
      ios: Color.ios.secondarySystemBackground,
      android: Color.android.dynamic.surfaceContainerLow,
      default: Color.ios.secondarySystemBackground,
    }),
    backgroundSelected: Platform.select({
      ios: Color.ios.tertiarySystemBackground,
      android: Color.android.dynamic.surfaceContainerHigh,
      default: Color.ios.tertiarySystemBackground,
    }),
    backgroundGrouped: Platform.select({
      ios: Color.ios.systemGroupedBackground,
      android: Color.android.dynamic.surfaceContainerLowest,
      default: Color.ios.systemGroupedBackground,
    }),
    backgroundGroupedElement: Platform.select({
      ios: Color.ios.secondarySystemGroupedBackground,
      android: Color.android.dynamic.surfaceContainer,
      default: Color.ios.secondarySystemGroupedBackground,
    }),
    tint: Platform.select({
      ios: Color.ios.link,
      android: Color.android.dynamic.primary,
      default: Color.ios.link,
    }),
    success: Platform.select({
      ios: Color.ios.systemGreen,
      android: Color.android.dynamic.secondary,
      default: Color.ios.systemGreen,
    }),
    accent: Platform.select({
      ios: Color.ios.systemBlue,
      android: Color.android.dynamic.primary,
      default: Color.ios.systemBlue,
    }),
    onAccent: Platform.select({
      ios: Color.ios.systemBackground,
      android: Color.android.dynamic.onPrimary,
      default: Color.ios.systemBackground,
    }),
    tabBarBackground: Platform.select({
      ios: Color.ios.secondarySystemBackground,
      android: Color.android.dynamic.surfaceContainerLow,
      default: Color.ios.secondarySystemBackground,
    }),
    tabBarActiveBackground: Platform.select({
      ios: Color.ios.tertiarySystemBackground,
      android: Color.android.dynamic.secondaryContainer,
      default: Color.ios.tertiarySystemBackground,
    }),
    tabBarActiveTint: Platform.select({
      ios: Color.ios.link,
      android: Color.android.dynamic.onSecondaryContainer,
      default: Color.ios.link,
    }),
    tabBarInactiveTint: Platform.select({
      ios: Color.ios.tertiaryLabel,
      android: Color.android.dynamic.onSurfaceVariant,
      default: Color.ios.tertiaryLabel,
    }),
    separator: Platform.select({
      ios: Color.ios.separator,
      android: Color.android.dynamic.outlineVariant,
      default: Color.ios.separator,
    }),
    separatorOpaque: Platform.select({
      ios: Color.ios.opaqueSeparator,
      android: Color.android.dynamic.outline,
      default: Color.ios.opaqueSeparator,
    }),
    error: Platform.select({
      ios: Color.ios.systemRed,
      android: Color.android.dynamic.error,
      default: Color.ios.systemRed,
    }),
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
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

export const Radii = {
  small: 8,
  medium: 12,
  large: 16,
  xlarge: 20,
  pill: 999,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
