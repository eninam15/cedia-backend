import { BaseService } from '@/common/base'
import {
  Inject,
  Injectable,
  NotFoundException,
  PreconditionFailedException,
} from '@nestjs/common'
import { ItemsRepository } from '../repository/items.repository'
import { Messages } from '@/common/constants/response-messages'
import { Status } from '@/common/constants'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import { CrearItemDto } from '../dto/crear-items.dto'
import { ActualizarItemDto } from '../dto/actualizar-items.dto'

@Injectable()
export class ItemsService extends BaseService {
  constructor(
    @Inject(ItemsRepository)
    private itemRepositorio: ItemsRepository
  ) {
    super()
  }

  async listar() {
    return await this.itemRepositorio.listar()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    return await this.itemRepositorio.listarTodos(paginacionQueryDto)
  }

  async listarItemPorIdVariable(id: string) {
    return await this.itemRepositorio.listarItemPorIdVariable(id)
  }

  async crear(itemDto: CrearItemDto, usuarioAuditoria: string) {
    return await this.itemRepositorio.crear(itemDto, usuarioAuditoria)
  }

  async actualizar(
    idItem: string,
    actualizarItemDTO: ActualizarItemDto,
    usuarioAuditoria: string
  ) {
    return await this.itemRepositorio.actualizar(
      idItem,
      actualizarItemDTO,
      usuarioAuditoria
    )
  }

  async activar(idItem: string, usuarioAuditoria: string) {
    const item = await this.itemRepositorio.buscarPorId(idItem)
    const statusValid = [Status.CREATE, Status.INACTIVE, Status.PENDING]

    if (!(item && statusValid.includes(item.estado as Status))) {
      throw new NotFoundException(Messages.INVALID_ITEMS)
    }

    await this.itemRepositorio.actualizar(
      idItem,
      {
        estado: Status.ACTIVE,
      },
      usuarioAuditoria
    )

    const itemActualizado = await this.itemRepositorio.buscarPorId(item.id)

    if (!itemActualizado) {
      throw new PreconditionFailedException(Messages.INVALID_ITEMS)
    }

    return { id: itemActualizado.id, estado: itemActualizado.estado }
  }

  async inactivar(idItem: string, usuarioAuditoria: string) {
    const item = await this.itemRepositorio.buscarPorId(idItem)

    if (!item) {
      throw new NotFoundException(Messages.INVALID_ITEMS)
    }

    await this.itemRepositorio.actualizar(
      idItem,
      {
        estado: Status.INACTIVE,
      },
      usuarioAuditoria
    )

    const itemActualizado = await this.itemRepositorio.buscarPorId(item.id)

    if (!itemActualizado) {
      throw new NotFoundException(Messages.INVALID_ITEMS)
    }

    return {
      id: itemActualizado.id,
      estado: itemActualizado.estado,
    }
  }

  async eliminar(idItem: string, usuarioAuditoria: string) {
    const item = await this.itemRepositorio.buscarPorId(idItem)

    if (!item) {
      throw new NotFoundException(Messages.INVALID_ITEMS)
    }

    await this.itemRepositorio.actualizar(
      idItem,
      {
        esEliminado: true,
      },
      usuarioAuditoria
    )

    const itemActualizado = await this.itemRepositorio.buscarPorId(item.id)

    if (!itemActualizado) {
      throw new NotFoundException(Messages.INVALID_ITEMS)
    }

    return {
      id: itemActualizado.id,
      estado: itemActualizado.estado,
    }
  }

  async cambiarEstadoCruceVariable(
    idItem: string,
    estado: boolean,
    usuarioAuditoria: string
  ) {
    return await this.itemRepositorio.actualizar(
      idItem,
      {
        cruceVariable: estado,
      },
      usuarioAuditoria
    )
  }
}
