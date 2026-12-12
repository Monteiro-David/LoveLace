import express from "express";
import * as utilisateurController from "../controllers/utilisateurController.js";
import { auth } from "../middlewares/auth.js";

const router = express.Router();

router.use(auth);

router.get("/profil/:id", utilisateurController.ProfilController);
router.put("/profil/:id", utilisateurController.modifierProfilController);

export default router;
