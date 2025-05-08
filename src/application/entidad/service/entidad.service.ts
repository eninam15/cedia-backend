import { BaseService } from '@/common/base'
import {
  Inject,
  Injectable,
  PreconditionFailedException,
  Query,
} from '@nestjs/common'
import { EntidadRepository } from '../repository/entidad.repository'
import {
  ActualizarEntidadDto,
  CrearEntidadDto,
  FiltrosEntidadDto,
} from '../dto/entidad.dto'
import { EntityManager } from 'typeorm'
import { EntidadEstado } from '../constants'
import { MessagesEntidad } from '../constants/response-messages'

@Injectable()
export class EntidadService extends BaseService {
  constructor(
    @Inject(EntidadRepository)
    private entidadRepositorio: EntidadRepository
  ) {
    super()
  }

  async listar(@Query() paginacionQueryDto: FiltrosEntidadDto) {
    return await this.entidadRepositorio.listar(paginacionQueryDto)
  }

  async crear(
    entidadDto: CrearEntidadDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await this.entidadRepositorio.crear(
      entidadDto,
      usuarioAuditoria,
      transaction
    )
  }

  async actualizar(
    idEntidad: string,
    entidadDto: ActualizarEntidadDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await this.entidadRepositorio.actualizar(
      idEntidad,
      entidadDto,
      usuarioAuditoria,
      transaction
    )
  }

  async inactivar(idEntidad: string, usuarioAuditoria: string) {
    const entidad = await this.entidadRepositorio.obtenerPorId(idEntidad)

    if (!entidad || entidad.estado !== EntidadEstado.ACTIVE) {
      throw new PreconditionFailedException(MessagesEntidad.INVALID_ENTIDAD)
    }

    const entidadDto = new ActualizarEntidadDto()
    entidadDto.estado = EntidadEstado.INACTIVE

    await this.entidadRepositorio.actualizar(
      idEntidad,
      entidadDto,
      usuarioAuditoria
    )
  }

  async activar(idEntidad: string, usuarioAuditoria: string) {
    const entidad = await this.entidadRepositorio.obtenerPorId(idEntidad)

    if (!entidad || entidad.estado !== EntidadEstado.INACTIVE) {
      throw new PreconditionFailedException(MessagesEntidad.INVALID_ENTIDAD)
    }

    const entidadDto = new ActualizarEntidadDto()
    entidadDto.estado = EntidadEstado.ACTIVE

    await this.entidadRepositorio.actualizar(
      idEntidad,
      entidadDto,
      usuarioAuditoria
    )
  }
}
