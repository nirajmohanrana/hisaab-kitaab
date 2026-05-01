import { desc, eq } from "drizzle-orm";
import { db } from "../index";
import { goals, type NewGoal, type UpdateGoal } from "../schema";

export async function getGoals() {
  return db.query.goals.findMany({
    orderBy: [desc(goals.createdAt)],
  });
}

export async function createGoal(values: NewGoal) {
  const result = await db.insert(goals).values(values).returning({ id: goals.id });
  return result[0]?.id;
}

export async function updateGoal(id: number, values: UpdateGoal) {
  return db
    .update(goals)
    .set({ ...values, updatedAt: Date.now() })
    .where(eq(goals.id, id));
}

export async function deleteGoal(id: number) {
  return db.delete(goals).where(eq(goals.id, id));
}
