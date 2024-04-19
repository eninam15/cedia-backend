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
  import { CategoriaEntidadService } from '../service/categoria-entidad.service'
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
  
  @ApiTags('Categoria')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Controller('autorizacion/categoria')
  export class CategoriaController extends BaseController {
    constructor(private categoriaService: CategoriaEntidadService) {
      super()
    }
  
    @ApiOperation({ summary: 'API para obtener el listado de Categorias' })
    @Get()
    async listar() {
      const result = await this.categoriaService.listar()
      return this.successList(result)
    }
  
    @ApiOperation({ summary: 'API para obtener el listado de todas las Categorias' })
    @Get('todos')
    async listarTodos(@Query() paginacionQueryDto: PaginacionQueryDto) {
      const result = await this.categoriaService.listarTodos(paginacionQueryDto)
      return this.successListRows(result)
    }
  
   
  }
  