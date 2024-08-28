import { Controller, Get } from '@nestjs/common'
import { BaseController } from '@/common/base'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { TipoDatoService } from '../service/tipo-dato.service'

@ApiTags('TipoDato')
@Controller('tipoDato')
export class TipoDatoController extends BaseController {
  constructor(private tipoDatoService: TipoDatoService) {
    super()
  }

  @ApiOperation({ summary: 'API para obtener el listado de Tipo de Datos' })
  @Get()
  async listar() {
    const result = await this.tipoDatoService.listar()
    return this.successList(result)
  }
}
