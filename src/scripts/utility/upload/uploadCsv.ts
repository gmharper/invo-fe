import { parseCsvToJson } from "../parse";

export default async function uploadCsv(): Promise<string | null> {
  return new Promise((resolve, reject) => {
    const input = document.createElement("input");

    input.type = "file";
    input.accept = ".csv,text/csv";

    input.addEventListener("change", async () => {
      try {
        const file = input.files?.[0];

        if (!file) {
          resolve(null);
          return;
        }

        const text = await file.text();
        const parsed = parseCsvToJson(text);
        if (!parsed) return;

        resolve(parsed);
      } catch (error) {
        reject(error);
      }
    });

    input.click();
  });
};