import { Request, Response } from "express";
import { container } from "../container";
import { TYPES } from "../types";
import { ReportService } from "../domain/interfaces/ReportService";
import { InvalidReportSizeError } from "../domain/errors/InvalidReportSizeError";

export class ReportController {

  async handle(req: Request, res: Response) {
    try {
      const n = Number(req.params.n);
      const email = req.query.email as string;

      if (!email) {
        return res.status(400).json({ error: "Email é obrigatório" });
      }

      const service = container.get<ReportService>(TYPES.ReportService);
      await service.generateAndSend(email, n);

      return res.status(200).json({ message: "Relatório enviado com sucesso" });

    } catch (err) {
          console.error(err); 
      if (err instanceof InvalidReportSizeError) {
        return res.status(400).json({ error: err.message });
      }
      return res.status(500).json({ error: "Erro interno" });
    }
  }
}
