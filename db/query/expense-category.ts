import { eq } from "drizzle-orm";
import { db } from "../index";
import {
  expenseCategories,
  expenseRecords,
  type NewExpenseCategory,
  type UpdateExpenseCategory,
} from "../schema";

export async function getExpenseCategories() {
  return db.query.expenseCategories.findMany({
    with: {
      children: true,
    },
  });
}

export async function createExpenseCategory(values: NewExpenseCategory) {
  const result = await db
    .insert(expenseCategories)
    .values(values)
    .returning({ id: expenseCategories.id });
  return result[0]?.id;
}

export async function updateExpenseCategory(id: number, values: UpdateExpenseCategory) {
  return db.update(expenseCategories).set(values).where(eq(expenseCategories.id, id));
}

export async function deleteExpenseCategory(id: number) {
  const childCategory = await db
    .select()
    .from(expenseCategories)
    .where(eq(expenseCategories.parentId, id))
    .limit(1);
  if (childCategory.length > 0) {
    throw new Error("Cannot delete expense category with child categories");
  }

  const linkedRecord = await db
    .select()
    .from(expenseRecords)
    .where(eq(expenseRecords.categoryId, id))
    .limit(1);
  if (linkedRecord.length > 0) {
    throw new Error("Cannot delete expense category with linked records");
  }

  return db.delete(expenseCategories).where(eq(expenseCategories.id, id));
}
