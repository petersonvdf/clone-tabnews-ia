import { describe, expect, test, vi } from "vitest";

vi.mock("pg");

describe("Erros propositais para validar o CI", () => {
  test("tem um expect que nunca é executado", () => {
    const variavelNaoUsada = 1;
    const itens = [];

    itens.forEach((item) => {
      expect(item).toBe(1);
    });
  });
});
