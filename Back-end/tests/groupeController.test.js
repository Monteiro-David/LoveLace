import { jest } from "@jest/globals";

const mockListeGroupeService = jest.fn();
const mockCreerGroupeService = jest.fn();
const mockDetailGroupeService = jest.fn();
const mockModifierGroupeService = jest.fn();
const mockSupprimerGroupeService = jest.fn();
const mockListeMembreService = jest.fn();
const mockInviteMembreService = jest.fn();
const mockModifierRoleMembreService = jest.fn();
const mockQuitterGroupeService = jest.fn();

jest.unstable_mockModule("../src/services/groupeService.js", () => ({
  ListeGroupeService: mockListeGroupeService,
  CreerGroupeService: mockCreerGroupeService,
  DetailGroupeService: mockDetailGroupeService,
  ModifierGroupeService: mockModifierGroupeService,
  SupprimerGroupeService: mockSupprimerGroupeService,
  ListeMembreService: mockListeMembreService,
  InviteMembreService: mockInviteMembreService,
  ModifierRoleMembreService: mockModifierRoleMembreService,
  QuitterGroupeService: mockQuitterGroupeService,
}));

const groupeController = await import("../src/controllers/groupeController.js");

const creerRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe("Contrôleurs des routes groupes (100% Jest)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("ListeGroupeController retourne 200 avec la liste des groupes", async () => {
    const req = { utilisateur: { id: 1 } };
    const res = creerRes();
    const groupes = [{ id: 10, titre: "Week-end" }];
    mockListeGroupeService.mockResolvedValue(groupes);

    await groupeController.ListeGroupeController(req, res);

    expect(mockListeGroupeService).toHaveBeenCalledWith(1);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ success: true, data: groupes });
  });

  it("ListeGroupeController retourne 500 en cas d'erreur inattendue", async () => {
    const req = { utilisateur: { id: 1 } };
    const res = creerRes();
    mockListeGroupeService.mockRejectedValue(new Error("Connexion perdue"));

    await groupeController.ListeGroupeController(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Connexion perdue",
    });
  });

  it("CreerGroupeController retourne 201 quand le groupe est créé", async () => {
    const req = {
      utilisateur: { id: 1 },
      body: { titre: "Soirée", description: "Chez moi" },
    };
    const res = creerRes();
    const nouveauGroupe = { id: 2, titre: "Soirée", description: "Chez moi" };
    mockCreerGroupeService.mockResolvedValue(nouveauGroupe);

    await groupeController.CreerGroupeController(req, res);

    expect(mockCreerGroupeService).toHaveBeenCalledWith(
      "Soirée",
      "Chez moi",
      1
    );
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message:
        "Groupe créé avec succès et créateur ajouté comme admin avec succès",
      data: nouveauGroupe,
    });
  });

  it("CreerGroupeController propage le statut d'erreur du service (ex: 400)", async () => {
    const req = { utilisateur: { id: 1 }, body: { description: "Sans titre" } };
    const res = creerRes();
    const err = new Error("Tous les champs sont requis");
    err.status = 400;
    mockCreerGroupeService.mockRejectedValue(err);

    await groupeController.CreerGroupeController(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Tous les champs sont requis",
    });
  });

  it("DetailGroupeController retourne 200 avec le détail du groupe", async () => {
    const req = { params: { groupe_id: "3" } };
    const res = creerRes();
    const detail = { id: 3, titre: "Projet" };
    mockDetailGroupeService.mockResolvedValue(detail);

    await groupeController.DetailGroupeController(req, res);

    expect(mockDetailGroupeService).toHaveBeenCalledWith("3");
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ success: true, data: detail });
  });

  it("DetailGroupeController retourne 404 si le groupe n'existe pas", async () => {
    const req = { params: { groupe_id: "999" } };
    const res = creerRes();
    const erreur = new Error("Groupe non trouvé");
    erreur.status = 404;
    mockDetailGroupeService.mockRejectedValue(erreur);

    await groupeController.DetailGroupeController(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Groupe non trouvé",
    });
  });

  it("ModifierGroupeController retourne 200 après modification", async () => {
    const req = {
      params: { groupe_id: "3" },
      body: { titre: "Nouveau nom", description: "Maj" },
    };
    const res = creerRes();
    const modifie = { id: 3, titre: "Nouveau nom", description: "Maj" };
    mockModifierGroupeService.mockResolvedValue(modifie);

    await groupeController.ModifierGroupeController(req, res);

    expect(mockModifierGroupeService).toHaveBeenCalledWith(
      "3",
      "Nouveau nom",
      "Maj"
    );
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: "Groupe modifié avec succès",
      data: modifie,
    });
  });

  it("SupprimerGroupeController retourne 200 après suppression", async () => {
    const req = { params: { groupe_id: "3" } };
    const res = creerRes();
    const supprime = { id: 3, titre: "Projet" };
    mockSupprimerGroupeService.mockResolvedValue(supprime);

    await groupeController.SupprimerGroupeController(req, res);

    expect(mockSupprimerGroupeService).toHaveBeenCalledWith("3");
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: "Groupe supprimé avec succès",
      data: supprime,
    });
  });

  it("ListeMembreController retourne 200 avec la liste des membres", async () => {
    const req = { params: { groupe_id: "3" } };
    const res = creerRes();
    const membres = [{ id: 1, role: "admin" }];
    mockListeMembreService.mockResolvedValue(membres);

    await groupeController.ListeMembreController(req, res);

    expect(mockListeMembreService).toHaveBeenCalledWith("3");
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ success: true, data: membres });
  });

  it("InviteMembreController retourne 201 quand l'invitation est envoyée", async () => {
    const req = { params: { groupe_id: "3" }, body: { utilisateur_id: 8 } };
    const res = creerRes();
    const invitation = { groupe_id: "3", utilisateur_id: 8, role: "membre" };
    mockInviteMembreService.mockResolvedValue(invitation);

    await groupeController.InviteMembreController(req, res);

    expect(mockInviteMembreService).toHaveBeenCalledWith("3", 8);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: "Invitation envoyée avec succès",
      data: invitation,
    });
  });

  it("InviteMembreController retourne 409 si l'utilisateur est déjà membre", async () => {
    const req = { params: { groupe_id: "2" }, body: { utilisateur_id: 8 } };
    const res = creerRes();
    const erreur = new Error("Cet utilisateur est déjà membre de ce groupe");
    erreur.status = 409;
    mockInviteMembreService.mockRejectedValue(erreur);

    await groupeController.InviteMembreController(req, res);

    expect(res.status).toHaveBeenCalledWith(409);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Cet utilisateur est déjà membre de ce groupe",
    });
  });

  it("ModifierroleController retourne 200 après mise à jour du rôle", async () => {
    const req = {
      params: { groupe_id: "3", utilisateur_id: "8" },
      body: { role: "admin" },
    };
    const res = creerRes();
    const membreMaj = { groupe_id: "3", utilisateur_id: "8", role: "admin" };
    mockModifierRoleMembreService.mockResolvedValue(membreMaj);

    await groupeController.ModifierroleController(req, res);

    expect(mockModifierRoleMembreService).toHaveBeenCalledWith(
      "3",
      "8",
      "admin"
    );
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: "Rôle de l'utilisateur mis à jour avec succès",
      data: membreMaj,
    });
  });

  it("QuitterGroupeController retourne 200 après retrait du membre", async () => {
    const req = { params: { groupe_id: "3", utilisateur_id: "8" } };
    const res = creerRes();
    const supprime = { groupe_id: "3", utilisateur_id: "8" };
    mockQuitterGroupeService.mockResolvedValue(supprime);

    await groupeController.QuitterGroupeController(req, res);

    expect(mockQuitterGroupeService).toHaveBeenCalledWith("3", "8");
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: "Membre supprimé du groupe avec succès",
      data: supprime,
    });
  });
});
