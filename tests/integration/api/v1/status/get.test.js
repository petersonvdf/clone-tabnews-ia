import { describe, expect, inject, test } from "vitest";

const enderecoBase = inject("enderecoBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e o estado do banco de dados", async () => {
    const resposta = await fetch(`${enderecoBase}/api/v1/status`);
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    const atualizadoEm = new Date(corpo.updated_at).toISOString();
    expect(corpo.updated_at).toBe(atualizadoEm);

    expect(corpo.dependencies.database.version).toBe("19.0");
    expect(corpo.dependencies.database.max_connections).toBe(100);
    expect(corpo.dependencies.database.opened_connections).toBe(1);
  });

  test("responde sem erro", async () => {
    await fetch(`${enderecoBase}/api/v1/status`);
  });
});
