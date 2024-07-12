import { BaseService } from '@/common/base'
import {
  Inject,
  Injectable,
  NotFoundException,
  PreconditionFailedException,
} from '@nestjs/common'

//import { SectorRepository } from '../repository/sector.repository'
import { SubSectorRepository } from '../repository/subsector.repository'
import { Messages } from '@/common/constants/response-messages'
import { Status } from '@/common/constants'
//import { CrearSectorDto } from '../dto/crear-sector.dto'
import { CrearSubSectorDto } from '../dto/crear-subsector.dto'
//import { ActualizarSectorDto } from '../dto/actualizar-sector.dto'
import { ActualizarSubSectorDto} from '../dto/actualizar-subsector.dto'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

@Injectable()
export class SubSectorService extends BaseService {
  constructor(
    @Inject(SubSectorRepository)
    private subSectorRepositorio: SubSectorRepository
  ) {
    super()
  }

  async listar() {
    return await this.subSectorRepositorio.listar()
  }

  async listarTodosIdSector(id: string, paginacionQueryDto: PaginacionQueryDto) {
    return await this.subSectorRepositorio.listarTodosIdSector(id,paginacionQueryDto)
  }

  async listarPorIdSector(id: string) {
    return await this.subSectorRepositorio.listarPorIdSector(id)
  }

  async listarSubSectorVariablesItemPorIdSector(id: string) {
    return await this.subSectorRepositorio.listarSubSectorVariablesItemPorIdSector(id)
  }

  async listarSubSectorPorIdSector(id: string) {
    return await this.subSectorRepositorio.listarSubSectorPorIdSector(id)
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    return await this.subSectorRepositorio.listarTodos(paginacionQueryDto)
  }

  async crear(subSectorDto: CrearSubSectorDto, usuarioAuditoria: string) {
    const subsector=await this.subSectorRepositorio.buscarPorCodigoSubSector(subSectorDto.codigoSubSector)
    if (subsector)
      {
        throw new NotFoundException(Messages.CODIGO_SUB_SECTOR_REPETIDO)
      }
    return await this.subSectorRepositorio.crear(subSectorDto, usuarioAuditoria)
  }

  async actualizar(
    idSubSector: string,
    actualizarSubSectorDTO: ActualizarSubSectorDto,
    usuarioAuditoria: string
  ) {
    const codigoSubSector=actualizarSubSectorDTO.codigoSubSector
    if (codigoSubSector)
      {
        const subsector=await this.subSectorRepositorio.buscarPorCodigoSubSectorDiferenteId(
                                                        codigoSubSector,
                                                        idSubSector)
          if (subsector)
          {
           throw new NotFoundException(Messages.CODIGO_SUB_SECTOR_REPETIDO)
          }
      }
      else {
        throw new NotFoundException(Messages.CODIGO_SUB_SECTOR_VACIO)
      }
    
    
    return await this.subSectorRepositorio.actualizar(
      idSubSector,
      actualizarSubSectorDTO,
      usuarioAuditoria
    )
  }

  async activar(idSubSector: string, usuarioAuditoria: string) {
    const subSector = await this.subSectorRepositorio.buscarPorId(idSubSector)
    const statusValid = [Status.CREATE, Status.INACTIVE, Status.PENDING]

    if (!(subSector && statusValid.includes(subSector.estado as Status))) {
      throw new NotFoundException(Messages.INVALID_SUB_SECTOR)
    }

    await this.subSectorRepositorio.actualizar(
      idSubSector,
      {
        estado: Status.ACTIVE,
      },
      usuarioAuditoria
    )

    const subSectorActualizado = await this.subSectorRepositorio.buscarPorId(
      subSector.id
    )

    if (!subSectorActualizado) {
      throw new PreconditionFailedException(Messages.INVALID_SUB_SECTOR)
    }

    return { id: subSectorActualizado.id, estado: subSectorActualizado.estado }
  }

  async inactivar(idSubSector: string, usuarioAuditoria: string) {
    const subSector = await this.subSectorRepositorio.buscarPorId(idSubSector)

    if (!subSector) {
      throw new NotFoundException(Messages.INVALID_SUB_SECTOR)
    }

    await this.subSectorRepositorio.actualizar(
      idSubSector,
      {
        estado: Status.INACTIVE,
      },
      usuarioAuditoria
    )

    const subSectorActualizado = await this.subSectorRepositorio.buscarPorId(
        subSector.id
    )

    if (!subSectorActualizado) {
      throw new NotFoundException(Messages.INVALID_SUB_SECTOR)
    }

    return {
      id: subSectorActualizado.id,
      estado: subSectorActualizado.estado,
    }
  }

  async eliminar(idSubSector: string, usuarioAuditoria: string) {
    const subSector = await this.subSectorRepositorio.buscarPorId(idSubSector)

    if (!subSector) {
      throw new NotFoundException(Messages.INVALID_SUB_SECTOR)
    }

    await this.subSectorRepositorio.actualizar(
      idSubSector,
      {
        esEliminado: true,
      },
      usuarioAuditoria
    )

    const subSectorEliminado = await this.subSectorRepositorio.buscarPorId(subSector.id)

    if (!subSectorEliminado) {
      throw new NotFoundException(Messages.INVALID_SUB_SECTOR)
    }

    return {
      id: subSectorEliminado.id,
      estado: subSectorEliminado.estado,
    }
  }


}
