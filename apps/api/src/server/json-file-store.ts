import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

export interface JsonFileStore<T> {
  read(): Promise<T>;
  write(data: T): Promise<void>;
}

export function createJsonFileStore<T>(filePath: string, seedData: T): JsonFileStore<T> {
  async function write(data: T) {
    await mkdir(dirname(filePath), { recursive: true });
    await writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
  }

  return {
    async read() {
      try {
        const raw = await readFile(filePath, "utf-8");
        return JSON.parse(raw) as T;
      } catch {
        await write(seedData);
        return seedData;
      }
    },
    async write(data) {
      await write(data);
    }
  };
}
