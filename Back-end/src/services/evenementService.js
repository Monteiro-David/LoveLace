import * as evenementModel from "../models/evenementModel.js";
import { ErreurHttp } from "../erreurs.js";

export const listerEvenementsUtilisateur = async (idUtilisateur) => {
  if (!Number.isInteger(Number(idUtilisateur)) || Number(idUtilisateur) <= 0) {
    throw new ErreurHttp(400, "L'ID de l'utilisateur est invalide");
  }

  const evenements =
    await evenementModel.getEvenementsParUtilisateur(idUtilisateur);

  return evenements;
};

export const creerEvenementService = async (
  titre,
  date,
  lieu,
  description,
  categorie,
  utilisateur_id,
  groupe_id
) => {
  if (
    typeof titre !== "string" ||
    !titre.trim() ||
    titre.trim().length > 100 ||
    typeof date !== "string" ||
    Number.isNaN(Date.parse(date)) ||
    typeof lieu !== "string" ||
    !lieu.trim() ||
    typeof description !== "string" ||
    !description.trim() ||
    typeof categorie !== "string" ||
    !categorie.trim() ||
    !Number.isInteger(Number(utilisateur_id)) ||
    Number(utilisateur_id) <= 0 ||
    !Number.isInteger(Number(groupe_id)) ||
    Number(groupe_id) <= 0
  ) {
    throw new ErreurHttp(400, "Les données de l'événement sont invalides");
  }

  if (new Date(date) < new Date()) {
    throw new ErreurHttp(
      400,
      "La date de l'événement ne peut pas être dans le passé"
    );
  }

  const evenement = await evenementModel.creerEvenement(
    titre.trim(),
    date,
    lieu.trim(),
    description.trim(),
    categorie.trim(),
    utilisateur_id,
    groupe_id
  );

  return evenement;
};

export const recupererEvenementParId = async (idEvenement) => {
  if (
    !idEvenement ||
    !Number.isInteger(Number(idEvenement)) ||
    Number(idEvenement) <= 0
  ) {
    throw new ErreurHttp(400, "L'ID de l'événement est invalide");
  }

  const evenement = await evenementModel.getEvenementParId(idEvenement);

  if (!evenement) {
    throw new ErreurHttp(404, "Événement non trouvé");
  }

  return evenement;
};

export const modifierEvenementService = async (
  idEvenement,
  date,
  lieu,
  status_final,
  utilisateurId
) => {
  if (
    !Number.isInteger(Number(idEvenement)) ||
    Number(idEvenement) <= 0 ||
    !Number.isInteger(Number(utilisateurId)) ||
    Number(utilisateurId) <= 0
  ) {
    throw new ErreurHttp(
      400,
      "L'identifiant de l'événement ou de l'utilisateur est invalide"
    );
  }

  const evenementExistant = await evenementModel.getEvenementParId(idEvenement);

  if (!evenementExistant) {
    throw new ErreurHttp(404, "Événement non trouvé");
  }

  if (Number(evenementExistant.utilisateur_id) !== Number(utilisateurId)) {
    throw new ErreurHttp(
      403,
      "Vous n'êtes pas autorisé à modifier cet événement"
    );
  }

  const dateAUtiliser =
    date !== undefined && date !== null && date !== ""
      ? date
      : evenementExistant.date;

  const lieuAUtiliser =
    lieu !== undefined && lieu !== null && lieu !== ""
      ? lieu
      : evenementExistant.lieu;

  const statutAUtiliser =
    status_final !== undefined && status_final !== null && status_final !== ""
      ? status_final
      : evenementExistant.status_final;

  if (
    Number.isNaN(new Date(dateAUtiliser).getTime()) ||
    new Date(dateAUtiliser) < new Date()
  ) {
    throw new ErreurHttp(
      400,
      "La date de l'événement est invalide ou dans le passé"
    );
  }

  if (typeof lieuAUtiliser !== "string" || !lieuAUtiliser.trim()) {
    throw new ErreurHttp(400, "Le lieu de l'événement est invalide");
  }

  if (!["confirmé", "annulé", "en attente"].includes(statutAUtiliser)) {
    throw new ErreurHttp(400, "Le statut de l'événement est invalide");
  }

  return await evenementModel.modifierEvenement(
    idEvenement,
    dateAUtiliser,
    lieuAUtiliser.trim(),
    statutAUtiliser,
    utilisateurId
  );
};

export const supprimerEvenementService = async (idEvenement, utilisateurId) => {
  if (
    !Number.isInteger(Number(idEvenement)) ||
    Number(idEvenement) <= 0 ||
    !Number.isInteger(Number(utilisateurId)) ||
    Number(utilisateurId) <= 0
  ) {
    throw new ErreurHttp(
      400,
      "L'identifiant de l'événement ou de l'utilisateur est invalide"
    );
  }

  const evenementExistant = await evenementModel.getEvenementParId(idEvenement);

  if (!evenementExistant) {
    throw new ErreurHttp(404, "Événement non trouvé");
  }

  if (Number(evenementExistant.utilisateur_id) !== Number(utilisateurId)) {
    throw new ErreurHttp(
      403,
      "Vous n'êtes pas autorisé à supprimer cet événement"
    );
  }

  return await evenementModel.supprimerEvenement(idEvenement, utilisateurId);
};

export const listerPropositionsParEvenementService = async (idEvenement) => {
  if (
    !idEvenement ||
    !Number.isInteger(Number(idEvenement)) ||
    Number(idEvenement) <= 0
  ) {
    throw new ErreurHttp(400, "L'identifiant de l'événement est invalide");
  }

  const evenement = await evenementModel.getEvenementParId(idEvenement);

  if (!evenement) {
    throw new ErreurHttp(404, "Événement introuvable");
  }

  return await evenementModel.getPropositionsParEvenement(idEvenement);
};

export const creerPropositionService = async (idEvenement, type, valeur) => {
  if (
    !Number.isInteger(Number(idEvenement)) ||
    Number(idEvenement) <= 0 ||
    !["date", "lieu"].includes(type) ||
    typeof valeur !== "string" ||
    !valeur.trim()
  ) {
    throw new ErreurHttp(400, "Les données de la proposition sont invalides");
  }

  const evenement = await evenementModel.getEvenementParId(idEvenement);

  if (!evenement) {
    throw new ErreurHttp(404, "Événement introuvable");
  }

  return await evenementModel.creerProposition(
    idEvenement,
    type,
    valeur.trim()
  );
};

export const voterPourPropositionService = async (idProposition) => {
  if (!Number.isInteger(Number(idProposition)) || Number(idProposition) <= 0) {
    throw new ErreurHttp(400, "L'identifiant de la proposition est invalide");
  }

  const proposition = await evenementModel.voterPourProposition(idProposition);

  if (!proposition) {
    throw new ErreurHttp(404, "Proposition introuvable");
  }

  return proposition;
};

export const definirChoixFinalService = async (idEvenement, statusFinal) => {
  const statutsAutorises = ["confirmé", "annulé"];

  if (
    !Number.isInteger(Number(idEvenement)) ||
    Number(idEvenement) <= 0 ||
    !statutsAutorises.includes(statusFinal)
  ) {
    throw new ErreurHttp(
      400,
      "Un identifiant d'événement valide et un statut confirmé ou annulé sont requis"
    );
  }

  const evenement = await evenementModel.definirChoixFinal(
    idEvenement,
    statusFinal
  );

  if (!evenement) {
    throw new ErreurHttp(404, "Événement introuvable");
  }

  return evenement;
};
