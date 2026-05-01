import { eq, or } from "drizzle-orm";
import { db } from "../index";
import {
  accounts,
  accountTypes,
  expenseRecords,
  incomeRecords,
  transferRecords,
  type NewAccount,
  type NewAccountType,
  type UpdateAccount,
  type UpdateAccountType,
} from "../schema";

export async function getAccountTypes() {
  return db.select().from(accountTypes);
}

export async function createAccountType(values: NewAccountType) {
  const result = await db.insert(accountTypes).values(values).returning({ id: accountTypes.id });
  return result[0]?.id;
}

export async function updateAccountType(id: number, values: UpdateAccountType) {
  return db.update(accountTypes).set(values).where(eq(accountTypes.id, id));
}

export async function deleteAccountType(id: number) {
  const linkedAccount = await db.select().from(accounts).where(eq(accounts.typeId, id)).limit(1);
  if (linkedAccount.length > 0) {
    throw new Error("Cannot delete account type with linked accounts");
  }

  return db.delete(accountTypes).where(eq(accountTypes.id, id));
}

export async function getAccounts() {
  return db.query.accounts.findMany({
    with: {
      accountType: true,
    },
  });
}

export async function getAccountById(id: number) {
  return db.query.accounts.findFirst({
    where: eq(accounts.id, id),
    with: {
      accountType: true,
    },
  });
}

export async function createAccount(values: NewAccount) {
  const result = await db.insert(accounts).values(values).returning({ id: accounts.id });
  return result[0]?.id;
}

export async function updateAccount(id: number, values: UpdateAccount) {
  return db
    .update(accounts)
    .set({ ...values, updatedAt: Date.now() })
    .where(eq(accounts.id, id));
}

export async function deleteAccount(id: number) {
  const linkedIncome = await db
    .select()
    .from(incomeRecords)
    .where(eq(incomeRecords.accountId, id))
    .limit(1);
  if (linkedIncome.length > 0) {
    throw new Error("Cannot delete account with linked income records");
  }

  const linkedExpense = await db
    .select()
    .from(expenseRecords)
    .where(eq(expenseRecords.accountId, id))
    .limit(1);
  if (linkedExpense.length > 0) {
    throw new Error("Cannot delete account with linked expense records");
  }

  const linkedTransfer = await db
    .select()
    .from(transferRecords)
    .where(
      or(
        eq(transferRecords.fromAccountId, id),
        eq(transferRecords.toAccountId, id),
      ),
    )
    .limit(1);
  if (linkedTransfer.length > 0) {
    throw new Error("Cannot delete account with linked transfer records");
  }

  return db.delete(accounts).where(eq(accounts.id, id));
}
