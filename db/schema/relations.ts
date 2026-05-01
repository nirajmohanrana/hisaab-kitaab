import { relations } from "drizzle-orm";
import { accountTypes, accounts } from "./account";
import { expenseCategories } from "./expense-category";
import { expenseRecords } from "./expense-record";
import { incomeCategories } from "./income-category";
import { incomeRecords } from "./income-record";
import { transferRecords } from "./transfer-record";

export const accountTypesRelations = relations(accountTypes, ({ many }) => ({
  accounts: many(accounts),
}));

export const accountsRelations = relations(accounts, ({ one, many }) => ({
  accountType: one(accountTypes, {
    fields: [accounts.typeId],
    references: [accountTypes.id],
  }),
  incomeRecords: many(incomeRecords),
  expenseRecords: many(expenseRecords),
  transferRecordsFrom: many(transferRecords, { relationName: "fromAccount" }),
  transferRecordsTo: many(transferRecords, { relationName: "toAccount" }),
}));

export const incomeCategoriesRelations = relations(
  incomeCategories,
  ({ one, many }) => ({
    parent: one(incomeCategories, {
      fields: [incomeCategories.parentId],
      references: [incomeCategories.id],
      relationName: "incomeCategoryHierarchy",
    }),
    children: many(incomeCategories, {
      relationName: "incomeCategoryHierarchy",
    }),
    records: many(incomeRecords),
  }),
);

export const expenseCategoriesRelations = relations(
  expenseCategories,
  ({ one, many }) => ({
    parent: one(expenseCategories, {
      fields: [expenseCategories.parentId],
      references: [expenseCategories.id],
      relationName: "expenseCategoryHierarchy",
    }),
    children: many(expenseCategories, {
      relationName: "expenseCategoryHierarchy",
    }),
    records: many(expenseRecords),
  }),
);

export const incomeRecordsRelations = relations(incomeRecords, ({ one }) => ({
  category: one(incomeCategories, {
    fields: [incomeRecords.categoryId],
    references: [incomeCategories.id],
  }),
  account: one(accounts, {
    fields: [incomeRecords.accountId],
    references: [accounts.id],
  }),
}));

export const expenseRecordsRelations = relations(expenseRecords, ({ one }) => ({
  category: one(expenseCategories, {
    fields: [expenseRecords.categoryId],
    references: [expenseCategories.id],
  }),
  account: one(accounts, {
    fields: [expenseRecords.accountId],
    references: [accounts.id],
  }),
}));

export const transferRecordsRelations = relations(transferRecords, ({ one }) => ({
  fromAccount: one(accounts, {
    fields: [transferRecords.fromAccountId],
    references: [accounts.id],
    relationName: "fromAccount",
  }),
  toAccount: one(accounts, {
    fields: [transferRecords.toAccountId],
    references: [accounts.id],
    relationName: "toAccount",
  }),
}));
