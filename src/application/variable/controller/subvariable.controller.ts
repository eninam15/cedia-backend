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
import { SubvariableService } from '../service/subvariable.service'
import {
  ActualizarSubvariableDto,
  CrearSubvariableDto,
  FiltrosSubvariableDto,
} from '../dto/subvariable.dto'
import { ParamIdDto } from '@/common/dto/params-id.dto'

@Controller('subvariable2')
@ApiTags('Subvariable2')
export class SubvariableController extends BaseController {
  constructor(private subvariableService: SubvariableService) {
    super()
  }

  @ApiOperation({ summary: 'API para obtener el listado de subvariables' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Get()
  async listar(@Query() paginacionQueryDto: FiltrosSubvariableDto) {
    const result = await this.subvariableService.listar(paginacionQueryDto)
    return this.successListRows(result)
  }

  @ApiOperation({ summary: 'API para crear un nuevo subvariable' })
  @ApiBearerAuth()
  @ApiBody({
    type: CrearSubvariableDto,
    description:
      'Esta API permite crear un nuevo subvariable utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Post()
  async crear(
    @Req() req: Request,
    @Body() subvariableDto: CrearSubvariableDto
  ) {
    const usuarioAuditoria = this.getUser(req)
    const resultado = await this.subvariableService.crear(
      subvariableDto,
      usuarioAuditoria
    )
    return this.successCreate(resultado)
  }

  @ApiOperation({ summary: 'API para actualizar un subvariable existente' })
  @ApiBearerAuth()
  @ApiBody({
    type: ActualizarSubvariableDto,
    description:
      'Esta API permite actualizar un subvariable existente utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch(':id')
  async actualizar(
    @Param('id') idSubvariable: string,
    @Req() req: Request,
    @Body() subvariableDto: ActualizarSubvariableDto
  ) {
    const usuarioAuditoria = this.getUser(req)
    const result = await this.subvariableService.actualizar(
      idSubvariable,
      subvariableDto,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  @ApiOperation({ summary: 'API para inactivar un subvariable existente' })
  @ApiBearerAuth()
  @ApiProperty({
    type: ParamIdDto,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch(':id/inactivacion')
  async inactivar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idSubvariable } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.subvariableService.inactivar(
      idSubvariable,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  @ApiOperation({ summary: 'API para activar un subvariable existente' })
  @ApiBearerAuth()
  @ApiProperty({
    type: ParamIdDto,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch(':id/activacion')
  async activar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idSubvariable } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.subvariableService.activar(
      idSubvariable,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }
}
