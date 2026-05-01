import { eq } from "drizzle-orm";
import { db } from "../index";
import {
  incomeCategories,
  incomeRecords,
  type NewIncomeCategory,
  type UpdateIncomeCategory,
} from "../schema";

export async function getIncomeCategories() {
  return db.query.incomeCategories.findMany({
    with: {
      children: true,
    },
  });
}

export async function createIncomeCategory(values: NewIncomeCategory) {
  const result = await db
    .insert(incomeCategories)
    .values(values)
    .returning({ id: incomeCategories.id });
  return result[0]?.id;
}

export async function updateIncomeCategory(id: number, values: UpdateIncomeCategory) {
  return db.update(incomeCategories).set(values).where(eq(incomeCategories.id, id));
}

export async function deleteIncomeCategory(id: number) {
  const childCategory = await db
    .select()
    .from(incomeCategories)
    .where(eq(incomeCategories.parentId, id))
    .limit(1);
  if (childCategory.length > 0) {
    throw new Error("Cannot delete income category with child categories");
  }

  const linkedRecord = await db
    .select()
    .from(incomeRecords)
    .where(eq(incomeRecords.categoryId, id))
    .limit(1);
  if (linkedRecord.length > 0) {
    throw new Error("Cannot delete income category with linked records");
  }

  return db.delete(incomeCategories).where(eq(incomeCategories.id, id));
}
