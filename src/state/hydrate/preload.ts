import { getDB } from "@/db/indexedDB";

let PRELOADED_FLAG:boolean

// type: "user"|"guest"
export async function checkPreloaded() {
    const db = await getDB();
    if (!db) return false

    const preloaded = await db.get("meta", "preloaded");

    if (preloaded===null || preloaded===undefined) return false;

    return preloaded?.value === true;
};

export async function setPreloaded(preloaded:boolean) {
    const db = await getDB();
    if (!db) return

    db.put("meta", { key: "preloaded", value: preloaded });
};