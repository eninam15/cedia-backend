import { BaseController } from '@/common/base'
import { JwtAuthGuard } from '@/core/authentication/guards/jwt-auth.guard'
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
import { CasbinGuard } from '@/core/authorization/guards/casbin.guard'
import {
  ActualizarSectorDto,
  CrearSectorDto,
  FiltrosSectorDto,
} from '../dto/sector.dto'
import { SectorService } from '../service/sector.service'
import { ParamIdDto } from '@/common/dto/params-id.dto'

@Controller('sector2')
@ApiTags('Sector2')
export class SectorController extends BaseController {
  constructor(private sectorService: SectorService) {
    super()
  }

  @ApiOperation({ summary: 'API para obtener el listado de sectores' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Get()
  async listar(@Query() paginacionQueryDto: FiltrosSectorDto) {
    const resultado = await this.sectorService.listar(paginacionQueryDto)
    return this.successListRows(resultado)
  }

  @ApiOperation({
    summary:
      'API para obtener el listado de sectores con subsectores y variables',
  })
  @Get('subsectores-variables')
  async listarConSubsectoresVariable() {
    const resultado = await this.sectorService.listarConSubsectoresVariables()
    return this.successList(resultado)
  }

  @ApiOperation({ summary: 'API para crear un nuevo sector' })
  @ApiBearerAuth()
  @ApiBody({
    type: CrearSectorDto,
    description:
      'Esta API permite crear un nuevo sector utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Post()
  async crear(@Req() req: Request, @Body() sectorDto: CrearSectorDto) {
    const usuarioAuditoria = this.getUser(req)
    const resultado = await this.sectorService.crear(
      sectorDto,
      usuarioAuditoria
    )
    return this.successCreate(resultado)
  }

  @ApiOperation({ summary: 'API para actualizar un sector existente' })
  @ApiBearerAuth()
  @ApiBody({
    type: ActualizarSectorDto,
    description:
      'Esta API permite actualizar un sector existente utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch(':id')
  async actualizar(
    @Param('id') idSector: string,
    @Req() req: Request,
    @Body() sectorDto: ActualizarSectorDto
  ) {
    const usuarioAuditoria = this.getUser(req)
    const result = await this.sectorService.actualizar(
      idSector,
      sectorDto,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  @ApiOperation({ summary: 'API para inactivar un sector existente' })
  @ApiBearerAuth()
  @ApiProperty({
    type: ParamIdDto,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch(':id/inactivacion')
  async inactivar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idSector } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.sectorService.inactivar(
      idSector,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  @ApiOperation({ summary: 'API para activar un sector existente' })
  @ApiBearerAuth()
  @ApiProperty({
    type: ParamIdDto,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch(':id/activacion')
  async activar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idSector } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.sectorService.activar(idSector, usuarioAuditoria)
    return this.successUpdate(result)
  }
}
