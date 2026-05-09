import {
  AnySQLiteColumn,
  index,
  integer,
  sqliteTable,
  text,
} from "drizzle-orm/sqlite-core";

export const expenseCategories = sqliteTable(
  "expense_categories",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    description: text("description"),

    parentId: integer("parent_id").references(
      (): AnySQLiteColumn => expenseCategories.id,
    ),

    budget: integer("budget").notNull(),
    icon: text("icon").notNull().default("expense"),
    createdAt: integer("created_at")
      .$defaultFn(() => Date.now())
      .notNull(),
  },
  (table) => [
    index("expense_categories_parent_id_idx").on(table.parentId),
    index("expense_categories_name_idx").on(table.name),
  ],
);

export type ExpenseCategory = typeof expenseCategories.$inferSelect;
export type NewExpenseCategory = typeof expenseCategories.$inferInsert;
export type UpdateExpenseCategory = Partial<
  Pick<NewExpenseCategory, "name" | "description" | "parentId" | "budget" | "icon">
>;
