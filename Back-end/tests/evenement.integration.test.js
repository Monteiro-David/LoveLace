
import { describe, it, expect, beforeEach } from "@jest/globals";
import request from "supertest";
import app from "../src/index.js";
import jwt from "jsonwebtoken";
import { pool } from "../src/config/db.js";

describe("Tests d'intégration des événements", () => {
  let utilisateurId;
  let groupeId;
  let token;

  // Préparation des données avant chaque test
  beforeEach(async () => {
    // Création d'un utilisateur de test
    const utilisateur = await pool.query(`
      INSERT INTO utilisateur (nom, prenom, email, pseudo, mot_de_passe)
      VALUES ('Test', 'Elisa', 'test@test.fr', 'testuser', 'motdepasse')
      RETURNING id
    `);

    utilisateurId = utilisateur.rows[0].id;

    // Création d'un groupe de test
    const groupe = await pool.query(`
      INSERT INTO groupe (titre, description)
      VALUES ('Groupe de test', 'Groupe pour les tests')
      RETURNING id
    `);

    groupeId = groupe.rows[0].id;

    // Création du jeton de connexion
    token = jwt.sign(
      {
        id: utilisateurId,
        pseudo: "testuser",
        email: "test@test.fr",
      },
      process.env.JWT_SECRET
    );
  });

  // Test 1 : refuser une requête sans connexion
  it("refuse une requête sans connexion", async () => {
    const res = await request(app).get("/api/evenements");

    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Connexion requise");
  });

  // Test 2 : créer un événement
  it("crée un événement dans la base de données", async () => {
    const res = await request(app)
      .post("/api/evenements")
      .set("Cookie", `token=${token}`)
      .send({
        titre: "Soirée test",
        date: "2027-06-15T18:00:00",
        lieu: "Paris",
        description: "Événement créé pour le test",
        categorie: "Soirée",
        groupe_id: groupeId,
      });

    expect(res.status).toBe(201);
    expect(res.body.titre).toBe("Soirée test");

    const resultat = await pool.query(
      "SELECT * FROM evenement WHERE id = $1",
      [res.body.id]
    );

    expect(resultat.rows).toHaveLength(1);
  });

  // Test 3 : récupérer la liste des événements
  it("récupère la liste des événements", async () => {
    await pool.query(
      `INSERT INTO evenement
      (titre, date, lieu, description, categorie, utilisateur_id, groupe_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        "Soirée test",
        "2027-06-15T18:00:00",
        "Paris",
        "Événement de test",
        "Soirée",
        utilisateurId,
        groupeId,
      ]
    );

    const res = await request(app)
      .get("/api/evenements")
      .set("Cookie", `token=${token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });


  // Test 4 : récupérer un événement par son ID
  it("récupère un événement par son ID", async () => {
    const evenement = await pool.query(
      `INSERT INTO evenement
      (titre, date, lieu, description, categorie, utilisateur_id, groupe_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id`,
      [
        "Anniversaire",
        "2027-06-15T18:00:00",
        "Paris",
        "Anniversaire de test",
        "Soirée",
        utilisateurId,
        groupeId,
      ]
    );

    const id = evenement.rows[0].id;

    const res = await request(app)
      .get(`/api/evenements/${id}`)
      .set("Cookie", `token=${token}`);

    expect(res.status).toBe(200);
    expect(res.body.titre).toBe("Anniversaire");
  });

  // Test 5 : modifier un événement
it("modifie un événement dans la base de données", async () => {
  const evenement = await pool.query(
    `INSERT INTO evenement
    (titre, date, lieu, description, categorie, utilisateur_id, groupe_id)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING id`,
    [
      "Soirée test",
      "2027-06-15T18:00:00",
      "Paris",
      "Événement de test",
      "Soirée",
      utilisateurId,
      groupeId,
    ]
  );

  const id = evenement.rows[0].id;

  const res = await request(app)
    .put(`/api/evenements/${id}`)
    .set("Cookie", `token=${token}`)
    .send({
      date: "2027-06-20",
      lieu: "Lyon",
      status_final: "confirmé",
    });

  expect(res.status).toBe(200);

  const resultat = await pool.query(
    "SELECT * FROM evenement WHERE id = $1",
    [id]
  );

  expect(resultat.rows[0].lieu).toBe("Lyon");
});


// Test 6 : supprimer un événement
it("supprime un événement de la base de données", async () => {
  const evenement = await pool.query(
    `INSERT INTO evenement
    (titre, date, lieu, description, categorie, utilisateur_id, groupe_id)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING id`,
    [
      "Soirée test",
      "2027-06-15T18:00:00",
      "Paris",
      "Événement de test",
      "Soirée",
      utilisateurId,
      groupeId,
    ]
  );

  const id = evenement.rows[0].id;

  const res = await request(app)
    .delete(`/api/evenements/${id}`)
    .set("Cookie", `token=${token}`);

  expect(res.status).toBe(200);
  expect(res.body.message).toBe("Événement supprimé avec succès");

  const resultat = await pool.query(
    "SELECT * FROM evenement WHERE id = $1",
    [id]
  );

  expect(resultat.rows).toHaveLength(0);
});


});
