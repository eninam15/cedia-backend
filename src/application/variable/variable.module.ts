import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Variable } from './entity/variable.entity'
import { Subvariable } from './entity/subvariable.entity'
import { Registro } from './entity/registro.entity'

@Module({
  providers: [],
  exports: [],
  imports: [TypeOrmModule.forFeature([Variable, Subvariable, Registro])],
  controllers: [],
})
export class VariableModule {}
