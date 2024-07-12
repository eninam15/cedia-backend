import {
    Controller,
    Get,
    Query,
    UseGuards,
  } from '@nestjs/common'
  

  import { TipoGraficoService } from '../service/tipo-grafico.service'
  import { BaseController } from '@/common/base'

  import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
  
  import {
    ApiBearerAuth,
    ApiOperation,
    ApiTags,
  } from '@nestjs/swagger'
  import { JwtAuthGuard } from '@/core/authentication/guards/jwt-auth.guard'
  
  @ApiTags('TipoGrafico')
  @Controller('tipografico')
  export class TipoGraficoController extends BaseController {
    constructor(private tipoGraficoService: TipoGraficoService) {
      super()
    }
  
    @ApiOperation({ summary: 'API para obtener el listado de tipos de graficos activos' })
    @Get()
    async listar() {
      const result = await this.tipoGraficoService.listar()
      return this.successList(result)
    }
  
    @ApiOperation({
      summary: 'API para obtener el listado de todos los tipos de graficos',
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Get('todos')
    async listarTodos(@Query() paginacionQueryDto: PaginacionQueryDto) {
      const result = await this.tipoGraficoService.listarTodos(paginacionQueryDto)
      return this.successListRows(result)
    }

    
  
  }
  