import { Module } from '@nestjs/common'
import { ParametroModule } from './parametro/parametro.module'
import { SectorModule } from './sector/sector.module'
import { VariableModule } from './variable/variable.module'
import { EntidadModule } from './entidad/entidad.module'

@Module({
  imports: [ParametroModule, SectorModule, VariableModule, EntidadModule],
})
export class ApplicationModule {}
