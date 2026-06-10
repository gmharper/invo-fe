import { getDB, type GraphDB } from "./indexedDB"

export async function dbGet<K extends keyof GraphDB>(
  store: K,
  key: GraphDB[K]["key"]
): Promise<GraphDB[K]["value"] | undefined> {
  const db = await getDB()
  return db.get(store, key)
};

export async function dbGetAll<K extends keyof GraphDB>(
  store: K
): Promise<GraphDB[K]["value"][]> {
  const db = await getDB()
  return db.getAll(store)
};

export async function dbPut<K extends keyof GraphDB>(
  store: K,
  value: GraphDB[K]["value"]
): Promise<void> {
  const db = await getDB()
  await db.put(store, value)
};

export async function dbDelete<K extends keyof GraphDB>(
  store: K,
  key: GraphDB[K]["key"]
): Promise<void> {
  const db = await getDB()
  await db.delete(store, key)
};

export async function dbClear<K extends keyof GraphDB>(store: K): Promise<void> {
  const db = await getDB()
  await db.clear(store)
};

export async function dbGetByIndex<
  K extends keyof GraphDB,
  I extends keyof GraphDB[K]["indexes"]
>(
  store: K,
  index: I,
  query: GraphDB[K]["indexes"][I]
): Promise<GraphDB[K]["value"][]> {
  const db = await getDB()
  return db.getAllFromIndex(store, index as string, query)
};