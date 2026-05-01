import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const goals = sqliteTable("goals", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  initialAmount: integer("initial_amount").notNull(),
  currentAmount: integer("current_amount").notNull(),
  targetAmount: integer("target_amount").notNull(),

  createdAt: integer("created_at")
    .$defaultFn(() => Date.now())
    .notNull(),
  updatedAt: integer("updated_at")
    .$defaultFn(() => Date.now())
    .notNull(),
}, (table) => [
  index("goals_name_idx").on(table.name),
  index("goals_created_at_idx").on(table.createdAt),
]);

export type Goal = typeof goals.$inferSelect;
export type NewGoal = typeof goals.$inferInsert;
export type UpdateGoal = Partial<
  Pick<NewGoal, "name" | "initialAmount" | "currentAmount" | "targetAmount" | "updatedAt">
>;
