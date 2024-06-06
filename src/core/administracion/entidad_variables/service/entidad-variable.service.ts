import { BaseService } from '@/common/base'
import {
  Inject,
  Injectable,
  NotFoundException,
  PreconditionFailedException,
} from '@nestjs/common'
import { EntidadVariableRepository } from '../repository/entidad-variable.repository'
import { Messages } from '@/common/constants/response-messages'
import { Status } from '@/common/constants'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import { CrearEntidadVariablesDto } from '../dto/creat-entidad-variables.dto'
import { ActualizarEntidadVariableDto } from '../dto/actualizar-entidad-variable.dto'

@Injectable()
export class EntidadVariableService extends BaseService {
  constructor(
    @Inject(EntidadVariableRepository)
    private entidadVariableRepositorio: EntidadVariableRepository
  ) {
    super()
  }

  async listar() {
    return await this.entidadVariableRepositorio.listar()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    return await this.entidadVariableRepositorio.listarTodos(paginacionQueryDto)
  }

  async contarPorIdVariable(idVariable: string) {
    const count= await this.entidadVariableRepositorio.contarPorIdVariable(idVariable)
    return { count }
  }

  async mostrarUnRegistroPorIdVariable(idVariable: string) {
    const registro= await this.entidadVariableRepositorio.mostrarUnRegistroPorIdVariable(idVariable)
    return registro
  }

  async mostrarRegistrosPorIdVariable(idVariable: string) {
    return await this.entidadVariableRepositorio.mostrarRegistrosPorIdVariable(idVariable)
  }

  

  async crear(entidadVariableDto: CrearEntidadVariablesDto, usuarioAuditoria: string) {
    return await this.entidadVariableRepositorio.crear(entidadVariableDto, usuarioAuditoria)
  }

  async actualizar(
    idEntidadVariable: string,
    actualizarEntidadVariableDTO: ActualizarEntidadVariableDto,
    usuarioAuditoria: string
  ) {
    return await this.entidadVariableRepositorio.actualizar(
      idEntidadVariable,
      actualizarEntidadVariableDTO,
      usuarioAuditoria
    )
  }

  async eliminarPorIdVariable(idVariable: string, usuarioAuditoria: string) {
    const entidadVariable = await this.entidadVariableRepositorio.mostrarUnRegistroPorIdVariable(idVariable)

    if (!entidadVariable) {
      throw new NotFoundException(Messages.INVALID_CARGA_ENTIDAD_VARIABLE)
    }

    await this.entidadVariableRepositorio.eliminarPorIdVariable(
      idVariable,
      usuarioAuditoria
    )

    return {
      id: entidadVariable.id,
      estado: entidadVariable.estado,
    }
  }



  async eliminar(idEntidadVariable: string, usuarioAuditoria: string) {
    const entidadVariable = await this.entidadVariableRepositorio.buscarPorId(idEntidadVariable)

    if (!entidadVariable) {
      throw new NotFoundException(Messages.INVALID_ENTIDAD_VARIABLE)
    }

    await this.entidadVariableRepositorio.actualizar(
       idEntidadVariable,
      {
        esEliminado: true,
      },
      usuarioAuditoria
    )

    const entidadVariableActualizado = await this.entidadVariableRepositorio.buscarPorId(
        entidadVariable.id
    )

    if (!entidadVariableActualizado) {
      throw new NotFoundException(Messages.INVALID_ENTIDAD_VARIABLE)
    }

    return {
      id: entidadVariableActualizado.id,
      estado: entidadVariableActualizado.estado,
    }
  }
}
