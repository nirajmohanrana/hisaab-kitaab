import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { accounts } from "./account";
import { incomeCategories } from "./income-category";

export const incomeRecords = sqliteTable("income_records", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  description: text("description"),
  amount: integer("amount").notNull(),
  date: integer("date").notNull(),
  transactionDate: integer("transaction_date")
    .notNull()
    .$defaultFn(() => Date.now()),
  notes: text("notes"),
  categoryId: integer("category_id")
    .notNull()
    .references(() => incomeCategories.id),
  accountId: integer("account_id")
    .notNull()
    .references(() => accounts.id),
  createdAt: integer("created_at")
    .$defaultFn(() => Date.now())
    .notNull(),
}, (table) => [
  index("income_records_date_idx").on(table.date),
  index("income_records_transaction_date_idx").on(table.transactionDate),
  index("income_records_category_id_idx").on(table.categoryId),
  index("income_records_account_id_idx").on(table.accountId),
]);

export type IncomeRecord = typeof incomeRecords.$inferSelect;
export type NewIncomeRecord = typeof incomeRecords.$inferInsert;
export type UpdateIncomeRecord = Partial<
  Pick<
    NewIncomeRecord,
    | "description"
    | "amount"
    | "date"
    | "transactionDate"
    | "notes"
    | "categoryId"
    | "accountId"
  >
>;
