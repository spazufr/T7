import { describe, it, expect, vi } from "vitest";
import { ReportServiceImpl } from "./ReportServiceImpl";
import { InvalidReportSizeError } from "./errors/InvalidReportSizeError";
import { Logger } from "./interfaces/Logger";
import { Mailer } from "./interfaces/Mailer";

/* Fakes (Mocks simples) */
const fakeLogger: Logger = {
  info: vi.fn(),
  warn: vi.fn(),
  error: vi.fn()
};

const fakeMailer: Mailer = {
  send: vi.fn()
};

describe("ReportService", () => {

  it("deve lançar erro se n for inválido", async () => {
    const service = new ReportServiceImpl(fakeLogger, fakeMailer);

    await expect(
      service.generateAndSend("teste@email.com", 15)
    ).rejects.toBeInstanceOf(InvalidReportSizeError);
  });

  it("deve enviar email quando os dados forem válidos", async () => {
    const service = new ReportServiceImpl(fakeLogger, fakeMailer);

    await service.generateAndSend("teste@email.com", 3);

    expect(fakeMailer.send).toHaveBeenCalled();
    expect(fakeMailer.send).toHaveBeenCalledWith(
      "teste@email.com",
      "Relatório",
      expect.any(String)
    );
  });

});
