import * as utilisateurService from "../services/utilisateurService.js";

export const ProfilController = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "L'identifiant de l'utilisateur doit être un nombre",
      });
    }
    if (req.utilisateur.id !== id) {
      return res.status(403).json({
        success: false,
        message: "Vous n'êtes pas autorisé à accéder à ce profil",
      });
    }

    const utilisateur = await utilisateurService.UtilisateurService(id);
    return res.status(200).json({
      success: true,
      data: utilisateur,
    });
  } catch (error) {
    console.error("Erreur à la base de données:", error);
    const statusCode = error.status || 500;
    return res.status(statusCode).json({
      success: false,
      message:
        error.message || "Erreur lors de la récupération des utilisateurs",
    });
  }
};

export const modifierProfilController = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Vous n'êtes pas autorisé à accéder à ce profil",
      });
    }

    if (req.utilisateur.id !== id) {
      return res.status(403).json({
        success: false,
        message: "Vous n'êtes pas autorisé à modifier ce profil",
      });
    }

    const nom = typeof req.body.nom === "string" ? req.body.nom.trim() : "";
    const prenom =
      typeof req.body.prenom === "string" ? req.body.prenom.trim() : "";
    const pseudo =
      typeof req.body.pseudo === "string" ? req.body.pseudo.trim() : "";
    const image_profil =
      typeof req.body.image_profil === "string"
        ? req.body.image_profil.trim()
        : req.body.image_profil || null;

    if (nom.length < 2 || prenom.length < 2 || pseudo.length < 3) {
      return res.status(422).json({
        success: false,
        message:
          "Les champs nom, prénom et pseudo doivent contenir au moins 2 caractères",
      });
    }

    const modifierUtilisateur =
      await utilisateurService.modifierUtilisateurService(
        id,
        nom,
        prenom,
        pseudo,
        image_profil
      );
    return res.status(200).json({
      success: true,
      message: "Profil mis à jour avec succès",
      data: modifierUtilisateur,
    });
  } catch (error) {
    console.error("Erreur à la base de données:", error);
    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "Ce pseudo ou cet email est déjà utilisé",
      });
    }
    const statusCode = error.status || 500;
    return res.status(statusCode).json({
      success: false,
      message: error.message || "Erreur lors de la mise à jour du profil",
    });
  }
};
