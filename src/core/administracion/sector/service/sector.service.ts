import { BaseService } from '@/common/base'
import {
  Inject,
  Injectable,
  NotFoundException,
  PreconditionFailedException,
} from '@nestjs/common'

import { SectorRepository } from '../repository/sector.repository'
import { Messages } from '@/common/constants/response-messages'
import { Status } from '@/common/constants'
import { CrearSectorDto } from '../dto/crear-sector.dto'
import { ActualizarSectorDto } from '../dto/actualizar-sector.dto'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

@Injectable()
export class SectorService extends BaseService {
  constructor(
    @Inject(SectorRepository)
    private sectorRepositorio: SectorRepository
  ) {
    super()
  }

  async listar() {
    return await this.sectorRepositorio.listar()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    return await this.sectorRepositorio.listarTodos(paginacionQueryDto)
  }

  async crear(sectorDto: CrearSectorDto, usuarioAuditoria: string) {
    const existeSector = await this.sectorRepositorio.buscarPorCodigoSector(
      sectorDto.codigoSector
    )

    if (existeSector) {
      throw new NotFoundException(Messages.CODIGO_SECTOR_REPETIDO)
    }

    return await this.sectorRepositorio.crear(sectorDto, usuarioAuditoria)
  }

  async actualizar(
    idSector: string,
    actualizarSectorDTO: ActualizarSectorDto,
    usuarioAuditoria: string
  ) {
    const codigoSector = actualizarSectorDTO.codigoSector
    if (codigoSector) {
      const sector =
        await this.sectorRepositorio.buscarPorCodigoSectorDiferenteID(
          codigoSector,
          idSector
        )
      if (sector) {
        throw new NotFoundException(Messages.CODIGO_SECTOR_REPETIDO)
      }
    } else {
      throw new NotFoundException(Messages.CODIGO_SECTOR_VACIO)
    }
    return await this.sectorRepositorio.actualizar(
      idSector,
      actualizarSectorDTO,
      usuarioAuditoria
    )
  }

  async activar(idSector: string, usuarioAuditoria: string) {
    const sector = await this.sectorRepositorio.buscarPorId(idSector)
    const statusValid = [Status.CREATE, Status.INACTIVE, Status.PENDING]

    if (!(sector && statusValid.includes(sector.estado as Status))) {
      throw new NotFoundException(Messages.INVALID_SECTOR)
    }

    await this.sectorRepositorio.actualizar(
      idSector,
      {
        estado: Status.ACTIVE,
      },
      usuarioAuditoria
    )

    const sectorActualizado = await this.sectorRepositorio.buscarPorId(
      sector.id
    )

    if (!sectorActualizado) {
      throw new PreconditionFailedException(Messages.INVALID_SECTOR)
    }

    return { id: sectorActualizado.id, estado: sectorActualizado.estado }
  }

  async inactivar(idSector: string, usuarioAuditoria: string) {
    const sector = await this.sectorRepositorio.buscarPorId(idSector)

    if (!sector) {
      throw new NotFoundException(Messages.INVALID_SECTOR)
    }

    await this.sectorRepositorio.actualizar(
      idSector,
      {
        estado: Status.INACTIVE,
      },
      usuarioAuditoria
    )

    const sectorActualizado = await this.sectorRepositorio.buscarPorId(
      sector.id
    )

    if (!sectorActualizado) {
      throw new NotFoundException(Messages.INVALID_SECTOR)
    }

    return {
      id: sectorActualizado.id,
      estado: sectorActualizado.estado,
    }
  }

  async eliminar(idSector: string, usuarioAuditoria: string) {
    const sector = await this.sectorRepositorio.buscarPorId(idSector)

    if (!sector) {
      throw new NotFoundException(Messages.INVALID_SECTOR)
    }

    await this.sectorRepositorio.actualizar(
      idSector,
      {
        esEliminado: true,
      },
      usuarioAuditoria
    )

    const sectorEliminado = await this.sectorRepositorio.buscarPorId(sector.id)

    if (!sectorEliminado) {
      throw new NotFoundException(Messages.INVALID_SECTOR)
    }

    return {
      id: sectorEliminado.id,
      estado: sectorEliminado.estado,
    }
  }

  async listarSector() {
    return await this.sectorRepositorio.listarSector()
  }

  async datosGenerales(
    codigoEntidad?: string,
    codigoEntidad2?: string,
    tipoSector?: string,
    tipoSector2?: string,
    vista?: string,
    codigoSector?: string
  ) {
    return await this.sectorRepositorio.datosGenerales(
      codigoEntidad,
      codigoEntidad2,
      tipoSector,
      tipoSector2,
      vista,
      codigoSector
    )
  }

  async georeferenciaVariable(tipoGobierno: string, tipoSector: string) {
    return await this.sectorRepositorio.georeferenciaVariable(
      tipoGobierno,
      tipoSector
    )
  }

  async reporteGeneralel(idFicha: string) {
    return await this.sectorRepositorio.reporteGeneralel(idFicha)
  }

  async comparativa(
    nivelGobierno?: string,
    tipoSector?: string,
    vista?: string
  ) {
    return await this.sectorRepositorio.comparativa(
      nivelGobierno,
      tipoSector,
      vista
    )
  }
}
