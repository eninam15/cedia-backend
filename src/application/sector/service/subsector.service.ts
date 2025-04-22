import { BaseService } from '@/common/base'
import { Inject, Injectable, Query } from '@nestjs/common'
import { SubsectorRepository } from '../repository/subsector.repository'
import {
  ActualizarSubsectorDto,
  CrearSubsectorDto,
  FiltrosSubsectorDto,
} from '../dto/subsector.dto'
import { EntityManager } from 'typeorm'

@Injectable()
export class SubsectorService extends BaseService {
  constructor(
    @Inject(SubsectorRepository)
    private subsectorRepositorio: SubsectorRepository
  ) {
    super()
  }

  async listar(@Query() paginacionQueryDto: FiltrosSubsectorDto) {
    return await this.subsectorRepositorio.listar(paginacionQueryDto)
  }

  async crear(
    subsectorDto: CrearSubsectorDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await this.subsectorRepositorio.crear(
      subsectorDto,
      usuarioAuditoria,
      transaction
    )
  }

  async actualizar(
    idEntidad: string,
    subsectorDto: ActualizarSubsectorDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await this.subsectorRepositorio.actualizar(
      idEntidad,
      subsectorDto,
      usuarioAuditoria,
      transaction
    )
  }
}
