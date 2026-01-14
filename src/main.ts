import "reflect-metadata";
import * as express from "express";
import * as dotenv from "dotenv";
import { ReportController } from "./http/ReportController";

dotenv.config();

const app = express();
const controller = new ReportController();

app.get("/relatorio/:n", (req, res) => controller.handle(req, res));

app.listen(process.env.APP_PORT, () => {
  console.log(`Servidor rodando na porta ${process.env.APP_PORT}`);
});
