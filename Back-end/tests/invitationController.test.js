import { expect, jest } from "@jest/globals";

const mockCreerInvitationService = jest.fn();
const mockGetInvitationsParUtilisateurService = jest.fn();
const mockRepondreInvitationService = jest.fn();

jest.unstable_mockModule("../src/services/invitationService.js", () => ({
  creerInvitationService: mockCreerInvitationService,
  getInvitationsParUtilisateurService: mockGetInvitationsParUtilisateurService,
  repondreInvitationService: mockRepondreInvitationService,
}));

const { postInvitation, getInvitations, putReponseInvitation } =
  await import("../src/controllers/invitationController.js");

const createResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe("invitationController", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("postInvitation", () => {
    it("retourne 201 avec l'invitation créée", async () => {
      const invitation = { id: 1, statut: "en_attente" };

      mockCreerInvitationService.mockResolvedValue(invitation);

      const req = {
        params: { id_evenement: 10 },
        body: { utilisateur_id: 5 },
      };
      const res = createResponse();

      await postInvitation(req, res);

      expect(mockCreerInvitationService).toHaveBeenCalledWith(10, 5);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(invitation);
    });

    it("retourne le statut d'erreur du service", async () => {
      const error = { status: 404, message: "Événement introuvable" };

      mockCreerInvitationService.mockRejectedValue(error);

      const req = {
        params: { id_evenement: 10 },
        body: { utilisateur_id: 5 },
      };
      const res = createResponse();

      await postInvitation(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        message: "Événement introuvable",
      });
    });
  });

  describe("getInvitations", () => {
    it("retourne 200 avec la liste des invitations", async () => {
      const invitations = [{ id: 1 }, { id: 2 }];

      mockGetInvitationsParUtilisateurService.mockResolvedValue(invitations);

      const req = {
        utilisateur: { id: 5 },
      };
      const res = createResponse();

      await getInvitations(req, res);

      expect(mockGetInvitationsParUtilisateurService).toHaveBeenCalledWith(5);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(invitations);
    });

    it("retourne 500 en cas d'erreur serveur", async () => {
      const error = new Error("Erreur serveur");

      mockGetInvitationsParUtilisateurService.mockRejectedValue(error);

      const req = {
        utilisateur: { id: 5 },
      };
      const res = createResponse();

      await getInvitations(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        message: "Erreur serveur",
      });
    });
  });

  describe("putReponseInvitation", () => {
    it("retourne 200 avec l'invitation mise à jour", async () => {
      const invitation = { id: 12, statut: "acceptee" };

      mockRepondreInvitationService.mockResolvedValue(invitation);

      const req = {
        params: { id_invitation: 12 },
        body: { statut: "acceptee" },
        utilisateur: { id: 5 },
      };
      const res = createResponse();

      await putReponseInvitation(req, res);

      expect(mockRepondreInvitationService).toHaveBeenCalledWith(
        12,
        "acceptee",
        5,
      );
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(invitation);
    });

    it("retourne le statut d'erreur du service", async () => {
      const error = { status: 404, message: "Invitation introuvable" };

      mockRepondreInvitationService.mockRejectedValue(error);

      const req = {
        params: { id_invitation: 12 },
        body: { statut: "acceptee" },
        utilisateur: { id: 5 },
      };
      const res = createResponse();

      await putReponseInvitation(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        message: "Invitation introuvable",
      });
    });
  });
});
