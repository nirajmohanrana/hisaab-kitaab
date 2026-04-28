import "@/global.css";

import { Color } from "expo-router";
import { Platform } from "react-native";

export const Colors = {
  light: {
    // Text
    text: Platform.select({
      ios: Color.ios.label,
      android: Color.android.dynamic.onSurface,
      default: "#000000",
    }),
    textSecondary: Platform.select({
      ios: Color.ios.secondaryLabel,
      android: Color.android.dynamic.onSurfaceVariant,
      default: "#60646C",
    }),
    textTertiary: Platform.select({
      ios: Color.ios.tertiaryLabel,
      android: Color.android.dynamic.onSurfaceVariant,
      default: "#9A9DA5",
    }),
    placeholder: Platform.select({
      ios: Color.ios.placeholderText,
      android: Color.android.dynamic.onSurfaceVariant,
      default: "#A0A3AB",
    }),

    // Backgrounds
    background: Platform.select({
      ios: Color.ios.systemBackground,
      android: Color.android.dynamic.surface,
      default: "#ffffff",
    }),
    backgroundElement: Platform.select({
      ios: Color.ios.secondarySystemBackground,
      android: Color.android.dynamic.surfaceContainerLow,
      default: "#F0F0F3",
    }),
    backgroundSelected: Platform.select({
      ios: Color.ios.tertiarySystemBackground,
      android: Color.android.dynamic.surfaceContainerHigh,
      default: "#E0E1E6",
    }),
    backgroundGrouped: Platform.select({
      ios: Color.ios.systemGroupedBackground,
      android: Color.android.dynamic.surfaceContainerLowest,
      default: "#F2F2F7",
    }),
    backgroundGroupedElement: Platform.select({
      ios: Color.ios.secondarySystemGroupedBackground,
      android: Color.android.dynamic.surfaceContainer,
      default: "#FFFFFF",
    }),

    // Interactive / Accent
    tint: Platform.select({
      ios: Color.ios.link,
      android: Color.android.dynamic.primary,
      default: "#007AFF",
    }),

    // Dividers
    separator: Platform.select({
      ios: Color.ios.separator,
      android: Color.android.dynamic.outlineVariant,
      default: "#C6C6C8",
    }),
    separatorOpaque: Platform.select({
      ios: Color.ios.opaqueSeparator,
      android: Color.android.dynamic.outline,
      default: "#C6C6C8",
    }),

    // Semantic
    error: Platform.select({
      ios: Color.ios.systemRed,
      android: Color.android.dynamic.error,
      default: "#FF3B30",
    }),
  },

  dark: {
    // Text
    text: Platform.select({
      ios: Color.ios.label,
      android: Color.android.dynamic.onSurface,
      default: "#ffffff",
    }),
    textSecondary: Platform.select({
      ios: Color.ios.secondaryLabel,
      android: Color.android.dynamic.onSurfaceVariant,
      default: "#B0B4BA",
    }),
    textTertiary: Platform.select({
      ios: Color.ios.tertiaryLabel,
      android: Color.android.dynamic.onSurfaceVariant,
      default: "#6E7178",
    }),
    placeholder: Platform.select({
      ios: Color.ios.placeholderText,
      android: Color.android.dynamic.onSurfaceVariant,
      default: "#6E7178",
    }),

    // Backgrounds
    background: Platform.select({
      ios: Color.ios.systemBackground,
      android: Color.android.dynamic.surface,
      default: "#000000",
    }),
    backgroundElement: Platform.select({
      ios: Color.ios.secondarySystemBackground,
      android: Color.android.dynamic.surfaceContainerLow,
      default: "#212225",
    }),
    backgroundSelected: Platform.select({
      ios: Color.ios.tertiarySystemBackground,
      android: Color.android.dynamic.surfaceContainerHigh,
      default: "#2E3135",
    }),
    backgroundGrouped: Platform.select({
      ios: Color.ios.systemGroupedBackground,
      android: Color.android.dynamic.surfaceContainerLowest,
      default: "#1C1C1E",
    }),
    backgroundGroupedElement: Platform.select({
      ios: Color.ios.secondarySystemGroupedBackground,
      android: Color.android.dynamic.surfaceContainer,
      default: "#2C2C2E",
    }),

    // Interactive / Accent
    tint: Platform.select({
      ios: Color.ios.link,
      android: Color.android.dynamic.primary,
      default: "#0A84FF",
    }),

    // Dividers
    separator: Platform.select({
      ios: Color.ios.separator,
      android: Color.android.dynamic.outlineVariant,
      default: "#38393A",
    }),
    separatorOpaque: Platform.select({
      ios: Color.ios.opaqueSeparator,
      android: Color.android.dynamic.outline,
      default: "#48484A",
    }),

    // Semantic
    error: Platform.select({
      ios: Color.ios.systemRed,
      android: Color.android.dynamic.error,
      default: "#FF453A",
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
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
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
