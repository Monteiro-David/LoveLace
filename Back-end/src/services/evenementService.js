import * as evenementModel from "../models/evenementModel.js";
import { ErreurHttp } from "../erreurs.js";

export const listerEvenementsUtilisateur = async (idUtilisateur) => {
  if (!idUtilisateur) {
    throw new ErreurHttp(400, "L'ID de l'utilisateur est requis");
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
    !titre ||
    !date ||
    !lieu ||
    !description ||
    !categorie ||
    !utilisateur_id ||
    !groupe_id
  ) {
    throw new ErreurHttp(400, "Tous les champs sont requis");
  }
  if (new Date(date) < new Date()) {
    throw new ErreurHttp(
      400,
      "La date de l'événement ne peut pas être dans le passé"
    );
  }
  const evenement = await evenementModel.creerEvenement(
    titre,
    date,
    lieu,
    description,
    categorie,
    utilisateur_id,
    groupe_id
  );
  return evenement;
};

export const recupererEvenementParId = async (idEvenement) => {
  if (!idEvenement) {
    throw new ErreurHttp(400, "L'ID de l'événement est requis");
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
  if (!idEvenement || !utilisateurId) {
    throw new ErreurHttp(
      400,
      "L'ID de l'événement et de l'utilisateur sont requis"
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

  if (new Date(dateAUtiliser) < new Date()) {
    throw new ErreurHttp(
      400,
      "La date de l'événement ne peut pas être dans le passé"
    );
  }

  return await evenementModel.modifierEvenement(
    idEvenement,
    dateAUtiliser,
    lieuAUtiliser,
    statutAUtiliser,
    utilisateurId
  );
};

export const supprimerEvenementService = async (idEvenement, utilisateurId) => {
  if (!idEvenement || !utilisateurId) {
    throw new ErreurHttp(
      400,
      "L'ID de l'événement et de l'utilisateur sont requis"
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
  if (!idEvenement) {
    throw new ErreurHttp(400, "L'identifiant de l'événement est requis");
  }

  const evenement = await evenementModel.getEvenementParId(idEvenement);

  if (!evenement) {
    throw new ErreurHttp(404, "Événement introuvable");
  }

  return await evenementModel.getPropositionsParEvenement(idEvenement);
};

export const creerPropositionService = async (idEvenement, type, valeur) => {
  if (!idEvenement || !["date", "lieu"].includes(type) || !valeur) {
    throw new ErreurHttp(
      400,
      "Un événement, un type (date ou lieu) et une valeur sont requis"
    );
  }

  const evenement = await evenementModel.getEvenementParId(idEvenement);

  if (!evenement) {
    throw new ErreurHttp(404, "Événement introuvable");
  }

  return await evenementModel.creerProposition(idEvenement, type, valeur);
};

export const voterPourPropositionService = async (idProposition) => {
  if (!idProposition) {
    throw new ErreurHttp(400, "L'identifiant de la proposition est requis");
  }

  const proposition = await evenementModel.voterPourProposition(idProposition);

  if (!proposition) {
    throw new ErreurHttp(404, "Proposition introuvable");
  }

  return proposition;
};

export const definirChoixFinalService = async (idEvenement, statusFinal) => {
  const statutsAutorises = ["confirmé", "annulé"];

  if (!idEvenement || !statutsAutorises.includes(statusFinal)) {
    throw new ErreurHttp(
      400,
      "Un identifiant d'événement et un statut confirmé ou annulé sont requis"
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
