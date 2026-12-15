import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";

import { metricsMiddleware, metricsHandler } from "./config/metrics.js";
import testRoutes from "./Routes/testRoutes.js";
import utilisateurRoutes from "./Routes/utilisateurRoutes.js";
import authRoutes from "./Routes/authRoutes.js";
import groupeRoutes from "./Routes/groupeRoutes.js";
import evenementRoutes from "./Routes/evenementRoutes.js";
import invitationRoutes from "./Routes/invitationRoutes.js";
import { gestionErreurs } from "./middlewares/erreurs.js";
import { config } from "./config/env.js";

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: config.corsOrigin,
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(metricsMiddleware);
app.get("/metrics", metricsHandler);

app.use("/api/test", testRoutes);
app.use("/api/groupe", groupeRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/utilisateurs", utilisateurRoutes);
app.use("/api/evenements", evenementRoutes);
app.use("/api/invitations", invitationRoutes);

app.get("/", (req, res) => {
  res.send("Bienvenue sur l'API de LoveLace !");
});

app.use(gestionErreurs);

app.listen(config.port, () => {
  console.log(`Serveur démarré sur le port ${config.port}`);
});

export default app;
