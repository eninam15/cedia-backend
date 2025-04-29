import { BaseService } from '@/common/base'
import {
  Inject,
  Injectable,
  PreconditionFailedException,
  Query,
} from '@nestjs/common'
import { SubvariableRepository } from '../repository/subvariable.repository'
import {
  ActualizarSubvariableDto,
  CrearSubvariableDto,
  FiltrosSubvariableDto,
} from '../dto/subvariable.dto'
import { EntityManager } from 'typeorm'
import { SubvariableEstado } from '../constants'
import { MessagesSubvariable } from '../constants/response-messages'

@Injectable()
export class SubvariableService extends BaseService {
  constructor(
    @Inject(SubvariableRepository)
    private subvariableRepositorio: SubvariableRepository
  ) {
    super()
  }

  async listar(@Query() paginacionQueryDto: FiltrosSubvariableDto) {
    return await this.subvariableRepositorio.listar(paginacionQueryDto)
  }

  async crear(
    subvariableDto: CrearSubvariableDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await this.subvariableRepositorio.crear(
      subvariableDto,
      usuarioAuditoria,
      transaction
    )
  }

  async actualizar(
    idSubvariable: string,
    subvariableDto: ActualizarSubvariableDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await this.subvariableRepositorio.actualizar(
      idSubvariable,
      subvariableDto,
      usuarioAuditoria,
      transaction
    )
  }

  async inactivar(idSubvariable: string, usuarioAuditoria: string) {
    const subvariable =
      await this.subvariableRepositorio.obtenerPorId(idSubvariable)

    if (!subvariable || subvariable.estado !== SubvariableEstado.ACTIVE) {
      throw new PreconditionFailedException(
        MessagesSubvariable.INVALID_SUBVARIABLE
      )
    }

    const subvariableDto = new ActualizarSubvariableDto()
    subvariableDto.estado = SubvariableEstado.INACTIVE

    await this.subvariableRepositorio.actualizar(
      idSubvariable,
      subvariableDto,
      usuarioAuditoria
    )
  }

  async activar(idSubvariable: string, usuarioAuditoria: string) {
    const subvariable =
      await this.subvariableRepositorio.obtenerPorId(idSubvariable)

    if (!subvariable || subvariable.estado !== SubvariableEstado.INACTIVE) {
      throw new PreconditionFailedException(
        MessagesSubvariable.INVALID_SUBVARIABLE
      )
    }

    const subvariableDto = new ActualizarSubvariableDto()
    subvariableDto.estado = SubvariableEstado.ACTIVE

    await this.subvariableRepositorio.actualizar(
      idSubvariable,
      subvariableDto,
      usuarioAuditoria
    )
  }
}
