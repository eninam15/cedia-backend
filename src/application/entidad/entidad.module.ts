import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Entidad } from './entity/entidad.entity'
import { Autoridad } from './entity/autoridad.entity'
import { EntidadController } from './controller/entidad.controller'
import { EntidadService } from './service/entidad.service'
import { EntidadRepository } from './repository/entidad.repository'

@Module({
  providers: [EntidadService, EntidadRepository],
  exports: [],
  imports: [TypeOrmModule.forFeature([Entidad, Autoridad])],
  controllers: [EntidadController],
})
export class EntidadModule {}
