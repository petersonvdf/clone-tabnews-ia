import { spawn } from "node:child_process";

const PORTA = 3100;
const ENDERECO_BASE = `http://localhost:${PORTA}`;
const TEMPO_LIMITE_MS = 30000;

async function aguardarServidor(servidor) {
  const limite = Date.now() + TEMPO_LIMITE_MS;

  while (Date.now() < limite) {
    if (servidor.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de ficar pronto (código ${servidor.exitCode}).`,
      );
    }

    try {
      await fetch(ENDERECO_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE_MS / 1000}s.`);
}

export default async function setup(project) {
  // O `next start` roda em modo de produção e não carrega o .env.development
  // sozinho; as variáveis carregadas aqui são herdadas pelo servidor.
  process.loadEnvFile(".env.development");

  const servidor = spawn("npx", ["next", "start", "--port", String(PORTA)], {
    stdio: "inherit",
    detached: true,
  });

  const desligarServidor = () => {
    if (servidor.exitCode === null) {
      process.kill(-servidor.pid, "SIGTERM");
    }
  };

  try {
    await aguardarServidor(servidor);
  } catch (erro) {
    desligarServidor();
    throw erro;
  }

  project.provide("enderecoBase", ENDERECO_BASE);

  return desligarServidor;
}
