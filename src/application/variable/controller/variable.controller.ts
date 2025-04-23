import { BaseController } from '@/common/base'
import { JwtAuthGuard } from '@/core/authentication/guards/jwt-auth.guard'
import { CasbinGuard } from '@/core/authorization/guards/casbin.guard'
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
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiProperty,
  ApiTags,
} from '@nestjs/swagger'
import { VariableService } from '../service/variable.service'
import {
  ActualizarVariableDto,
  CrearVariableDto,
  FiltrosVariableDto,
} from '../dto/variable.dto'
import { ParamIdDto } from '@/common/dto/params-id.dto'

@Controller('variable2')
@ApiTags('Variable2')
export class VariableController extends BaseController {
  constructor(private variableService: VariableService) {
    super()
  }

  @ApiOperation({ summary: 'API para obtener el listado de variables' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Get()
  async listar(@Query() paginacionQueryDto: FiltrosVariableDto) {
    const result = await this.variableService.listar(paginacionQueryDto)
    return this.successListRows(result)
  }

  @ApiOperation({ summary: 'API para crear una nueva variable' })
  @ApiBearerAuth()
  @ApiBody({
    type: CrearVariableDto,
    description:
      'Esta API permite crear una nueva variable utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Post()
  async crear(@Req() req: Request, @Body() variableDto: CrearVariableDto) {
    const usuarioAuditoria = this.getUser(req)
    const resultado = await this.variableService.crear(
      variableDto,
      usuarioAuditoria
    )
    return this.successCreate(resultado)
  }

  @ApiOperation({ summary: 'API para actualizar una variable existente' })
  @ApiBearerAuth()
  @ApiBody({
    type: ActualizarVariableDto,
    description:
      'Esta API permite actualizar una variable existente utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch(':id')
  async actualizar(
    @Param('id') idVariable: string,
    @Req() req: Request,
    @Body() variableDto: ActualizarVariableDto
  ) {
    const usuarioAuditoria = this.getUser(req)
    const result = await this.variableService.actualizar(
      idVariable,
      variableDto,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  @ApiOperation({ summary: 'API para inactivar una variable existente' })
  @ApiBearerAuth()
  @ApiProperty({
    type: ParamIdDto,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch(':id/inactivacion')
  async inactivar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idVariable } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.variableService.inactivar(
      idVariable,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  @ApiOperation({ summary: 'API para activar una variable existente' })
  @ApiBearerAuth()
  @ApiProperty({
    type: ParamIdDto,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch(':id/activacion')
  async activar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idVariable } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.variableService.activar(
      idVariable,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }
}
