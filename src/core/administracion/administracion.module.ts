import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Usuario } from '../usuario/entity/usuario.entity'
//Categoria Entidad
import { CategoriaEntidadRepository} from './categoria_entidad/repository/categoria-entidad.repository'
import { Categoria_Entidad} from './categoria_entidad/entity/categoria_entidad.entity'
import { CategoriaController} from './categoria_entidad/controller/categoria-entidad.controller'
import { CategoriaEntidadService} from './categoria_entidad/service/categoria-entidad.service'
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

@Module({
  imports: [
    TypeOrmModule.forFeature([Categoria_Entidad,Nivel_Gobierno,Entidad,Sector]),
    ConfigModule,
  ],
  exports: [CategoriaEntidadService,NivelGobiernoService,EntidadService,SectorService],
  controllers: [CategoriaController,NivelGobiernoController,EntidadController,SectorController],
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

  ],
})
export class AdministracionModule {}
