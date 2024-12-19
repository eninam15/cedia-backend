import { Injectable } from '@nestjs/common'
import { transporter } from './mailer'
import dotenv from 'dotenv'
dotenv.config()

@Injectable()
export class MailerService {
  async enviarCorreo(email: string, subject: string, content: string) {
    await transporter.sendMail({
      from: process.env.MAILER_USER , // sender address
      to: [email], // list of receivers
      subject: subject, // Subject line
      html: content, // html body
    })
  }
}
