import { useLocales } from "expo-localization";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  TextInput,
  useColorScheme,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import {
  BottomTabInset,
  Colors,
  MaxContentWidth,
  Spacing,
} from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { loadUserProfile, saveUserProfile } from "@/storage/user-settings";

export default function SettingsScreen() {
  const theme = useTheme();
  const scheme = useColorScheme();
  const colors = Colors[scheme === "unspecified" ? "light" : scheme];
  const [locales] = useLocales();
  const primary = locales;

  const [userName, setUserName] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const profile = await loadUserProfile();
      if (!cancelled) {
        setUserName(profile.userName);
        setHydrated(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const onSave = useCallback(async () => {
    setSaving(true);
    setSavedFlash(false);
    try {
      await saveUserProfile({
        userName: userName.trim(),
        currencyCode: primary.currencyCode,
        currencySymbol: primary.currencySymbol,
      });
      setSavedFlash(true);
      setTimeout(() => setSavedFlash(false), 2000);
    } finally {
      setSaving(false);
    }
  }, [primary.currencyCode, primary.currencySymbol, userName]);

  const currencyLine =
    primary.currencyCode != null || primary.currencySymbol != null
      ? [primary.currencyCode, primary.currencySymbol]
          .filter(Boolean)
          .join(" · ")
      : "Not available on this platform (see device region / language settings).";

  if (!hydrated) {
    return (
      <ThemedView style={[styles.container, styles.centered]}>
        <ActivityIndicator color={theme.tint} />
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="subtitle" style={styles.screenTitle}>
          Settings
        </ThemedText>

        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText type="smallBold" style={styles.label}>
            Your name
          </ThemedText>
          <TextInput
            value={userName}
            onChangeText={setUserName}
            placeholder="Name"
            placeholderTextColor={theme.placeholder}
            autoCapitalize="words"
            autoCorrect
            style={[
              styles.input,
              {
                color: theme.text,
                borderColor: theme.separator,
                backgroundColor: colors.backgroundGroupedElement,
              },
            ]}
          />

          <ThemedText
            type="smallBold"
            style={[styles.label, styles.labelSpaced]}
          >
            Currency (from device)
          </ThemedText>
          <ThemedText type="default" style={styles.currencyValue}>
            {currencyLine}
          </ThemedText>
          <ThemedText
            type="small"
            themeColor="textSecondary"
            style={styles.hint}
          >
            Uses your locale from expo-localization. Save stores it with your
            name for the rest of the app.
          </ThemedText>
        </ThemedView>

        <Pressable
          onPress={() => void onSave()}
          disabled={saving}
          style={({ pressed }) => [
            styles.saveButton,
            {
              backgroundColor: theme.tint,
              opacity: pressed || saving ? 0.85 : 1,
            },
          ]}
        >
          {saving ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ThemedText type="smallBold" style={styles.saveLabel}>
              Save
            </ThemedText>
          )}
        </Pressable>

        {savedFlash ? (
          <ThemedText
            type="small"
            themeColor="textSecondary"
            style={styles.saved}
          >
            Saved
          </ThemedText>
        ) : null}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
    gap: Spacing.three,
  },
  screenTitle: {
    marginTop: Spacing.two,
  },
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.four,
    gap: Spacing.one,
  },
  label: {
    marginBottom: Spacing.half,
  },
  labelSpaced: {
    marginTop: Spacing.two,
  },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    fontSize: 16,
  },
  currencyValue: {
    marginTop: Spacing.half,
  },
  hint: {
    marginTop: Spacing.two,
  },
  saveButton: {
    borderRadius: Spacing.two,
    paddingVertical: Spacing.three,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
  },
  saveLabel: {
    color: "#fff",
  },
  saved: {
    textAlign: "center",
  },
});
