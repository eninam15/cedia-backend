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
import { SubsectorService } from '../service/subsector.service'
import {
  ActualizarSubsectorDto,
  CrearSubsectorDto,
  FiltrosSubsectorDto,
} from '../dto/subsector.dto'
import { ParamIdDto } from '@/common/dto/params-id.dto'

@Controller('subsubsector')
@ApiTags('Subsubsector')
export class SubsubsectorController extends BaseController {
  constructor(private subsectorService: SubsectorService) {
    super()
  }

  @ApiOperation({ summary: 'API para obtener el listado de subsectores' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Get()
  async listar(@Query() paginacionQueryDto: FiltrosSubsectorDto) {
    const result = await this.subsectorService.listar(paginacionQueryDto)
    return this.successListRows(result)
  }

  @ApiOperation({ summary: 'API para crear un nuevo subsector' })
  @ApiBearerAuth()
  @ApiBody({
    type: CrearSubsectorDto,
    description:
      'Esta API permite crear un nuevo subsector utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Post()
  async crear(@Req() req: Request, @Body() subsectorDto: CrearSubsectorDto) {
    const usuarioAuditoria = this.getUser(req)
    const resultado = await this.subsectorService.crear(
      subsectorDto,
      usuarioAuditoria
    )
    return this.successCreate(resultado)
  }

  @ApiOperation({ summary: 'API para actualizar un subsector existente' })
  @ApiBearerAuth()
  @ApiBody({
    type: ActualizarSubsectorDto,
    description:
      'Esta API permite actualizar un subsector existente utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch(':id')
  async actualizar(
    @Param('id') idSubsector: string,
    @Req() req: Request,
    @Body() subsectorDto: ActualizarSubsectorDto
  ) {
    const usuarioAuditoria = this.getUser(req)
    const result = await this.subsectorService.actualizar(
      idSubsector,
      subsectorDto,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  @ApiOperation({ summary: 'API para inactivar un subsector existente' })
  @ApiBearerAuth()
  @ApiProperty({
    type: ParamIdDto,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch(':id/inactivacion')
  async inactivar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idSubsector } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.subsectorService.inactivar(
      idSubsector,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  @ApiOperation({ summary: 'API para activar un subsector existente' })
  @ApiBearerAuth()
  @ApiProperty({
    type: ParamIdDto,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch(':id/activacion')
  async activar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idSubsector } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.subsectorService.activar(
      idSubsector,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }
}
