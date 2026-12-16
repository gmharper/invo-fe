import { commandQueue } from "./commandQueue";

export function startServerSync() {
  setInterval(async () => {
    if (commandQueue.keys.length === 0) return;

    const batch = new Map(commandQueue);
    commandQueue.clear();

    try {
      await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(batch)
      });

      commandQueue.clear();
    } catch (err) {

    };
  }, 5000);
};