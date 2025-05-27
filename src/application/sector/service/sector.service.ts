import { BaseService } from '@/common/base'
import { Inject, Injectable, PreconditionFailedException } from '@nestjs/common'
import { SectorRepository } from '../repository/sector.repository'
import {
  ActualizarSectorDto,
  CrearSectorDto,
  FiltrosSectorDto,
} from '../dto/sector.dto'
import { EntityManager } from 'typeorm'
import { SectorEstado } from '../constants'
import { MessagesSector } from '../constants/response-messages'

@Injectable()
export class SectorService extends BaseService {
  constructor(
    @Inject(SectorRepository)
    private sectorRepositorio: SectorRepository
  ) {
    super()
  }

  async listar(paginacionQueryDto: FiltrosSectorDto) {
    return await this.sectorRepositorio.listar(paginacionQueryDto)
  }

  async listarConSubsectoresVariables() {
    return await this.sectorRepositorio.listarConSubsectoresVariables()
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
    idSector: string,
    sectorDto: ActualizarSectorDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await this.sectorRepositorio.actualizar(
      idSector,
      sectorDto,
      usuarioAuditoria,
      transaction
    )
  }

  async inactivar(idSector: string, usuarioAuditoria: string) {
    const sector = await this.sectorRepositorio.obtenerPorId(idSector)

    if (!sector || sector.estado !== SectorEstado.ACTIVE) {
      throw new PreconditionFailedException(MessagesSector.INVALID_SECTOR)
    }

    const sectorDto = new ActualizarSectorDto()
    sectorDto.estado = SectorEstado.INACTIVE

    await this.sectorRepositorio.actualizar(
      idSector,
      sectorDto,
      usuarioAuditoria
    )
  }

  async activar(idSector: string, usuarioAuditoria: string) {
    const sector = await this.sectorRepositorio.obtenerPorId(idSector)

    if (!sector || sector.estado !== SectorEstado.INACTIVE) {
      throw new PreconditionFailedException(MessagesSector.INVALID_SECTOR)
    }

    const sectorDto = new ActualizarSectorDto()
    sectorDto.estado = SectorEstado.ACTIVE

    await this.sectorRepositorio.actualizar(
      idSector,
      sectorDto,
      usuarioAuditoria
    )
  }
}
