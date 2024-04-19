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
//Tipo Entidad
import { TipoEntidadRepository } from './tipo_entidad/repository/tipo-entidad.repository'
import { Tipo_Entidad } from './tipo_entidad/entity/tipo_entidad.entity'
import { TipoEntidadController } from './tipo_entidad/controller/tipo-entidad.controller'
import { TipoEntidadService } from './tipo_entidad/service/tipo-entidad.service'

@Module({
  imports: [
    TypeOrmModule.forFeature([Categoria_Entidad,Nivel_Gobierno,Tipo_Entidad]),
    ConfigModule,
  ],
  exports: [CategoriaEntidadService,NivelGobiernoService,TipoEntidadService],
  controllers: [CategoriaController,NivelGobiernoController,TipoEntidadController],
  providers: [
    ConfigService,
    CategoriaEntidadService,
    CategoriaEntidadRepository,
    NivelGobiernoService,
    NivelGobiernoRepository,
    TipoEntidadService,
    TipoEntidadRepository,
  ],
})
export class AdministracionModule {}
