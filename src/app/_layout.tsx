import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { Text, View, useColorScheme } from "react-native";

import { AppLoadingScreen } from "@/components/animated-icon";
import AppTabs from "@/components/app-tabs";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { db } from "../../db/index";
import migrations from "../../db/migrations/migrations";

void SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { success, error } = useMigrations(db, migrations);

  useEffect(() => {
    if (!success && !error) return;
    void SplashScreen.hideAsync();
  }, [success, error]);

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      {error ? (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 24,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 8 }}>
            Migration failed
          </Text>
          <Text style={{ textAlign: "center" }}>{error.message}</Text>
        </View>
      ) : success ? (
        <AppTabs />
      ) : (
        <AppLoadingScreen message="Setting up your database..." />
      )}
    </ThemeProvider>
  );
}
