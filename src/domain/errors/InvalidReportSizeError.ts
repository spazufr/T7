export class InvalidReportSizeError extends Error {
  constructor() {
    super("Quantidade de registros inválida");
  }
}
