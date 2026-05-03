import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { accounts } from "./account";

export const transferRecords = sqliteTable("transfer_records", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  description: text("description"),
  date: integer("date").notNull(),
  transactionDate: integer("transaction_date")
    .notNull()
    .$defaultFn(() => Date.now()),
  fromAccountId: integer("from_account_id")
    .notNull()
    .references(() => accounts.id),
  toAccountId: integer("to_account_id")
    .notNull()
    .references(() => accounts.id),
  amount: integer("amount").notNull(),
  createdAt: integer("created_at")
    .$defaultFn(() => Date.now())
    .notNull(),
}, (table) => [
  index("transfer_records_date_idx").on(table.date),
  index("transfer_records_transaction_date_idx").on(table.transactionDate),
  index("transfer_records_from_account_id_idx").on(table.fromAccountId),
  index("transfer_records_to_account_id_idx").on(table.toAccountId),
]);

export type TransferRecord = typeof transferRecords.$inferSelect;
export type NewTransferRecord = typeof transferRecords.$inferInsert;
export type UpdateTransferRecord = Partial<
  Pick<
    NewTransferRecord,
    "description" | "date" | "transactionDate" | "fromAccountId" | "toAccountId" | "amount"
  >
>;
