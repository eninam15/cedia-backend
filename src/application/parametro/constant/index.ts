import { Status } from '@/common/constants'

export enum ParametroGrupo {
  TIPO_DOCUMENTO = 'TD',
  NIVEL_GOBIERNO = 'NV',
  VISTAS = 'TVIS',
}

export enum ParametroEstado {
  ACTIVO = Status.ACTIVE,
  INACTIVO = Status.INACTIVE,
}
