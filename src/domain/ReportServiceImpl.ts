import { injectable, inject } from "inversify";
import { faker } from "@faker-js/faker";
import { ReportService } from "./interfaces/ReportService";
import { Logger } from "./interfaces/Logger";
import { Mailer } from "./interfaces/Mailer";
import { InvalidReportSizeError } from "./errors/InvalidReportSizeError";
import { TYPES } from "../types";

@injectable()
export class ReportServiceImpl implements ReportService {

  constructor(
    @inject(TYPES.Logger) private logger: Logger,
    @inject(TYPES.Mailer) private mailer: Mailer
  ) {}

  async generateAndSend(email: string, n: number): Promise<void> {
    if (n <= 0 || n > 10) {
      throw new InvalidReportSizeError();
    }

    this.logger.info("Iniciando geração do relatório");

    const registros = Array.from({ length: n }).map(() => ({
      nome: faker.person.fullName(),
      cidade: faker.location.city()
    }));

    const body = JSON.stringify(registros, null, 2);

    await this.mailer.send(email, "Relatório", body);

    this.logger.info("Relatório enviado com sucesso");
  }
}
