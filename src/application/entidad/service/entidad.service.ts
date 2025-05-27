import { BaseService } from '@/common/base'
import { Inject, Injectable, PreconditionFailedException } from '@nestjs/common'
import { EntidadRepository } from '../repository/entidad.repository'
import {
  ActualizarEntidadDto,
  CrearEntidadDto,
  FiltrosEntidadDto,
} from '../dto/entidad.dto'
import { EntityManager } from 'typeorm'
import { EntidadEstado } from '../constants'
import { MessagesEntidad } from '../constants/response-messages'
import { ParametroService } from '@/application/parametro/service'
import { ParametroGrupo } from '@/application/parametro/constant'

@Injectable()
export class EntidadService extends BaseService {
  constructor(
    @Inject(EntidadRepository)
    private entidadRepositorio: EntidadRepository,
    private readonly parametroService: ParametroService
  ) {
    super()
  }

  async listar(paginacionQueryDto: FiltrosEntidadDto) {
    return await this.entidadRepositorio.listar(paginacionQueryDto)
  }

  async listarPorNiveles() {
    const niveles = await this.parametroService.listarPorGrupo(
      ParametroGrupo.NIVEL_GOBIERNO
    )
    const entidades = await this.entidadRepositorio.listarPorNiveles()
    const entidadesPorNivel = entidades.reduce((acumulador, entidadActual) => {
      const { codigoNivel, codigoMefp, nombre, id, coordenadasGeograficas } =
        entidadActual

      if (!acumulador[codigoNivel]) {
        acumulador[codigoNivel] = {
          codigo: codigoNivel,
          nombre: niveles.find((nivel) => nivel.codigo === codigoNivel)?.nombre,
          entidades: [],
        }
      }

      acumulador[codigoNivel].entidades.push({
        id,
        codigoMefp,
        nombre,
        coordenadasGeograficas,
      })
      return acumulador
    }, {})

    return entidadesPorNivel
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
