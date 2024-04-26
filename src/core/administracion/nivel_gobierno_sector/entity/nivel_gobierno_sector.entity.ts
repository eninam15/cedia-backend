import { UtilService } from '@/common/lib/util.service'
import {
  BeforeInsert,
  Check,
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'

import { NivelGobiernoSectorEstado } from '../constant'
import dotenv from 'dotenv'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
//import { Entidad } from '../../entidad/entity/entidad.entity'
import { Nivel_Gobierno } from '../../nivel_gobierno/entity/nivel_gobierno.entity'
import { Sector } from '../../sector/entity/sector.entity'

dotenv.config()

@Entity({ name: 'nivel_gobierno_sector', schema: process.env.DB_SCHEMA_ADMINISTRACION })
export class NivelGobiernoSector extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla nivel_gobierno_sector',
  })
  id: string

  @Column({
    name: 'nombre_corto',
    length: 200,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre corto',
  })
  nombreCorto?: string | null

  /*----------------Union con Nivel de gobierno------------------ */
  @Column({
    name: 'id_nivelgobierno',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla de nivel_gobierno',
  })
  idNivelGobierno: string

  @ManyToOne(() => Nivel_Gobierno, (nivelGobierno) => nivelGobierno.nivelGobiernoSectores, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_nivelgobierno',
    referencedColumnName: 'id',
  })
  nivelGobierno: Nivel_Gobierno

/*------------------------------------------------------------------------ */
 /*------------------Union con sector--------------------- */
 @Column({
    name: 'id_sector',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla sector',
  })
  idSector: string

  @ManyToOne(() => Sector, (sector) => sector.nivelGobiernoSectores, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_sector',
    referencedColumnName: 'id',
  })
  sector: Sector



  constructor(data?: Partial<NivelGobiernoSector>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || NivelGobiernoSectorEstado.ACTIVE
  }
}
