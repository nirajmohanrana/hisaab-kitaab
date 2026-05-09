import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedView } from "@/components/themed-view";
import { AppStyles } from "@/constants/app-styles";

export default function CategoriesScreen() {
  return (
    <ThemedView style={AppStyles.screenContainer}>
      <SafeAreaView
        style={[AppStyles.safeArea, AppStyles.safeAreaBottomTabInset]}
      ></SafeAreaView>
    </ThemedView>
  );
}
