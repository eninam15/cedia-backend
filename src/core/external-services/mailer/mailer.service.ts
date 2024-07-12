import { Injectable } from '@nestjs/common'
import { transporter } from './mailer'

@Injectable()
export class MailerService {
  async enviarCorreo(email: string, subject: string, content: string) {
    await transporter.sendMail({
      from: 'ronaldoCR7@realmadrid.com', // sender address
      to: [email], // list of receivers
      subject: subject, // Subject line
      html: content, // html body
    })
  }
}
