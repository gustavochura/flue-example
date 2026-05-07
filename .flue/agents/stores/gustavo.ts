// .flue/agents/chat.ts
import type { SessionData, SessionStore } from "@flue/sdk/client";

import fs from "node:fs/promises";
import path from "node:path";

export const triggers = {
  webhook: true,
};

const SESSIONS_DIR = path.join(process.cwd(), ".flue/sessions");

function getSessionFilePath(id: string) {
  const safeId =
    id.replace(/[^a-zA-Z0-9._-]+/g, "_").replace(/^_|_$/g, "") + ".json";
  return path.join(SESSIONS_DIR, `${safeId}.json`);
}

export const gustavoStore: SessionStore = {
  async save(id: string, data: SessionData) {
    await fs.mkdir(SESSIONS_DIR, { recursive: true });
    const filePath = getSessionFilePath(id);

    await Bun.write(filePath, JSON.stringify(data, null, 2));
  },

  async load(id: string) {
    try {
      const filePath = getSessionFilePath(id);
      const content = await Bun.file(filePath).text();

      return JSON.parse(content) as SessionData;
    } catch {
      return null;
    }
  },

  async delete(id: string) {
    try {
      const filePath = getSessionFilePath(id);
      await fs.unlink(filePath);
    } catch {
      // Si el archivo no existe, no hacemos nada
    }
  },
};
