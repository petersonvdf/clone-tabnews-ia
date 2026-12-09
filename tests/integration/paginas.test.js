import { describe, expect, inject, test } from "vitest";

const enderecoBase = inject("enderecoBase");

describe("Páginas", () => {
  test("a home retorna 200 e mostra o aviso de Em Construção", async () => {
    const resposta = await fetch(`${enderecoBase}/`);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    expect(html).toMatch(/<h1[^>]*>Em Construção<\/h1>/);
  });

  test("um endereço que não existe retorna 404", async () => {
    const resposta = await fetch(`${enderecoBase}/pagina-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
