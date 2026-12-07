import { defineConfig } from "vitest/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
export default defineConfig({ resolve: { alias: { "server-only": fileURLToPath(new URL("./tests/server-only.ts", import.meta.url)), "@": path.resolve(import.meta.dirname, "src") } }, test: { testTimeout: 30000, hookTimeout: 90000 } });
