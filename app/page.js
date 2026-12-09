import { Suspense } from "react";
import Confete from "./components/Confete";

export const dynamic = "force-dynamic";

const TEMPO_LIMITE_MS = 3000;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { cache: "no-store", signal: AbortSignal.timeout(TEMPO_LIMITE_MS) },
    );

    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalDeConteudos() {
  const total = await buscarTotalDeConteudos();

  return (
    <p className="total">
      {total !== null
        ? `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews`
        : "Não foi possível carregar o total de conteúdos publicados no TabNews"}
    </p>
  );
}

export default function Home() {
  return (
    <main>
      <Confete />
      <h1>Em Construção</h1>
      <p className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <Suspense
        fallback={<p className="total">Carregando total de conteúdos…</p>}
      >
        <TotalDeConteudos />
      </Suspense>
      <a href="https://www.tabnews.com.br">Acesse o TabNews oficial</a>
    </main>
  );
}
