import { Module } from '@nestjs/common'
import { MensajeriaModule } from './mensajeria/mensajeria.module'
import { IopModule } from './iop/iop.module'
import { MailerModule } from './mailer/mailer.module'

@Module({
  imports: [MensajeriaModule, IopModule, MailerModule],
  providers: [MailerModule],
  exports: [MensajeriaModule, IopModule],
})
export class ExternalServicesModule {}
