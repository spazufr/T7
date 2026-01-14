import { injectable } from "inversify";
import * as nodemailer from "nodemailer";
import { Mailer } from "../../domain/interfaces/Mailer";

@injectable()
export class NodeMailerService implements Mailer {

  async send(to: string, subject: string, body: string): Promise<void> {
    let transporter;

    if (process.env.APP_ENV === "dev") {
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: testAccount.smtp.host,
        port: testAccount.smtp.port,
        secure: testAccount.smtp.secure,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass
        }
      });
    } else {
      transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      });
    }

    const info = await transporter.sendMail({
      from: "no-reply@relatorio.com",
      to,
      subject,
      text: body
    });


    if (process.env.APP_ENV === "dev") {
      console.log("Preview:", nodemailer.getTestMessageUrl(info));
    }
  }
}
