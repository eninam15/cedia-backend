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
    PreconditionFailedException,
  } from '@nestjs/common'
  
  import { GraficoService } from '../service/grafico.service'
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
import { CrearGraficoDto } from '../dto/crear-grafico.dto'
import { ActualizarGraficoDto } from '../dto/actualizar-grafico.dto'
  
  @ApiTags('Grafico')
  @Controller('grafico')
  export class GraficoController extends BaseController {
    constructor(private graficoService: GraficoService) {
      super()
    }
  
    @ApiOperation({ summary: 'API para obtener el listado de graficos' })
    @Get()
    async listar() {
      const result = await this.graficoService.listar()
      return this.successList(result)
    }
  
    @ApiOperation({
      summary: 'API para obtener el listado de todas los graficos',
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Get('todos')
    async listarTodos(@Query() paginacionQueryDto: PaginacionQueryDto) {
      const result = await this.graficoService.listarTodos(paginacionQueryDto)
      return this.successListRows(result)
    }
  
    
  
    @ApiOperation({ summary: 'API para crear un Grafico' })
    @ApiBody({
      type: CrearGraficoDto,
      description:
        'Esta API permite crear un nuevo grafico utilizando los datos proporcionados en el cuerpo de la solicitud.',
      required: true,
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Post()
    async crear(@Req() req: Request, @Body() graficoDto: CrearGraficoDto) {
      const usuarioAuditoria = this.getUser(req)
      const result = await this.graficoService.crear(graficoDto, usuarioAuditoria)
      return this.successCreate(result)
    }
  
    @ApiOperation({ summary: 'API para actualizar un Grafico' })
    @ApiProperty({
      type: ParamIdDto,
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @ApiBody({
      type: ActualizarGraficoDto,
      description:
        'Esta API permite actualizar un grafico existente utilizando los datos proporcionados en el cuerpo de la solicitud.',
      required: true,
    })
    @Patch(':id')
    async actualizar(
      @Param() params: ParamIdDto,
      @Req() req: Request,
      @Body() graficoDto: ActualizarGraficoDto
    ) {
      const { id: idGrafico } = params
      const usuarioAuditoria = this.getUser(req)
      const result = await this.graficoService.actualizar(
        idGrafico,
        graficoDto,
        usuarioAuditoria
      )
      return this.successUpdate(result)
    }
  
  }
  