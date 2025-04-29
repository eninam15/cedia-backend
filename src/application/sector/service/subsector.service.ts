import { BaseService } from '@/common/base'
import {
  Inject,
  Injectable,
  PreconditionFailedException,
  Query,
} from '@nestjs/common'
import { SubsectorRepository } from '../repository/subsector.repository'
import {
  ActualizarSubsectorDto,
  CrearSubsectorDto,
  FiltrosSubsectorDto,
} from '../dto/subsector.dto'
import { EntityManager } from 'typeorm'
import { SubsectorEstado } from '../constants'
import { MessagesSubsector } from '../constants/response-messages'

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
    idSubsector: string,
    subsectorDto: ActualizarSubsectorDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await this.subsectorRepositorio.actualizar(
      idSubsector,
      subsectorDto,
      usuarioAuditoria,
      transaction
    )
  }

  async inactivar(idSubsector: string, usuarioAuditoria: string) {
    const subsector = await this.subsectorRepositorio.obtenerPorId(idSubsector)

    if (!subsector || subsector.estado !== SubsectorEstado.ACTIVE) {
      throw new PreconditionFailedException(MessagesSubsector.INVALID_SUBSECTOR)
    }

    const subsectorDto = new ActualizarSubsectorDto()
    subsectorDto.estado = SubsectorEstado.INACTIVE

    await this.subsectorRepositorio.actualizar(
      idSubsector,
      subsectorDto,
      usuarioAuditoria
    )
  }

  async activar(idSubsector: string, usuarioAuditoria: string) {
    const subsector = await this.subsectorRepositorio.obtenerPorId(idSubsector)

    if (!subsector || subsector.estado !== SubsectorEstado.INACTIVE) {
      throw new PreconditionFailedException(MessagesSubsector.INVALID_SUBSECTOR)
    }

    const subsectorDto = new ActualizarSubsectorDto()
    subsectorDto.estado = SubsectorEstado.ACTIVE

    await this.subsectorRepositorio.actualizar(
      idSubsector,
      subsectorDto,
      usuarioAuditoria
    )
  }
}
