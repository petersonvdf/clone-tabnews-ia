import { Client } from "pg";

function obterConfiguracao() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

async function query(consulta) {
  const cliente = new Client(obterConfiguracao());

  await cliente.connect();

  try {
    return await cliente.query(consulta);
  } finally {
    await cliente.end();
  }
}

const database = { query };

export default database;
