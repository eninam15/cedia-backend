import { BaseService } from '@/common/base'
import {
  Inject,
  Injectable,
  NotFoundException,
  PreconditionFailedException,
} from '@nestjs/common'
import { VariablesRepository } from '../repository/variables.repository'
import { Messages } from '@/common/constants/response-messages'
import { Status } from '@/common/constants'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import { CrearVariablesDto } from '../dto/cear-variables.dto'
import { ActualizarVariablesDto } from '../dto/actualizar-variables.dto'

@Injectable()
export class VariablesService extends BaseService {
  constructor(
    @Inject(VariablesRepository)
    private variablesRepositorio: VariablesRepository
  ) {
    super()
  }

  async listar() {
    return await this.variablesRepositorio.listar()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    return await this.variablesRepositorio.listarTodos(paginacionQueryDto)
  }

  async listarVariablesPorIdSubSector(id: string) {
    return await this.variablesRepositorio.listarVariablesPorIdSubSector(id)
  }

  async crear(variablesDto: CrearVariablesDto, usuarioAuditoria: string) {
    return await this.variablesRepositorio.crear(variablesDto, usuarioAuditoria)
  }

  async actualizar(
    idVariables: string,
    actualizarVariablesDTO: ActualizarVariablesDto,
    usuarioAuditoria: string
  ) {
    return await this.variablesRepositorio.actualizar(
      idVariables,
      actualizarVariablesDTO,
      usuarioAuditoria
    )
  }

  async activar(idVariables: string, usuarioAuditoria: string) {
    const variables = await this.variablesRepositorio.buscarPorId(idVariables)
    const statusValid = [Status.CREATE, Status.INACTIVE, Status.PENDING]

    if (!(variables && statusValid.includes(variables.estado as Status))) {
      throw new NotFoundException(Messages.INVALID_VARIABLES)
    }

    await this.variablesRepositorio.actualizar(
       idVariables,
      {
        estado: Status.ACTIVE,
      },
      usuarioAuditoria
    )

    const variableActualizado = await this.variablesRepositorio.buscarPorId(
        variables.id
    )

    if (!variableActualizado) {
      throw new PreconditionFailedException(Messages.INVALID_VARIABLES)
    }

    return { id: variableActualizado.id, estado: variableActualizado.estado }
  }

  async inactivar(idVariable: string, usuarioAuditoria: string) {
    const variable = await this.variablesRepositorio.buscarPorId(idVariable)

    if (!variable) {
      throw new NotFoundException(Messages.INVALID_VARIABLES)
    }

    await this.variablesRepositorio.actualizar(
        idVariable,
      {
        estado: Status.INACTIVE,
      },
      usuarioAuditoria
    )

    const variableActualizado = await this.variablesRepositorio.buscarPorId(
        variable.id
    )

    if (!variableActualizado) {
      throw new NotFoundException(Messages.INVALID_VARIABLES)
    }

    return {
      id: variableActualizado.id,
      estado: variableActualizado.estado,
    }
  }



  async eliminar(idVariable: string, usuarioAuditoria: string) {
    const variable = await this.variablesRepositorio.buscarPorId(idVariable)

    if (!variable) {
      throw new NotFoundException(Messages.INVALID_VARIABLES)
    }

    await this.variablesRepositorio.actualizar(
        idVariable,
      {
        esEliminado: true,
      },
      usuarioAuditoria
    )

    const variableActualizado = await this.variablesRepositorio.buscarPorId(
        variable.id
    )

    if (!variableActualizado) {
      throw new NotFoundException(Messages.INVALID_VARIABLES)
    }

    return {
      id: variableActualizado.id,
      estado: variableActualizado.estado,
    }
  }
}
