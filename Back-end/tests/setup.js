import dotenv from "dotenv";

dotenv.config({ path: new URL("../.env", import.meta.url) });
import { beforeEach, afterAll } from "@jest/globals";

// On indique à Jest d'utiliser la base de test
process.env.DB_HOST = "127.0.0.1";
process.env.DB_PORT = "5438";
process.env.DB_NAME = "Lovelace_test";

// On importe la connexion après avoir défini les paramètres
const { pool } = await import("../src/config/db.js");

// Avant chaque test, on vide les tables de test
beforeEach(async () => {
  await pool.query(`
    TRUNCATE TABLE utilisateur, groupe
    RESTART IDENTITY CASCADE
  `);
});

// Après tous les tests, on ferme la connexion PostgreSQL
afterAll(async () => {
  await pool.end();
});