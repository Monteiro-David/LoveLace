import { pool } from "../config/env.js";

const colonnesLectureUtilisateur =
  "id, nom, prenom, pseudo, image_profil, date_creation";

export const UtilisateurParId = async (id) => {
  const result = await pool.query(
    `SELECT ${colonnesLectureUtilisateur} 
        FROM utilisateur
        WHERE id = $1`,
    [id]
  );
  return result.rows[0];
};

export const modifierUtilisateurParId = async (
  id,
  nom,
  prenom,
  pseudo,
  image_profil
) => {
  const query = `UPDATE utilisateur
            SET  nom = $1, prenom = $2, pseudo = $3, image_profil = $4
            WHERE id = $5
            RETURNING ${colonnesLectureUtilisateur}
            `;

  const values = [nom, prenom, pseudo, image_profil || null, id];
  const result = await pool.query(query, values);
  return result.rows[0];
};
