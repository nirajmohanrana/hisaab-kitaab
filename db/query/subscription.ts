import { desc, eq } from "drizzle-orm";
import { db } from "../index";
import { subscriptions, type NewSubscription, type UpdateSubscription } from "../schema";

export async function getSubscriptions() {
  return db.query.subscriptions.findMany({
    orderBy: [desc(subscriptions.createdAt)],
  });
}

export async function getActiveSubscriptions() {
  return db.query.subscriptions.findMany({
    where: eq(subscriptions.status, "active"),
    orderBy: [desc(subscriptions.createdAt)],
  });
}

export async function createSubscription(values: NewSubscription) {
  const result = await db
    .insert(subscriptions)
    .values(values)
    .returning({ id: subscriptions.id });
  return result[0]?.id;
}

export async function updateSubscription(id: number, values: UpdateSubscription) {
  return db.update(subscriptions).set(values).where(eq(subscriptions.id, id));
}

export async function deleteSubscription(id: number) {
  return db.delete(subscriptions).where(eq(subscriptions.id, id));
}
