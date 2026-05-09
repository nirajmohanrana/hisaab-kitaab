import type { AndroidSymbol, SFSymbol } from "expo-symbols";

/**
 * Stable string keys persisted in DB columns (e.g. accounts.icon, expense_categories.icon).
 * Add new keys here AND to the ICONS catalog below.
 */
export const ICON_KEYS = [
  "wallet",
  "bank",
  "card",
  "cash",
  "savings",

  "expense",
  "food",
  "transport",
  "shopping",
  "health",
  "utilities",
  "bills",
  "travel",
  "charity",
  "housing",
  "luxury",
  "grooming",

  "income",
  "salary",
  "freelance",
  "bonus",
  "reimbursement",

  "subscription",
  "play",
  "music",
  "video",

  "tag",
  "other",
] as const;

export type IconKey = (typeof ICON_KEYS)[number];

export type IconDescriptor = {
  key: IconKey;
  label: string;
  ios: SFSymbol;
  android: AndroidSymbol;
};

export const ICONS: Record<IconKey, IconDescriptor> = {
  wallet: {
    key: "wallet",
    label: "Wallet",
    ios: "wallet.pass.fill",
    android: "account_balance_wallet",
  },
  bank: {
    key: "bank",
    label: "Bank",
    ios: "building.columns.fill",
    android: "account_balance",
  },
  card: {
    key: "card",
    label: "Card",
    ios: "creditcard.fill",
    android: "credit_card",
  },
  cash: {
    key: "cash",
    label: "Cash",
    ios: "banknote.fill",
    android: "payments",
  },
  savings: {
    key: "savings",
    label: "Savings",
    ios: "dollarsign.circle.fill",
    android: "savings",
  },

  expense: {
    key: "expense",
    label: "Expense",
    ios: "minus.circle.fill",
    android: "remove_circle",
  },
  food: {
    key: "food",
    label: "Food",
    ios: "fork.knife",
    android: "restaurant",
  },
  transport: {
    key: "transport",
    label: "Transport",
    ios: "car.fill",
    android: "directions_car",
  },
  shopping: {
    key: "shopping",
    label: "Shopping",
    ios: "bag.fill",
    android: "shopping_bag",
  },
  health: {
    key: "health",
    label: "Health",
    ios: "stethoscope",
    android: "medical_services",
  },
  utilities: {
    key: "utilities",
    label: "Utilities",
    ios: "bolt.fill",
    android: "bolt",
  },
  bills: {
    key: "bills",
    label: "Bills",
    ios: "doc.text.fill",
    android: "receipt_long",
  },
  travel: {
    key: "travel",
    label: "Travel",
    ios: "airplane",
    android: "flight",
  },
  charity: {
    key: "charity",
    label: "Charity",
    ios: "hand.raised.fill",
    android: "volunteer_activism",
  },
  housing: {
    key: "housing",
    label: "Housing",
    ios: "house.fill",
    android: "home",
  },
  luxury: {
    key: "luxury",
    label: "Luxury",
    ios: "sparkles",
    android: "auto_awesome",
  },
  grooming: {
    key: "grooming",
    label: "Grooming",
    ios: "scissors",
    android: "content_cut",
  },

  income: {
    key: "income",
    label: "Income",
    ios: "plus.circle.fill",
    android: "add_circle",
  },
  salary: {
    key: "salary",
    label: "Salary",
    ios: "briefcase.fill",
    android: "work",
  },
  freelance: {
    key: "freelance",
    label: "Freelance",
    ios: "laptopcomputer",
    android: "laptop",
  },
  bonus: {
    key: "bonus",
    label: "Bonus",
    ios: "gift.fill",
    android: "card_giftcard",
  },
  reimbursement: {
    key: "reimbursement",
    label: "Reimbursement",
    ios: "arrow.uturn.backward.circle.fill",
    android: "replay",
  },

  subscription: {
    key: "subscription",
    label: "Subscription",
    ios: "rectangle.stack.fill",
    android: "subscriptions",
  },
  play: {
    key: "play",
    label: "Streaming",
    ios: "play.tv.fill",
    android: "live_tv",
  },
  music: {
    key: "music",
    label: "Music",
    ios: "music.note",
    android: "music_note",
  },
  video: {
    key: "video",
    label: "Video",
    ios: "video.fill",
    android: "videocam",
  },

  tag: { key: "tag", label: "Tag", ios: "tag.fill", android: "label" },
  other: {
    key: "other",
    label: "Other",
    ios: "ellipsis.circle.fill",
    android: "more_horiz",
  },
};

/** Per-table defaults used when a row is created without an explicit icon. Mirrors SQL defaults. */
export const DEFAULT_ICONS = {
  account: "wallet",
  expenseCategory: "expense",
  incomeCategory: "income",
  subscription: "subscription",
} satisfies Record<string, IconKey>;

/**
 * Resolve a stored icon key into an `expo-symbols` SymbolView name pair.
 * Falls back to `tag` (or the supplied fallback) for unknown keys, so old data
 * from a future renamed/removed key never crashes the renderer.
 */
export function resolveIcon(
  key: string | null | undefined,
  fallback: IconKey = "tag",
): IconDescriptor {
  if (key && key in ICONS) return ICONS[key as IconKey];
  return ICONS[fallback];
}

/**
 * Convenience for rendering: `<SymbolView name={iconSymbolName(key)} />`.
 */
export function iconSymbolName(
  key: string | null | undefined,
  fallback?: IconKey,
) {
  const { ios, android } = resolveIcon(key, fallback);
  return { ios, android };
}
