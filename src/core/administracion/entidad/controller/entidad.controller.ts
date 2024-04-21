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
  //import { CategoriaEntidadService } from '../service/categoria-entidad.service'
  import { EntidadService } from '../service/entidad.service'
  import { BaseController } from '@/common/base'
  import { CasbinGuard } from '../guards/casbin.guard'
  import { CrearEntidadDto } from '../dto/entidad.dto'
  import { ActualizarEntidadDto } from '../dto/actualizar-entidad.dto'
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
  
  @ApiTags('Entidad')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Controller('autorizacion/entidad')
  export class EntidadController extends BaseController {
    constructor(private entidadService: EntidadService) {
      super()
    }
  
    @ApiOperation({ summary: 'API para obtener el listado de entidades activas' })
    @Get()
    async listar() {
      const result = await this.entidadService.listar()
      return this.successList(result)
    }
  
    @ApiOperation({ summary: 'API para obtener el listado de todas las entidades' })
    @Get('todos')
    async listarTodos(@Query() paginacionQueryDto: PaginacionQueryDto) {
      const result = await this.entidadService.listarTodos(paginacionQueryDto)
      return this.successListRows(result)
    }

    @ApiOperation({ summary: 'API para crear una entidad' })
    @ApiBody({
      type: CrearEntidadDto,
      description:
        'Esta API permite crear una nueva entidad utilizando los datos proporcionados en el cuerpo de la solicitud.',
      required: true,
    })
    @Post()
    async crear(@Req() req: Request, @Body() entidadDto: CrearEntidadDto) {
      const usuarioAuditoria = this.getUser(req)
      const result = await this.entidadService.crear(entidadDto, usuarioAuditoria)
      return this.successCreate(result)
    }


    @ApiOperation({ summary: 'API para actualizar una entidad' })
  @ApiProperty({
    type: ParamIdDto,
  })
  @ApiBody({
    type: ActualizarEntidadDto,
    description:
      'Esta API permite actualizar una entidad existente utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
    @Patch(':id')
    async actualizar(
    @Param() params: ParamIdDto,
    @Req() req: Request,
    @Body() entidadDto: ActualizarEntidadDto
    ) {
      const { id: idEntidad } = params
      const usuarioAuditoria = this.getUser(req)
      const result = await this.entidadService.actualizar(
      idEntidad,
      entidadDto,
      usuarioAuditoria
      )
      return this.successUpdate(result)
    }  
  
   
  }
  