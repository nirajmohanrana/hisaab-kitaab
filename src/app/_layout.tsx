import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import * as SplashScreen from "expo-splash-screen";
import * as SystemUI from "expo-system-ui";
import React, { useEffect, useState } from "react";
import { Text, View, useColorScheme } from "react-native";

import { AppLoadingScreen } from "@/components/animated-icon";
import AppTabs from "@/components/app-tabs";
import { Colors } from "@/constants/theme";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { db } from "../../db/index";
import migrations from "../../db/migrations/migrations";
import { seedCategoriesFromCsv } from "../../db/seed";

void SplashScreen.preventAutoHideAsync();


export default function TabLayout() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme === "unspecified" ? "light" : colorScheme];
  const { success, error } = useMigrations(db, migrations);
  const [seedReady, setSeedReady] = useState(false);
  const [seedError, setSeedError] = useState<Error | null>(null);

  useEffect(() => {
    if (!success) return;
    let cancelled = false;
    void (async () => {
      try {
        await seedCategoriesFromCsv();
      } catch (e) {
        if (!cancelled) {
          setSeedError(e instanceof Error ? e : new Error(String(e)));
        }
      } finally {
        if (!cancelled) setSeedReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [success]);

  const fatalError = error ?? seedError;
  const appReady = success && seedReady && !seedError;

  useEffect(() => {
    if (!success && !error) return;
    if (fatalError || appReady) void SplashScreen.hideAsync();
  }, [success, error, fatalError, appReady]);

  useEffect(() => {
    // Keep the native root view background aligned with the app theme
    // to prevent white flashes during route transitions.
    void SystemUI.setBackgroundColorAsync(colors.background);
  }, [colors.background]);

  return (
    <ThemeProvider
      value={
        colorScheme === "dark" ? DarkTheme : DefaultTheme
      }
    >
      {fatalError ? (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 24,
            backgroundColor: colors.background,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 8 }}>
            {error ? "Migration failed" : "Setup failed"}
          </Text>
          <Text style={{ textAlign: "center" }}>{fatalError.message}</Text>
        </View>
      ) : appReady ? (
        <AppTabs />
      ) : (
        <AppLoadingScreen message="Setting up your database..." />
      )}
    </ThemeProvider>
  );
}
