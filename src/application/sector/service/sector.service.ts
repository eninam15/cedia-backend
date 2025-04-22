import { BaseService } from '@/common/base'
import { Inject, Injectable, Query } from '@nestjs/common'
import { SectorRepository } from '../repository/sector.repository'
import {
  ActualizarSectorDto,
  CrearSectorDto,
  FiltrosSectorDto,
} from '../dto/sector.dto'
import { EntityManager } from 'typeorm'

@Injectable()
export class SectorService extends BaseService {
  constructor(
    @Inject(SectorRepository)
    private sectorRepositorio: SectorRepository
  ) {
    super()
  }

  async listar(@Query() paginacionQueryDto: FiltrosSectorDto) {
    return await this.sectorRepositorio.listar(paginacionQueryDto)
  }

  async crear(
    sectorDto: CrearSectorDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await this.sectorRepositorio.crear(
      sectorDto,
      usuarioAuditoria,
      transaction
    )
  }

  async actualizar(
    idEntidad: string,
    sectorDto: ActualizarSectorDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await this.sectorRepositorio.actualizar(
      idEntidad,
      sectorDto,
      usuarioAuditoria,
      transaction
    )
  }
}
