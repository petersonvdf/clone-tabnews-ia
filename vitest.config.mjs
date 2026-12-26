import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globalSetup: ["./tests/global-setup.mjs"],
    testTimeout: 15000,
    // Falha o teste que terminar sem executar nenhum expect.
    expect: { requireAssertions: true },
  },
});
