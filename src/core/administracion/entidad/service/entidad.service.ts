import { BaseService } from '@/common/base'
import {
  Inject,
  Injectable,
  NotFoundException,
  PreconditionFailedException,
} from '@nestjs/common'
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

  async listarTodosDescendente(paginacionQueryDto: PaginacionQueryDto) {
    return await this.entidadRepositorio.listarTodosDescendente(
      paginacionQueryDto
    )
  }

  async listarDepartamentos() {
    return await this.entidadRepositorio.listarDepartamentos()
  }

  async crear(entidadDto: CrearEntidadDto, usuarioAuditoria: string) {
    const entidad = await this.entidadRepositorio.buscarPorCodigoEntidad(
      entidadDto.codigoEntidad
    )
    if (entidad) {
      throw new NotFoundException(Messages.CODIGO_ENTIDAD_REPETIDO)
    }
    return await this.entidadRepositorio.crear(entidadDto, usuarioAuditoria)
  }

  async obtenerCantidadEntidadActivas() {
    const count = await this.entidadRepositorio.obtenerCantidadEntidadActivas()
    return { count }
  }

  async actualizar(
    idEntidad: string,
    actualizarEntidadDTO: ActualizarEntidadDto,
    usuarioAuditoria: string
  ) {
    const codigoEntidad = actualizarEntidadDTO.codigoEntidad
    if (codigoEntidad) {
      const entidad =
        await this.entidadRepositorio.buscarPorCodigoEntidadDiferenteID(
          codigoEntidad,
          idEntidad
        )
      if (entidad) {
        throw new NotFoundException(Messages.CODIGO_ENTIDAD_REPETIDO)
      }
    } else {
      throw new NotFoundException(Messages.CODIGO_ENTIDAD_VACIO)
    }
    return await this.entidadRepositorio.actualizar(
      idEntidad,
      actualizarEntidadDTO,
      usuarioAuditoria
    )
  }

  async activar(idEntidad: string, usuarioAuditoria: string) {
    const entidad = await this.entidadRepositorio.buscarPorId(idEntidad)
    const statusValid = [Status.CREATE, Status.INACTIVE, Status.PENDING]

    if (!(entidad && statusValid.includes(entidad.estado as Status))) {
      throw new NotFoundException(Messages.INVALID_ENTIDAD)
    }

    await this.entidadRepositorio.actualizar(
      idEntidad,
      {
        estado: Status.ACTIVE,
      },
      usuarioAuditoria
    )

    const entidadActualizado = await this.entidadRepositorio.buscarPorId(
      entidad.id
    )

    if (!entidadActualizado) {
      throw new PreconditionFailedException(Messages.INVALID_ENTIDAD)
    }

    return { id: entidadActualizado.id, estado: entidadActualizado.estado }
  }

  async inactivar(idEntidad: string, usuarioAuditoria: string) {
    const entidad = await this.entidadRepositorio.buscarPorId(idEntidad)

    if (!entidad) {
      throw new NotFoundException(Messages.INVALID_ENTIDAD)
    }

    await this.entidadRepositorio.actualizar(
      idEntidad,
      {
        estado: Status.INACTIVE,
      },
      usuarioAuditoria
    )

    const entidadActualizado = await this.entidadRepositorio.buscarPorId(
      entidad.id
    )

    if (!entidadActualizado) {
      throw new NotFoundException(Messages.INVALID_ENTIDAD)
    }

    return {
      id: entidadActualizado.id,
      estado: entidadActualizado.estado,
    }
  }

  async listarEntidadesMapa() {
    return await this.entidadRepositorio.listarEntidadesMapa()
  }

  async listarTodosCodigoEntidad() {
    return await this.entidadRepositorio.listarTodosCodigoEntidad()
  }

  async listarCodigoEntidadDeArray(arrayEntidad: string[]) {
    return await this.entidadRepositorio.listarCodigoEntidadDeArray(
      arrayEntidad
    )
  }

  async listarEntidadNivelGobierno(nivelGobierno: string) {
    return await this.entidadRepositorio.listarEntidadNivelGobierno(
      nivelGobierno
    )
  }

  async eliminar(idEntidad: string, usuarioAuditoria: string) {
    const entidad = await this.entidadRepositorio.buscarPorId(idEntidad)

    if (!entidad) {
      throw new NotFoundException(Messages.INVALID_ENTIDAD)
    }

    await this.entidadRepositorio.actualizar(
      idEntidad,
      {
        esEliminado: true,
      },
      usuarioAuditoria
    )

    const entidadActualizado = await this.entidadRepositorio.buscarPorId(
      entidad.id
    )

    if (!entidadActualizado) {
      throw new NotFoundException(Messages.INVALID_ENTIDAD)
    }

    return {
      id: entidadActualizado.id,
      estado: entidadActualizado.estado,
    }
  }
  async obtnerEntidadPorCodigoEntidad(codigoEntidad: string) {
    const registro =
      await this.entidadRepositorio.obtnerEntidadPorCodigoEntidad(codigoEntidad)
    return registro
  }

  async obtnerPorCodigoEntidades(codigoEntidad: string[]) {
    const registro =
      await this.entidadRepositorio.obtnerPorCodigoEntidades(codigoEntidad)
    return registro
  }
}
