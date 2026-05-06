import { count } from "drizzle-orm";

import { db } from "../index";
import { expenseCategories, incomeCategories } from "../schema";
import expenseCsv from "./Category.Expense.csv";
import incomeCsv from "./Category.Income.csv";
import { parseCategoryCsv } from "./parse-category-csv";

export async function seedCategoriesFromCsv() {
  const [[{ incomeN }], [{ expenseN }]] = await Promise.all([
    db.select({ incomeN: count() }).from(incomeCategories),
    db.select({ expenseN: count() }).from(expenseCategories),
  ]);

  const now = Date.now();

  await db.transaction(async (tx) => {
    if (incomeN === 0) {
      const rows = parseCategoryCsv(incomeCsv);
      if (rows.length > 0) {
        await tx.insert(incomeCategories).values(
          rows.map((r) => ({
            name: r.name,
            expectedAmount: r.amountSubunits,
            createdAt: now,
          })),
        );
      }
    }

    if (expenseN === 0) {
      const rows = parseCategoryCsv(expenseCsv);
      if (rows.length > 0) {
        await tx.insert(expenseCategories).values(
          rows.map((r) => ({
            name: r.name,
            budget: r.amountSubunits,
            createdAt: now,
          })),
        );
      }
    }
  });
}
