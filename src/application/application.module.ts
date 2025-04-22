import { Module } from '@nestjs/common'
import { ParametroModule } from './parametro/parametro.module'
import { SectorModule } from './sector/sector.module'
import { VariableModule } from './variable/variable.module'

@Module({
  imports: [ParametroModule, SectorModule, VariableModule],
})
export class ApplicationModule {}
