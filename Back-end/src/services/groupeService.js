import * as groupeModel from "../models/groupeModels.js";
import { ErreurHttp } from "../erreurs.js";

export const ListeGroupeService = async (utilisateur_id) => {
  if (!utilisateur_id) {
    const error = new ErreurHttp("L'identifiant de l'utilisateur est requis");
    error.status = 400;
    throw error;
  }
  const listeGroupe = await groupeModel.ListeGroupeParId(utilisateur_id);
  return listeGroupe;
};

export const CreerGroupeService = async (
  titre,
  description,
  utilisateur_id
) => {
  if (!titre || !utilisateur_id) {
    const error = new ErreurHttp("Tous les champs sont requis");
    error.status = 400;
    throw error;
  }

  const nouveauGroupe = await groupeModel.CreerGroupeParId(
    titre,
    description,
    utilisateur_id
  );
  return nouveauGroupe;
};

export const DetailGroupeService = async (groupe_id) => {
  const detailGroupe = await groupeModel.DetailGroupeParId(groupe_id);
  if (!detailGroupe) {
    const error = new ErreurHttp("Groupe non trouvé");
    error.status = 404;
    throw error;
  }
  return detailGroupe;
};

export const ModifierGroupeService = async (groupe_id, titre, description) => {
  if (!titre) {
    const error = new ErreurHttp("Le titre est requis");
    error.status = 400;
    throw error;
  }
  const groupeModifier = await groupeModel.ModifierGroupeParId(
    groupe_id,
    titre,
    description
  );
  if (!groupeModifier) {
    const error = new ErreurHttp("Groupe non trouvé");
    error.status = 404;
    throw error;
  }

  return groupeModifier;
};

export const SupprimerGroupeService = async (groupe_id) => {
  const groupeSupprimer = await groupeModel.SupprimerGroupeParId(groupe_id);
  if (!groupeSupprimer) {
    const error = new ErreurHttp("Groupe non trouvé");
    error.status = 404;
    throw error;
  }
  return groupeSupprimer;
};

export const ListeMembreService = async (groupe_id) => {
  const membres = await groupeModel.ListeMembreParId(groupe_id);
  if (!membres || membres.length === 0) {
    const error = new ErreurHttp("Aucun membre trouvé pour ce groupe");
    error.status = 404;
    throw error;
  }
  if (!membres.some((membre) => membre.role === "admin")) {
    const error = new ErreurHttp("Aucun administrateur trouvé pour ce groupe");
    error.status = 404;
    throw error;
  }
  return membres;
};

export const InviteMembreService = async (groupe_id, utilisateur_id) => {
  if (!utilisateur_id) {
    const error = new ErreurHttp("L'identifiant de l'utilisateur est requis");
    error.status = 400;
    throw error;
  }

  if (!groupe_id) {
    const error = new ErreurHttp("L'identifiant du groupe est requis");
    error.status = 400;
    throw error;
  }

  try {
    const invitation = await groupeModel.InviteMembreParId(
      utilisateur_id,
      groupe_id
    );
    return invitation;
  } catch (error) {
    if (error.code === "23505") {
      const dejaMembre = new ErreurHttp(
        "Cet utilisateur est déjà membre de ce groupe"
      );
      dejaMembre.status = 409;
      throw dejaMembre;
    }
    throw error;
  }
};

export const ModifierRoleMembreService = async (
  groupe_id,
  utilisateur_id,
  role
) => {
  if (!role || !["admin", "membre"].includes(role)) {
    const error = new ErreurHttp(
      "Rôle invalide. Les rôles valides sont 'admin' et 'membre'."
    );
    error.status = 400;
    throw error;
  }
  const roleMembre = await groupeModel.ModifierRoleMembreParId(
    groupe_id,
    utilisateur_id,
    role
  );
  if (!roleMembre) {
    const error = new ErreurHttp("Association groupe-utilisateur non trouvée");
    error.status = 404;
    throw error;
  }
  return roleMembre;
};

export const QuitterGroupeService = async (groupe_id, utilisateur_id) => {
  if (!groupe_id) {
    const error = new ErreurHttp("L'identifiant du groupe est requis");
    error.status = 400;
    throw error;
  }
  if (!utilisateur_id) {
    const error = new ErreurHttp("L'identifiant de l'utilisateur est requis");
    error.status = 400;
    throw error;
  }
  const listeMembres = await groupeModel.RoleMembreParId(
    groupe_id,
    utilisateur_id
  );
  const cible = listeMembres.find(
    (m) => Number(m.utilisateur_id) === Number(utilisateur_id)
  );
  if (!cible) {
    const error = new ErreurHttp("Membre non trouvé dans le groupe");
    error.status = 404;
    throw error;
  }
  if (cible.role === "admin") {
    const nbAdmin = listeMembres.filter((m) => m.role === "admin").length;
    if (nbAdmin <= 1) {
      const error = new ErreurHttp(
        "Un administrateur ne peut pas quitter le groupe"
      );
      error.status = 403;
      throw error;
    }
  }
  const supprime = await groupeModel.QuitterGroupeParId(
    groupe_id,
    utilisateur_id
  );
  if (!supprime) {
    const error = new ErreurHttp("Membre non trouvé dans le groupe");
    error.status = 404;
    throw error;
  }
  return supprime;
};
