import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@hisaab-kitaab/user-profile";

export type UserProfile = {
  userName: string;
  currencyCode: string | null;
  currencySymbol: string | null;
};

const emptyProfile: UserProfile = {
  userName: "",
  currencyCode: null,
  currencySymbol: null,
};

export async function loadUserProfile(): Promise<UserProfile> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw == null) return { ...emptyProfile };
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    return {
      userName: typeof parsed.userName === "string" ? parsed.userName : "",
      currencyCode:
        typeof parsed.currencyCode === "string" || parsed.currencyCode === null
          ? (parsed.currencyCode ?? null)
          : null,
      currencySymbol:
        typeof parsed.currencySymbol === "string" ||
        parsed.currencySymbol === null
          ? (parsed.currencySymbol ?? null)
          : null,
    };
  } catch {
    return { ...emptyProfile };
  }
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}
