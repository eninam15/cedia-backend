import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Sector } from './entity/sector.entity'
import { Subsector } from './entity/subsector.entity'
import { Visualizacion } from './entity/visualizacion.entity'

@Module({
  providers: [],
  exports: [],
  imports: [TypeOrmModule.forFeature([Sector, Subsector, Visualizacion])],
  controllers: [],
})
export class SectorModule {}
