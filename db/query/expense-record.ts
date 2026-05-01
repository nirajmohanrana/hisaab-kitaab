import { and, desc, eq, gte, lte } from "drizzle-orm";
import { db } from "../index";
import { expenseRecords, type NewExpenseRecord, type UpdateExpenseRecord } from "../schema";
import { adjustAccountBalance } from "./balance";

type ExpenseRecordFilter = {
  accountId?: number;
  categoryId?: number;
  fromDate?: number;
  toDate?: number;
};

export async function getExpenseRecords(filter: ExpenseRecordFilter = {}) {
  return db.query.expenseRecords.findMany({
    where: and(
      filter.accountId !== undefined ? eq(expenseRecords.accountId, filter.accountId) : undefined,
      filter.categoryId !== undefined ? eq(expenseRecords.categoryId, filter.categoryId) : undefined,
      filter.fromDate !== undefined ? gte(expenseRecords.date, filter.fromDate) : undefined,
      filter.toDate !== undefined ? lte(expenseRecords.date, filter.toDate) : undefined,
    ),
    orderBy: [desc(expenseRecords.date)],
    with: {
      account: true,
      category: true,
    },
  });
}

export async function createExpenseRecord(values: NewExpenseRecord) {
  return db.transaction(async (tx) => {
    const result = await tx.insert(expenseRecords).values(values).returning({ id: expenseRecords.id });
    const id = result[0]?.id;
    if (id === undefined) {
      throw new Error("Failed to create expense record");
    }

    await adjustAccountBalance(tx, values.accountId, -values.amount);
    return id;
  });
}

export async function updateExpenseRecord(id: number, values: UpdateExpenseRecord) {
  return db.transaction(async (tx) => {
    const existing = await tx
      .select()
      .from(expenseRecords)
      .where(eq(expenseRecords.id, id))
      .limit(1);

    const current = existing[0];
    if (!current) {
      throw new Error("Expense record not found");
    }

    const nextAccountId = values.accountId ?? current.accountId;
    const nextAmount = values.amount ?? current.amount;

    if (nextAccountId === current.accountId) {
      const delta = current.amount - nextAmount;
      await adjustAccountBalance(tx, current.accountId, delta);
    } else {
      await adjustAccountBalance(tx, current.accountId, current.amount);
      await adjustAccountBalance(tx, nextAccountId, -nextAmount);
    }

    return tx.update(expenseRecords).set(values).where(eq(expenseRecords.id, id));
  });
}

export async function deleteExpenseRecord(id: number) {
  return db.transaction(async (tx) => {
    const existing = await tx
      .select()
      .from(expenseRecords)
      .where(eq(expenseRecords.id, id))
      .limit(1);

    const current = existing[0];
    if (!current) {
      throw new Error("Expense record not found");
    }

    await tx.delete(expenseRecords).where(eq(expenseRecords.id, id));
    await adjustAccountBalance(tx, current.accountId, current.amount);
  });
}
