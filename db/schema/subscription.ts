import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const subscriptionStatuses = ["active", "inactive"] as const;
export type SubscriptionStatus = (typeof subscriptionStatuses)[number];

export const subscriptions = sqliteTable("subscriptions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  description: text("description"),
  status: text("status", { enum: subscriptionStatuses }).notNull(),
  amount: integer("amount").notNull(),
  icon: text("icon").notNull().default("subscription"),
  createdAt: integer("created_at")
    .$defaultFn(() => Date.now())
    .notNull(),
}, (table) => [
  index("subscriptions_status_idx").on(table.status),
  index("subscriptions_created_at_idx").on(table.createdAt),
]);

export type Subscription = typeof subscriptions.$inferSelect;
export type NewSubscription = typeof subscriptions.$inferInsert;
export type UpdateSubscription = Partial<
  Pick<NewSubscription, "name" | "description" | "status" | "amount" | "icon">
>;
