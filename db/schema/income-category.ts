import {
  AnySQLiteColumn,
  index,
  integer,
  sqliteTable,
  text,
} from "drizzle-orm/sqlite-core";

export const incomeCategories = sqliteTable(
  "income_categories",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    description: text("description"),

    parentId: integer("parent_id").references(
      (): AnySQLiteColumn => incomeCategories.id,
    ),

    expectedAmount: integer("expected_amount").notNull(),
    icon: text("icon").notNull().default("income"),
    createdAt: integer("created_at")
      .$defaultFn(() => Date.now())
      .notNull(),
  },
  (table) => [
    index("income_categories_parent_id_idx").on(table.parentId),
    index("income_categories_name_idx").on(table.name),
  ],
);

export type IncomeCategory = typeof incomeCategories.$inferSelect;
export type NewIncomeCategory = typeof incomeCategories.$inferInsert;
export type UpdateIncomeCategory = Partial<
  Pick<
    NewIncomeCategory,
    "name" | "description" | "parentId" | "expectedAmount" | "icon"
  >
>;
