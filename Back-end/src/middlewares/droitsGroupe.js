import * as groupeModel from "../models/groupeModels.js";
import { ErreurHttp } from "../erreurs.js";

const estIdValide = (id) => {
  const idNum = Number(id);
  return Number.isInteger(idNum) && idNum > 0;
};

export const estMembre = async (req, res, next) => {
  if (!estIdValide(req.params.groupe_id)) {
    return next(
      new ErreurHttp(res.status(400).json({ message: "ID de groupe invalide" }))
    );
  }
  const role = await groupeModel.RoleMembreParId(
    Number(req.params.groupe_id),
    req.utilisateur.id
  );
  if (!role) {
    return next(
      new ErreurHttp(
        res
          .status(403)
          .json({ message: "Vous ne faites pas partie de ce groupe" })
      )
    );
  }
  return next();
};

export const estAdmin = async (req, res, next) => {
  if (!estIdValide(req.params.groupe_id)) {
    return next(
      new ErreurHttp(res.status(400).json({ message: "ID de groupe invalide" }))
    );
  }
  const role = await groupeModel.RoleMembreParId(
    Number(req.params.groupe_id),
    req.utilisateur.id
  );
  if (role !== "admin")
    return next(
      new ErreurHttp(
        res
          .status(403)
          .json({ message: "Action réservée aux administrateurs du groupe" })
      )
    );
  return next();
};

export const estAdminOuNon = async (req, res, next) => {
  if (
    !estIdValide(req.params.groupe_id) ||
    !estIdValide(req.params.utilisateur_id)
  ) {
    return next(
      new ErreurHttp(res.status(400).json({ message: "ID  invalide" }))
    );
  }
  const groupeId = Number(req.params.groupe_id);
  const cibleUtilisateurId = Number(req.params.utilisateur_id);
  const role = await groupeModel.RoleMembreParId(groupeId, req.utilisateur.id);

  if (!role) {
    return next(
      new ErreurHttp(
        res
          .status(403)
          .json({ message: "Vous ne faites pas partie de ce groupe" })
      )
    );
  }
  if (role !== "admin" && req.utilisateur.id !== cibleUtilisateurId) {
    return next(
      new ErreurHttp(
        res
          .status(403)
          .json({
            message:
              "Action réservée aux administrateurs du groupe ou à l'utilisateur concerné",
          })
      )
    );
  }
  return next();
};
