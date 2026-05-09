import { StyleSheet } from "react-native";

import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";

export const AppStyles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
  },
  safeArea: {
    flex: 1,
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.four,
  },
  safeAreaTopMedium: {
    paddingTop: Spacing.three,
  },
  safeAreaTopSmall: {
    paddingTop: Spacing.two,
  },
  safeAreaBottomTabInset: {
    paddingBottom: BottomTabInset + Spacing.three,
  },
  contentGapSmall: {
    gap: Spacing.two,
  },
  contentGapMedium: {
    gap: Spacing.three,
  },
  card: {
    alignSelf: "stretch",
    borderRadius: Spacing.four,
    gap: Spacing.one,
    padding: Spacing.three,
  },
});
