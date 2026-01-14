import { describe, it, expect, vi } from "vitest";
import { ReportController } from "./ReportController";
import { InvalidReportSizeError } from "../domain/errors/InvalidReportSizeError";

function mockResponse() {
  const res: any = {};
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  return res;
}

describe("ReportController", () => {

  it("deve retornar 400 se email não for informado", async () => {
    const controller = new ReportController();

    const req: any = {
      params: { n: "3" },
      query: {}
    };

    const res = mockResponse();

    await controller.handle(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("deve retornar 400 se o serviço lançar InvalidReportSizeError", async () => {
    const controller = new ReportController();

    // Mock manual do método
    controller["service"] = {
      generateAndSend: vi.fn(() => {
        throw new InvalidReportSizeError();
      })
    };

    const req: any = {
      params: { n: "20" },
      query: { email: "teste@email.com" }
    };

    const res = mockResponse();

    await controller.handle(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("deve retornar 500 em erro genérico", async () => {
    const controller = new ReportController();

    controller["service"] = {
      generateAndSend: vi.fn(() => {
        throw new Error("Database down");
      })
    };

    const req: any = {
      params: { n: "3" },
      query: { email: "teste@email.com" }
    };

    const res = mockResponse();

    await controller.handle(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
  });

});
