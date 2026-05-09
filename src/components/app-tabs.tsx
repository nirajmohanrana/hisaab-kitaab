import { Ionicons } from "@expo/vector-icons";
import { Tabs, useRouter } from "expo-router";
import React from "react";

import { Radii, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Pressable } from "react-native";

export default function AppTabs() {
  const theme = useTheme();
  const router = useRouter();
  const toNavColor = (color: unknown) => color as string;

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: toNavColor(theme.tabBarBackground),
          borderRadius: Radii.xlarge,
          position: "absolute",
          overflow: "hidden",
        },
        tabBarActiveTintColor: toNavColor(theme.tabBarActiveTint),
        tabBarInactiveTintColor: toNavColor(theme.tabBarInactiveTint),
        tabBarActiveBackgroundColor: toNavColor(theme.tabBarActiveBackground),
        headerRight: () => (
          <Pressable
            onPress={() => router.push("/settings")}
            style={{ marginRight: Spacing.three }}
            accessibilityLabel="Open settings"
          >
            <Ionicons name="settings-outline" size={24} color={theme.text} />
          </Pressable>
        ),
        headerStyle: {
          backgroundColor: toNavColor(theme.background),
        },
        headerTintColor: toNavColor(theme.text),
        sceneStyle: {
          backgroundColor: toNavColor(theme.background),
        },
        animation: "fade",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="accounts"
        options={{
          title: "Accounts",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "wallet" : "wallet-outline"}
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="subscriptions"
        options={{
          title: "Subscriptions",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "card" : "card-outline"}
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="categories"
        options={{
          title: "Categories",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "shapes" : "shapes-outline"}
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          href: null,
          title: "Settings",
          tabBarStyle: { display: "none" },
          headerLeft: () => (
            <Pressable onPress={() => router.back()}>
              <Ionicons
                name="arrow-back-outline"
                size={24}
                color={theme.text}
                paddingLeft={Spacing.three}
                paddingRight={Spacing.two}
              />
            </Pressable>
          ),
          headerRight: () => null,
        }}
      />
    </Tabs>
  );
}
