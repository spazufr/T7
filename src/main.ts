import "reflect-metadata";
import * as express from "express";
import * as dotenv from "dotenv";
import { ReportController } from "./http/ReportController";
import { eventBus } from "./infra/queue/EventBus";
import { fetcherWorker } from "./workers/1-fetcher";
import { genPdfWorker } from "./workers/genPdfWorker";
import { dlqWorker } from "./workers/dlqWorker";
import { fakeDb } from "./infra/db/FakeDatabase";

dotenv.config();

const app = express();
const controller = new ReportController();

app.get("/relatorio/:n", (req, res) => controller.handle(req, res));

eventBus.on("process:gen_pdf", genPdfWorker);
eventBus.on("process:failed", dlqWorker);

app.get("/pedido/:id", (req, res) => {
  const id = Number(req.params.id);

  fakeDb.create(id);
  fetcherWorker(id);

  res.json({ message: `Pedido ${id} enviado para processamento` });
});

app.listen(process.env.APP_PORT, () => {
  console.log(`Servidor rodando na porta ${process.env.APP_PORT}`);
});
