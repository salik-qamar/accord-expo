import { defineConfig } from "vitest/config";
export default defineConfig({
  test: { environment: "node", include: ["tests/**/*.test.ts"], testTimeout: 30000 },
  resolve: { alias: { "@": `${import.meta.dirname}/src`, "server-only": `${import.meta.dirname}/tests/server-only.ts` } },
});
