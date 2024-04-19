import {
    Body,
    Controller,
    Get,
    Param,
    Patch,
    Post,
    Query,
    Req,
    UseGuards,
  } from '@nestjs/common'
  import { TipoEntidadService } from '../service/tipo-entidad.service'
  import { BaseController } from '@/common/base'
  import { CasbinGuard } from '../guards/casbin.guard'
  import { ParamIdDto } from '@/common/dto/params-id.dto'
  import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

  import {
    ApiBearerAuth,
    ApiBody,
    ApiOperation,
    ApiProperty,
    ApiTags,
  } from '@nestjs/swagger'
  import { Request } from 'express'
  import { JwtAuthGuard } from '@/core/authentication/guards/jwt-auth.guard'
  
  @ApiTags('Nivel')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Controller('autorizacion/tipoentidad')
  export class TipoEntidadController extends BaseController {
    constructor(private tipoService: TipoEntidadService) {
      super()
    }
  
    @ApiOperation({ summary: 'API para obtener el listado de tipos de entidad activos' })
    @Get()
    async listar() {
      const result = await this.tipoService.listar()
      return this.successList(result)
    }
  
    @ApiOperation({ summary: 'API para obtener el listado de todos los tipos de entidad' })
    @Get('todos')
    async listarTodos(@Query() paginacionQueryDto: PaginacionQueryDto) {
      const result = await this.tipoService.listarTodos(paginacionQueryDto)
      return this.successListRows(result)
    }
  
  }
  