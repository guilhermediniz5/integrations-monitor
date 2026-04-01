import pkg from "pg";

const { Pool } = pkg;

export const dbConnection = new Pool({
  connectionString: process.env.DATABASE_URL,
});