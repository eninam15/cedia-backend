import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Sector } from './entity/sector.entity'
import { Subsector } from './entity/subsector.entity'
import { Visualizacion } from './entity/visualizacion.entity'
import { SectorController } from './controller/sector.controller'
import { SubsubsectorController } from './controller/subsector.controller'
import { SectorService } from './service/sector.service'
import { SectorRepository } from './repository/sector.repository'
import { SubsectorService } from './service/subsector.service'
import { SubsectorRepository } from './repository/subsector.repository'

@Module({
  providers: [
    SectorService,
    SectorRepository,
    SubsectorService,
    SubsectorRepository,
  ],
  exports: [],
  imports: [TypeOrmModule.forFeature([Sector, Subsector, Visualizacion])],
  controllers: [SectorController, SubsubsectorController],
})
export class SectorModule {}
