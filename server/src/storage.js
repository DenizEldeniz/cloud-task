import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../data");
const usersPath = path.join(dataDir, "users.json");

async function ensureStore() {
  await mkdir(dataDir, { recursive: true });

  try {
    await readFile(usersPath, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }

    await writeFile(usersPath, "[]", "utf8");
  }
}

export async function readUsers() {
  await ensureStore();
  const raw = await readFile(usersPath, "utf8");
  return JSON.parse(raw);
}

export async function writeUsers(users) {
  await ensureStore();
  await writeFile(usersPath, JSON.stringify(users, null, 2), "utf8");
}

export function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    preferences: user.preferences
  };
}
