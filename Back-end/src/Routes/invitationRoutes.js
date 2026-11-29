import { Router } from "express";
import {
  getInvitations,
  putReponseInvitation,
} from "../controllers/invitationController.js";
import { auth } from "../middlewares/auth.js";

const router = Router();

router.use(auth);

router.get("/", getInvitations);
router.put("/:id_invitation/reponse", putReponseInvitation);

export default router;
