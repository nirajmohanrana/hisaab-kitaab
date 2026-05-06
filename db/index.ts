import { drizzle } from "drizzle-orm/expo-sqlite";
import * as SQLite from "expo-sqlite";
import * as schema from "./schema";

const expoDb = SQLite.openDatabaseSync("kitaab.db", {
  enableChangeListener: true,
});
export const db = drizzle(expoDb, { schema });

export * from "./money";
