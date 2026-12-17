import { getDB, type InvoDB } from "./indexedDB";

export async function dbGet<K extends keyof InvoDB>(
  store: K,
  key: InvoDB[K]["key"]
): Promise<InvoDB[K]["value"] | void | undefined> {
  const db = await getDB();
  if (!db) return

  // @ts-ignore
  return db.get(store, key);
};

export async function dbGetAll<K extends keyof InvoDB>(
  store: K
): Promise<InvoDB[K]["value"][] | void> {
  const db = await getDB();
  if (!db) return

  // @ts-ignore
  return db.getAll(store);
};

export async function dbPut<K extends keyof InvoDB>(
  store: K,
  value: InvoDB[K]["value"]
): Promise<void> {
  const db = await getDB();
  if (!db) return;

  // @ts-ignore
  await db.put(store, value);
};

export async function dbDelete<K extends keyof InvoDB>(
  store: K,
  key: InvoDB[K]["key"]
): Promise<void> {
  const db = await getDB();
  if (!db) return

  // @ts-ignore
  await db.delete(store, key);
};

export async function dbClear<K extends keyof InvoDB>(
  store: K
): Promise<void> {
  const db = await getDB();
  if (!db) return

  // @ts-ignore
  await db.clear(store);
};

export async function dbGetByIndex<
  K extends keyof InvoDB,
  I extends keyof InvoDB[K]["indexes"]
>(
  store: K,
  index: I,
  query: InvoDB[K]["indexes"][I]
): Promise<InvoDB[K]["value"][] | void> {
  const db = await getDB()
  if (!db) return

  // @ts-ignore
  return db.getAllFromIndex(store, index as string, query)
};