import { and, desc, eq, gte, lte } from "drizzle-orm";
import { db } from "../index";
import { incomeRecords, type NewIncomeRecord, type UpdateIncomeRecord } from "../schema";
import { adjustAccountBalance } from "./balance";

type IncomeRecordFilter = {
  accountId?: number;
  categoryId?: number;
  fromDate?: number;
  toDate?: number;
};

export async function getIncomeRecords(filter: IncomeRecordFilter = {}) {
  return db.query.incomeRecords.findMany({
    where: and(
      filter.accountId !== undefined ? eq(incomeRecords.accountId, filter.accountId) : undefined,
      filter.categoryId !== undefined ? eq(incomeRecords.categoryId, filter.categoryId) : undefined,
      filter.fromDate !== undefined ? gte(incomeRecords.date, filter.fromDate) : undefined,
      filter.toDate !== undefined ? lte(incomeRecords.date, filter.toDate) : undefined,
    ),
    orderBy: [desc(incomeRecords.date)],
    with: {
      account: true,
      category: true,
    },
  });
}

export async function createIncomeRecord(values: NewIncomeRecord) {
  return db.transaction(async (tx) => {
    const result = await tx.insert(incomeRecords).values(values).returning({ id: incomeRecords.id });
    const id = result[0]?.id;
    if (id === undefined) {
      throw new Error("Failed to create income record");
    }

    await adjustAccountBalance(tx, values.accountId, values.amount);
    return id;
  });
}

export async function updateIncomeRecord(id: number, values: UpdateIncomeRecord) {
  return db.transaction(async (tx) => {
    const existing = await tx
      .select()
      .from(incomeRecords)
      .where(eq(incomeRecords.id, id))
      .limit(1);

    const current = existing[0];
    if (!current) {
      throw new Error("Income record not found");
    }

    const nextAccountId = values.accountId ?? current.accountId;
    const nextAmount = values.amount ?? current.amount;

    if (nextAccountId === current.accountId) {
      const delta = nextAmount - current.amount;
      await adjustAccountBalance(tx, current.accountId, delta);
    } else {
      await adjustAccountBalance(tx, current.accountId, -current.amount);
      await adjustAccountBalance(tx, nextAccountId, nextAmount);
    }

    return tx.update(incomeRecords).set(values).where(eq(incomeRecords.id, id));
  });
}

export async function deleteIncomeRecord(id: number) {
  return db.transaction(async (tx) => {
    const existing = await tx
      .select()
      .from(incomeRecords)
      .where(eq(incomeRecords.id, id))
      .limit(1);

    const current = existing[0];
    if (!current) {
      throw new Error("Income record not found");
    }

    await tx.delete(incomeRecords).where(eq(incomeRecords.id, id));
    await adjustAccountBalance(tx, current.accountId, -current.amount);
  });
}
