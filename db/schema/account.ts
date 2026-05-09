import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const accountTypes = sqliteTable("account_types", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
}, (table) => [uniqueIndex("account_types_name_unique_idx").on(table.name)]);

export type AccountType = typeof accountTypes.$inferSelect;
export type NewAccountType = typeof accountTypes.$inferInsert;
export type UpdateAccountType = Partial<Pick<NewAccountType, "name">>;

export const accounts = sqliteTable("accounts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  typeId: integer("type_id")
    .notNull()
    .references(() => accountTypes.id),

  initialAmount: integer("initial_amount").notNull(),
  currentBalance: integer("current_balance").notNull(),

  icon: text("icon").notNull().default("wallet"),

  createdAt: integer("created_at")
    .$defaultFn(() => Date.now())
    .notNull(),
  updatedAt: integer("updated_at")
    .$defaultFn(() => Date.now())
    .notNull(),
}, (table) => [
  index("accounts_type_id_idx").on(table.typeId),
  index("accounts_name_idx").on(table.name),
]);

export type Account = typeof accounts.$inferSelect;
export type NewAccount = typeof accounts.$inferInsert;
export type UpdateAccount = Partial<
  Pick<NewAccount, "name" | "typeId" | "initialAmount" | "currentBalance" | "icon" | "updatedAt">
>;
