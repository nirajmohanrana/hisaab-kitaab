import { and, desc, eq, gte, lte, or } from "drizzle-orm";
import { db } from "../index";
import { transferRecords, type NewTransferRecord, type UpdateTransferRecord } from "../schema";
import { adjustAccountBalance } from "./balance";

type TransferRecordFilter = {
  accountId?: number;
  fromDate?: number;
  toDate?: number;
};

export async function getTransferRecords(filter: TransferRecordFilter = {}) {
  return db.query.transferRecords.findMany({
    where: and(
      filter.accountId !== undefined
        ? or(
            eq(transferRecords.fromAccountId, filter.accountId),
            eq(transferRecords.toAccountId, filter.accountId),
          )
        : undefined,
      filter.fromDate !== undefined ? gte(transferRecords.date, filter.fromDate) : undefined,
      filter.toDate !== undefined ? lte(transferRecords.date, filter.toDate) : undefined,
    ),
    orderBy: [desc(transferRecords.date)],
    with: {
      fromAccount: true,
      toAccount: true,
    },
  });
}

export async function createTransferRecord(values: NewTransferRecord) {
  return db.transaction(async (tx) => {
    const result = await tx
      .insert(transferRecords)
      .values(values)
      .returning({ id: transferRecords.id });

    const id = result[0]?.id;
    if (id === undefined) {
      throw new Error("Failed to create transfer record");
    }

    await adjustAccountBalance(tx, values.fromAccountId, -values.amount);
    await adjustAccountBalance(tx, values.toAccountId, values.amount);
    return id;
  });
}

export async function updateTransferRecord(id: number, values: UpdateTransferRecord) {
  return db.transaction(async (tx) => {
    const existing = await tx
      .select()
      .from(transferRecords)
      .where(eq(transferRecords.id, id))
      .limit(1);

    const current = existing[0];
    if (!current) {
      throw new Error("Transfer record not found");
    }

    const nextFromAccountId = values.fromAccountId ?? current.fromAccountId;
    const nextToAccountId = values.toAccountId ?? current.toAccountId;
    const nextAmount = values.amount ?? current.amount;

    // Revert old transfer effect first.
    await adjustAccountBalance(tx, current.fromAccountId, current.amount);
    await adjustAccountBalance(tx, current.toAccountId, -current.amount);

    // Apply new transfer effect.
    await adjustAccountBalance(tx, nextFromAccountId, -nextAmount);
    await adjustAccountBalance(tx, nextToAccountId, nextAmount);

    return tx.update(transferRecords).set(values).where(eq(transferRecords.id, id));
  });
}

export async function deleteTransferRecord(id: number) {
  return db.transaction(async (tx) => {
    const existing = await tx
      .select()
      .from(transferRecords)
      .where(eq(transferRecords.id, id))
      .limit(1);

    const current = existing[0];
    if (!current) {
      throw new Error("Transfer record not found");
    }

    await tx.delete(transferRecords).where(eq(transferRecords.id, id));
    await adjustAccountBalance(tx, current.fromAccountId, current.amount);
    await adjustAccountBalance(tx, current.toAccountId, -current.amount);
  });
}
