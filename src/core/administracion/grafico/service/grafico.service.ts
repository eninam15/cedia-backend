import { BaseService } from '@/common/base'
import {
  Inject,
  Injectable,
  NotFoundException,
  PreconditionFailedException,
} from '@nestjs/common'
import { GraficoRepository} from '../repository/grafico.repository'
import { Messages } from '@/common/constants/response-messages'
import { Status } from '@/common/constants'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import { CrearGraficoDto } from '../dto/crear-grafico.dto'
import { ActualizarGraficoDto } from '../dto/actualizar-grafico.dto'

@Injectable()
export class GraficoService extends BaseService {
  constructor(
    @Inject(GraficoRepository)
    private graficoRepositorio: GraficoRepository
  ) {
    super()
  }

  async listar() {
    return await this.graficoRepositorio.listar()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    return await this.graficoRepositorio.listarTodos(paginacionQueryDto)
  }

  

  async crear(graficoDto: CrearGraficoDto, usuarioAuditoria: string) {
    return await this.graficoRepositorio.crear(graficoDto, usuarioAuditoria)
  }

  async actualizar(
    idGrafico: string,
    actualizarGraficoDTO: ActualizarGraficoDto,
    usuarioAuditoria: string
  ) {
    return await this.graficoRepositorio.actualizar(
      idGrafico,
      actualizarGraficoDTO,
      usuarioAuditoria
    )
  }

  
}
