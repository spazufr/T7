import "reflect-metadata";
import { Container } from "inversify";
import { TYPES } from "./types";
import { Logger } from "./domain/interfaces/Logger";
import { Mailer } from "./domain/interfaces/Mailer";
import { ReportService } from "./domain/interfaces/ReportService";
import { WinstonLogger } from "./infra/logger/WinstonLogger";
import { NodeMailerService } from "./infra/mailer/NodeMailerService";
import { ReportServiceImpl } from "./domain/ReportServiceImpl";

const container = new Container();

container.bind<Logger>(TYPES.Logger).to(WinstonLogger).inSingletonScope();
container.bind<Mailer>(TYPES.Mailer).to(NodeMailerService).inSingletonScope();
container.bind<ReportService>(TYPES.ReportService).to(ReportServiceImpl);

export { container };
