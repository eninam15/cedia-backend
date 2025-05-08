import { BaseService } from '@/common/base'
import {
  Inject,
  Injectable,
  PreconditionFailedException,
  Query,
} from '@nestjs/common'
import { VariableRepository } from '../repository/variable.repository'
import {
  ActualizarVariableDto,
  CrearVariableDto,
  FiltrosVariableDto,
} from '../dto/variable.dto'
import { EntityManager } from 'typeorm'
import { VariableEstado } from '../constants'
import { MessagesVariable } from '../constants/response-messages'

@Injectable()
export class VariableService extends BaseService {
  constructor(
    @Inject(VariableRepository)
    private variableRepositorio: VariableRepository
  ) {
    super()
  }

  async listar(@Query() paginacionQueryDto: FiltrosVariableDto) {
    return await this.variableRepositorio.listar(paginacionQueryDto)
  }

  async crear(
    variableDto: CrearVariableDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await this.variableRepositorio.crear(
      variableDto,
      usuarioAuditoria,
      transaction
    )
  }

  async actualizar(
    idVariable: string,
    variableDto: ActualizarVariableDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await this.variableRepositorio.actualizar(
      idVariable,
      variableDto,
      usuarioAuditoria,
      transaction
    )
  }

  async inactivar(idVariable: string, usuarioAuditoria: string) {
    const variable = await this.variableRepositorio.obtenerPorId(idVariable)

    if (!variable || variable.estado !== VariableEstado.ACTIVE) {
      throw new PreconditionFailedException(MessagesVariable.INVALID_VARIABLE)
    }

    const variableDto = new ActualizarVariableDto()
    variableDto.estado = VariableEstado.INACTIVE

    await this.variableRepositorio.actualizar(
      idVariable,
      variableDto,
      usuarioAuditoria
    )
  }

  async activar(idVariable: string, usuarioAuditoria: string) {
    const variable = await this.variableRepositorio.obtenerPorId(idVariable)

    if (!variable || variable.estado !== VariableEstado.INACTIVE) {
      throw new PreconditionFailedException(MessagesVariable.INVALID_VARIABLE)
    }

    const variableDto = new ActualizarVariableDto()
    variableDto.estado = VariableEstado.ACTIVE

    await this.variableRepositorio.actualizar(
      idVariable,
      variableDto,
      usuarioAuditoria
    )
  }
}
