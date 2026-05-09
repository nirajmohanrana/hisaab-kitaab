import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedView } from "@/components/themed-view";
import { AppStyles } from "@/constants/app-styles";

export default function SubscriptionsScreen() {
  return (
    <ThemedView style={AppStyles.screenContainer}>
      <SafeAreaView
        style={[
          AppStyles.safeArea,
          AppStyles.safeAreaTopSmall,
          AppStyles.contentGapSmall,
        ]}
      ></SafeAreaView>
    </ThemedView>
  );
}
