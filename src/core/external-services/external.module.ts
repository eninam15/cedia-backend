import { Module } from '@nestjs/common'
import { MailerModule } from './mailer/mailer.module'

@Module({
  imports: [MailerModule],
  providers: [MailerModule],
  exports: [],
})
export class ExternalServicesModule {}
