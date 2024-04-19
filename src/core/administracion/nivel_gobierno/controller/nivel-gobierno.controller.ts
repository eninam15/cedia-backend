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
  import { NivelGobiernoService } from '../service/nivel-gobierno.service'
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
  @Controller('autorizacion/nivelgobierno')
  export class NivelGobiernoController extends BaseController {
    constructor(private nivelgobService: NivelGobiernoService) {
      super()
    }
  
    @ApiOperation({ summary: 'API para obtener el listado de niveles de gobierno activos' })
    @Get()
    async listar() {
      const result = await this.nivelgobService.listar()
      return this.successList(result)
    }
  
    @ApiOperation({ summary: 'API para obtener el listado de todos los niveles de gobierno' })
    @Get('todos')
    async listarTodos(@Query() paginacionQueryDto: PaginacionQueryDto) {
      const result = await this.nivelgobService.listarTodos(paginacionQueryDto)
      return this.successListRows(result)
    }
    
  }
  