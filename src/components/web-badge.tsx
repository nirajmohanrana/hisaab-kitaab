import { SymbolView } from "expo-symbols";
import { version } from "expo/package.json";
import React from "react";
import { StyleSheet, useColorScheme } from "react-native";

import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

import { Spacing } from "@/constants/theme";

export function WebBadge() {
  const scheme = useColorScheme();

  return (
    <ThemedView style={styles.container}>
      <ThemedText
        type="code"
        themeColor="textSecondary"
        style={styles.versionText}
      >
        v{version}
      </ThemedText>
      <ThemedView style={styles.badgeRow}>
        <SymbolView
          tintColor={scheme === "dark" ? "#ffffff" : "#0f172a"}
          name={{
            ios: "arrow.up.right.square",
            android: "link",
            web: "link",
          }}
          size={14}
        />
        <ThemedText type="smallBold">Expo</ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.five,
    alignItems: "center",
    gap: Spacing.two,
  },
  versionText: {
    textAlign: "center",
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.one,
  },
});
