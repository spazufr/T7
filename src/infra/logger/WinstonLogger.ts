import { injectable } from "inversify";
import * as winston from "winston";
import { Logger } from "../../domain/interfaces/Logger";

@injectable()
export class WinstonLogger implements Logger {
  private logger;

  constructor() {
    const isDev = process.env.APP_ENV === "dev";

    this.logger = winston.createLogger({
      level: "info",
      transports: [
        isDev
          ? new winston.transports.Console({ format: winston.format.simple() })
          : new winston.transports.File({ filename: "app.log" })
      ]
    });
  }

  info(msg: string) {
    this.logger.info(msg);
  }
  warn(msg: string) {
    this.logger.warn(msg);
  }
  error(msg: string) {
    this.logger.error(msg);
  }
}
