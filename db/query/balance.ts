import { eq, sql } from "drizzle-orm";
import { accounts } from "../schema";

type QueryExecutor = {
  update: (...args: any[]) => any;
};

export async function adjustAccountBalance(
  executor: QueryExecutor,
  accountId: number,
  delta: number,
) {
  if (delta === 0) {
    return;
  }

  await executor
    .update(accounts)
    .set({
      currentBalance: sql`${accounts.currentBalance} + ${delta}`,
      updatedAt: Date.now(),
    })
    .where(eq(accounts.id, accountId));
}
