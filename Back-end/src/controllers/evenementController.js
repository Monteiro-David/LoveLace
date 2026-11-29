import {
  listerEvenementsUtilisateur,
  creerEvenementService,
  recupererEvenementParId,
  modifierEvenementService,
  supprimerEvenementService,
  listerPropositionsParEvenementService,
  creerPropositionService,
  voterPourPropositionService,
  definirChoixFinalService,
} from "../services/evenementService.js";

export const getEvenements = async (req, res) => {
  try {
    const idUtilisateur = req.utilisateur.id;

    const evenements = await listerEvenementsUtilisateur(idUtilisateur);

    return res.status(200).json(evenements);
  } catch (error) {
    console.error("Erreur lors de la récupération des événements :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération des événements",
    });
  }
};

export const postEvenement = async (req, res) => {
  try {
    const { titre, date, lieu, description, categorie, groupe_id } = req.body;

    const utilisateur_id = req.utilisateur.id;

    const evenement = await creerEvenementService(
      titre,
      date,
      lieu,
      description,
      categorie,
      utilisateur_id,
      groupe_id,
    );

    return res.status(201).json(evenement);
  } catch (error) {
    console.error("Erreur lors de la création de l'événement :", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors de la création de l'événement",
    });
  }
};

export const getEvenementParId = async (req, res) => {
  try {
    const idEvenement = req.params.id_evenement;

    const evenement = await recupererEvenementParId(idEvenement);

    if (!evenement) {
      return res.status(404).json({
        message: "Événement introuvable",
      });
    }

    return res.status(200).json(evenement);
  } catch (error) {
    console.error("Erreur lors de la récupération de l'événement :", error);

    return res.status(500).json({
      message: "Erreur lors de la récupération de l'événement",
    });
  }
};

export const putEvenement = async (req, res) => {
  try {
    const idEvenement = req.params.id_evenement;
    const { date, lieu, status_final } = req.body;

    const evenement = await modifierEvenementService(
      idEvenement,
      date,
      lieu,
      status_final,
    );

    if (!evenement) {
      return res.status(404).json({
        message: "Événement introuvable",
      });
    }

    return res.status(200).json(evenement);
  } catch (error) {
    console.error("Erreur lors de la modification de l'événement :", error);

    return res.status(500).json({
      message: "Erreur lors de la modification de l'événement",
    });
  }
};

export const deleteEvenement = async (req, res) => {
  try {
    const idEvenement = req.params.id_evenement;

    const evenement = await supprimerEvenementService(idEvenement);

    if (!evenement) {
      return res.status(404).json({
        message: "Événement introuvable",
      });
    }

    return res.status(200).json({
      message: "Événement supprimé avec succès",
      id: evenement.id,
    });
  } catch (error) {
    console.error("Erreur lors de la suppression de l'événement :", error);

    return res.status(500).json({
      message: "Erreur lors de la suppression de l'événement",
    });
  }
};

export const getPropositionsEvenement = async (req, res) => {
  try {
    const propositions = await listerPropositionsParEvenementService(
      req.params.id_evenement,
    );

    return res.status(200).json(propositions);
  } catch (error) {
    console.error("Erreur lors de la récupération des propositions :", error);
    return res.status(error.status || 500).json({
      message: error.message,
    });
  }
};

export const postPropositionEvenement = async (req, res) => {
  try {
    const { type, valeur } = req.body;

    const proposition = await creerPropositionService(
      req.params.id_evenement,
      type,
      valeur,
    );

    return res.status(201).json(proposition);
  } catch (error) {
    console.error("Erreur lors de la création de la proposition :", error);
    return res.status(error.status || 500).json({
      message: error.message,
    });
  }
};

export const postVoteProposition = async (req, res) => {
  try {
    const proposition = await voterPourPropositionService(
      req.params.id_proposition,
    );

    return res.status(200).json(proposition);
  } catch (error) {
    console.error("Erreur lors du vote :", error);
    return res.status(error.status || 500).json({
      message: error.message,
    });
  }
};

export const postChoixFinal = async (req, res) => {
  try {
    const evenement = await definirChoixFinalService(
      req.params.id_evenement,
      req.body.status_final,
    );

    return res.status(200).json(evenement);
  } catch (error) {
    console.error("Erreur lors de la validation du choix final :", error);
    return res.status(error.status || 500).json({
      message: error.message,
    });
  }
};
