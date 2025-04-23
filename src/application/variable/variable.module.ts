import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Variable } from './entity/variable.entity'
import { Subvariable } from './entity/subvariable.entity'
import { Registro } from './entity/registro.entity'
import { VariableService } from './service/variable.service'
import { SubvariableService } from './service/subvariable.service'
import { VariableRepository } from './repository/variable.repository'
import { SubvariableRepository } from './repository/subvariable.repository'
import { VariableController } from './controller/variable.controller'
import { SubvariableController } from './controller/subvariable.controller'

@Module({
  providers: [
    VariableService,
    SubvariableService,
    VariableRepository,
    SubvariableRepository,
  ],
  exports: [],
  imports: [TypeOrmModule.forFeature([Variable, Subvariable, Registro])],
  controllers: [VariableController, SubvariableController],
})
export class VariableModule {}
