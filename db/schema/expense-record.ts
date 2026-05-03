import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { accounts } from "./account";
import { expenseCategories } from "./expense-category";

export const expenseRecords = sqliteTable("expense_records", {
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
    .references(() => expenseCategories.id),
  accountId: integer("account_id")
    .notNull()
    .references(() => accounts.id),
  createdAt: integer("created_at")
    .$defaultFn(() => Date.now())
    .notNull(),
}, (table) => [
  index("expense_records_date_idx").on(table.date),
  index("expense_records_transaction_date_idx").on(table.transactionDate),
  index("expense_records_category_id_idx").on(table.categoryId),
  index("expense_records_account_id_idx").on(table.accountId),
]);

export type ExpenseRecord = typeof expenseRecords.$inferSelect;
export type NewExpenseRecord = typeof expenseRecords.$inferInsert;
export type UpdateExpenseRecord = Partial<
  Pick<
    NewExpenseRecord,
    | "description"
    | "amount"
    | "date"
    | "transactionDate"
    | "notes"
    | "categoryId"
    | "accountId"
  >
>;
