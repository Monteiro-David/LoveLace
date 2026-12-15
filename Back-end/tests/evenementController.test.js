import { jest, describe, test, expect, beforeEach } from "@jest/globals";

// On crée les fonctions simulées des services
const mockListerEvenementsUtilisateur = jest.fn();
const mockCreerEvenementService = jest.fn();
const mockRecupererEvenementParId = jest.fn();
const mockModifierEvenementService = jest.fn();
const mockSupprimerEvenementService = jest.fn();
const mockListerPropositionsParEvenementService = jest.fn();
const mockCreerPropositionService = jest.fn();
const mockVoterPourPropositionService = jest.fn();
const mockDefinirChoixFinalService = jest.fn();

// On demande à Jest de remplacer les vrais services par nos fonctions simulées
jest.unstable_mockModule("../src/services/evenementService.js", () => ({
  listerEvenementsUtilisateur: mockListerEvenementsUtilisateur,
  creerEvenementService: mockCreerEvenementService,
  recupererEvenementParId: mockRecupererEvenementParId,
  modifierEvenementService: mockModifierEvenementService,
  supprimerEvenementService: mockSupprimerEvenementService,
  listerPropositionsParEvenementService:
    mockListerPropositionsParEvenementService,
  creerPropositionService: mockCreerPropositionService,
  voterPourPropositionService: mockVoterPourPropositionService,
  definirChoixFinalService: mockDefinirChoixFinalService,
}));

// On importe le contrôleur après avoir déclaré les fonctions simulées
const evenementController =
  await import("../src/controllers/evenementController.js");

// On crée une fausse réponse du serveur pour éviter de répéter le code
const creerRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

// On regroupe les tests du contrôleur des événements
describe("Contrôleurs des événements (100% Jest)", () => {
  // On réinitialise les fonctions simulées avant chaque test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // TEST 1 : Récupérer la liste des événements
  test("getEvenements retourne 200 avec la liste des événements", async () => {
    const req = { utilisateur: { id: 1 } };
    const res = creerRes();

    const evenements = [
      { id: 1, titre: "Soirée cinéma" },
      { id: 2, titre: "Anniversaire" },
    ];

    mockListerEvenementsUtilisateur.mockResolvedValue(evenements);

    await evenementController.getEvenements(req, res);

    expect(mockListerEvenementsUtilisateur).toHaveBeenCalledWith(1);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(evenements);
  });

  // TEST 2 : Créer un événement
  test("postEvenement retourne 201 quand l'événement est créé", async () => {
    const req = {
      utilisateur: { id: 1 },
      body: {
        titre: "Soirée cinéma",
        date: "2026-12-15",
        lieu: "Paris",
        description: "Une soirée entre amis",
        categorie: "Loisirs",
        groupe_id: 1,
      },
    };

    const res = creerRes();

    const evenementCree = {
      id: 1,
      titre: "Soirée cinéma",
      date: "2026-12-15",
      lieu: "Paris",
      description: "Une soirée entre amis",
      categorie: "Loisirs",
      utilisateur_id: 1,
      groupe_id: 1,
    };

    mockCreerEvenementService.mockResolvedValue(evenementCree);

    await evenementController.postEvenement(req, res);

    expect(mockCreerEvenementService).toHaveBeenCalledWith(
      "Soirée cinéma",
      "2026-12-15",
      "Paris",
      "Une soirée entre amis",
      "Loisirs",
      1,
      1
    );

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(evenementCree);
  });

  // TEST 3 : Récupérer un événement par son identifiant
  test("getEvenementParId retourne 200 avec le détail de l'événement", async () => {
    const req = { params: { id_evenement: "1" } };
    const res = creerRes();

    const evenement = {
      id: 1,
      titre: "Soirée cinéma",
      date: "2026-12-15",
      lieu: "Paris",
    };

    mockRecupererEvenementParId.mockResolvedValue(evenement);

    await evenementController.getEvenementParId(req, res);

    expect(mockRecupererEvenementParId).toHaveBeenCalledWith("1");
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(evenement);
  });

  // TEST 4 : Modifier un événement
  test("putEvenement retourne 200 après modification", async () => {
    const req = {
      utilisateur: { id: 1 },
      params: { id_evenement: "1" },
      body: {
        date: "2026-12-20",
        lieu: "Lyon",
        status_final: "validé",
      },
    };

    const res = creerRes();
    const next = jest.fn();

    const evenementModifie = {
      id: 1,
      titre: "Soirée cinéma",
      date: "2026-12-20",
      lieu: "Lyon",
      status_final: "validé",
    };

    mockModifierEvenementService.mockResolvedValue(evenementModifie);

    await evenementController.putEvenement(req, res, next);

    expect(mockModifierEvenementService).toHaveBeenCalledWith(
      "1",
      "2026-12-20",
      "Lyon",
      "validé",
      1
    );

    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(evenementModifie);
  });

  // TEST 5 : Supprimer un événement
  test("deleteEvenement retourne 200 après suppression", async () => {
    const req = {
      utilisateur: { id: 1 },
      params: { id_evenement: "1" },
    };

    const res = creerRes();
    const next = jest.fn();

    const evenementSupprime = { id: 1 };

    mockSupprimerEvenementService.mockResolvedValue(evenementSupprime);

    await evenementController.deleteEvenement(req, res, next);

    expect(mockSupprimerEvenementService).toHaveBeenCalledWith("1", 1);
    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(200);

    expect(res.json).toHaveBeenCalledWith({
      message: "Événement supprimé avec succès",
      id: 1,
    });
  });
});
