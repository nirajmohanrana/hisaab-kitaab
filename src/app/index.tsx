import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedView } from "@/components/themed-view";
import { AppStyles } from "@/constants/app-styles";

export default function HomeScreen() {
  return (
    <ThemedView style={AppStyles.screenContainer}>
      <SafeAreaView
        style={[
          AppStyles.safeArea,
          AppStyles.safeAreaTopMedium,
          AppStyles.safeAreaBottomTabInset,
        ]}
      ></SafeAreaView>
    </ThemedView>
  );
}
