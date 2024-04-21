import { BaseService } from '@/common/base'
import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { EntidadRepository } from '../repository/entidad.repository'
import { Messages } from '@/common/constants/response-messages'
import { Status } from '@/common/constants'
import { CrearEntidadDto } from '../dto/entidad.dto'
import { ActualizarEntidadDto } from '../dto/actualizar-entidad.dto'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

@Injectable()
export class EntidadService extends BaseService {
  constructor(
    @Inject(EntidadRepository)
    private entidadRepositorio: EntidadRepository
  ) {
    super()
  }

  async listar() {
    return await this.entidadRepositorio.listar()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    return await this.entidadRepositorio.listarTodos(paginacionQueryDto)
  }

  async crear(entidadDto: CrearEntidadDto, usuarioAuditoria: string) {
    return await this.entidadRepositorio.crear(entidadDto, usuarioAuditoria)
  }

  async actualizar(idEntidad:string,actualizarEntidadDTO: ActualizarEntidadDto, usuarioAuditoria: string) {
    return await this.entidadRepositorio.actualizar(idEntidad,actualizarEntidadDTO, usuarioAuditoria)
  }

 
}
