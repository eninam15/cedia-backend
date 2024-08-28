import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'

//Categoria Entidad
import { CategoriaEntidadRepository } from './categoria_entidad/repository/categoria-entidad.repository'
import { Categoria_Entidad } from './categoria_entidad/entity/categoria_entidad.entity'
import { CategoriaController } from './categoria_entidad/controller/categoria-entidad.controller'
import { CategoriaEntidadService } from './categoria_entidad/service/categoria-entidad.service'
//Nivel Gobierno
import { NivelGobiernoRepository } from './nivel_gobierno/repository/nivel-gobierno.repository'
import { Nivel_Gobierno } from './nivel_gobierno/entity/nivel_gobierno.entity'
import { NivelGobiernoController } from './nivel_gobierno/controller/nivel-gobierno.controller'
import { NivelGobiernoService } from './nivel_gobierno/service/nivel-gobierno.service'

//Entidad
import { EntidadRepository } from './entidad/repository/entidad.repository'
import { Entidad } from './entidad/entity/entidad.entity'
import { EntidadController } from './entidad/controller/entidad.controller'
import { EntidadService } from './entidad/service/entidad.service'
//Sector
import { SectorRepository } from './sector/repository/sector.repository'
import { Sector } from './sector/entity/sector.entity'
import { SectorController } from './sector/controller/sector.controller'
import { SectorService } from './sector/service/sector.service'

//Grafico
import { GraficoRepository } from './grafico/repository/grafico.repository'
import { Grafico } from './grafico/entity/grafico.entity'
import { GraficoController } from './grafico/controller/grafico.controller'
import { GraficoService } from './grafico/service/grafico.service'

//SubSector
import { SubSectorRepository } from './sub_sector/repository/subsector.repository'
import { SubSector } from './sub_sector/entity/sub_sector.entity'
import { SubSectorController } from './sub_sector/controller/subsector.controller'
import { SubSectorService } from './sub_sector/service/subsector.service'

//Variables
import { VariablesRepository } from './variables/repository/variables.repository'
import { Variables } from './variables/entity/variables.entity'
import { VariablesController } from './variables/controller/variables.controller'
import { VariablesService } from './variables/service/variables.service'

//Item
import { ItemsRepository } from './items/repository/items.repository'
import { Items } from './items/entity/items.entity'
import { ItemsController } from './items/controller/items.controller'
import { ItemsService } from './items/service/items.service'

//Tipo Grafico
import { TipoGraficoRepository } from './tipo_grafico/repository/tipo-grafico.repository'
import { TipoGrafico } from './tipo_grafico/entity/tipo_grafico.entity'
import { TipoGraficoController } from './tipo_grafico/controller/tipo-grafico.controller'
import { TipoGraficoService } from './tipo_grafico/service/tipo-grafico.service'

//Entidad Variable
import { EntidadVariableRepository } from './entidad_variables/repository/entidad-variable.repository'
import { EntidadVariables } from './entidad_variables/entity/entidad-variables.entity'
import { EntidadVariableController } from './entidad_variables/controller/entidad-variable.controller'
import { EntidadVariableService } from './entidad_variables/service/entidad-variable.service'
import { TipoDato } from './tipo_dato/entity/tipo_dato.entity'
import { TipoDatoService } from './tipo_dato/service/tipo-dato.service'
import { TipoDatoController } from './tipo_dato/controller/tipo-dato.controller'
import { TipoDatoRepository } from './tipo_dato/repository/tipo-dato.repository'
@Module({
  imports: [
    TypeOrmModule.forFeature([
      Categoria_Entidad,
      Nivel_Gobierno,
      Entidad,
      Sector,
      Grafico,
      SubSector,
      Variables,
      Items,
      TipoGrafico,
      EntidadVariables,
      TipoDato,
    ]),
    ConfigModule,
  ],
  exports: [
    CategoriaEntidadService,
    NivelGobiernoService,
    EntidadService,
    SectorService,
    GraficoService,
    SubSectorService,
    VariablesService,
    ItemsService,
    TipoGraficoService,
    EntidadVariableService,
    TipoDatoService,
  ],
  controllers: [
    CategoriaController,
    NivelGobiernoController,
    EntidadController,
    SectorController,
    GraficoController,
    SubSectorController,
    VariablesController,
    ItemsController,
    TipoGraficoController,
    EntidadVariableController,
    TipoDatoController,
  ],
  providers: [
    ConfigService,
    CategoriaEntidadService,
    CategoriaEntidadRepository,
    NivelGobiernoService,
    NivelGobiernoRepository,
    EntidadService,
    EntidadRepository,
    SectorService,
    SectorRepository,
    GraficoRepository,
    GraficoService,
    SubSectorService,
    SubSectorRepository,
    VariablesService,
    VariablesRepository,
    ItemsService,
    ItemsRepository,
    TipoGraficoService,
    TipoGraficoRepository,
    EntidadVariableService,
    EntidadVariableRepository,
    TipoDatoService,
    TipoDatoRepository,
  ],
})
export class AdministracionModule {}
