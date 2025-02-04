import { CasbinRule } from '@/core/authorization/entity/casbin.entity'
import { RolEnum } from '@/core/authorization/rol.enum'
import { MigrationInterface, QueryRunner } from 'typeorm'

export class insertCasbinRules1617712857472 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const frontendRoutes: CasbinValue = {
      '/admin/usuarios': {
        [RolEnum.ADMINISTRADOR]: 'read|update|create|delete',
        //[RolEnum.TECNICO]: 'read',
      },
      // '/admin/parametros': {
      //   [RolEnum.ADMINISTRADOR]: 'read|update|create',
      // [RolEnum.TECNICO]: 'read',
      // },

      '/admin/modulos': {
        [RolEnum.ADMINISTRADOR]: 'read|update|create',
      },

      '/admin/politicas': {
        [RolEnum.ADMINISTRADOR]: 'create|read|update|delete',
      },

      '/admin/perfil': {
        [RolEnum.ADMINISTRADOR]: 'read|update',
        [RolEnum.TECNICO]: 'read|update',
        [RolEnum.USUARIO]: 'read|update',
      },

      '/admin/home': {
        [RolEnum.ADMINISTRADOR]: 'read',
        [RolEnum.TECNICO]: 'read',
        [RolEnum.USUARIO]: 'read',
      },
      '/admin/roles': {
        [RolEnum.ADMINISTRADOR]: 'read|create|update|delete',
      },
      /* GESTIONES */
      '/admin/nivelDeGobierno': {
        [RolEnum.ADMINISTRADOR]: 'read|create|update|delete',
      },
      '/admin/entidad': {
        [RolEnum.ADMINISTRADOR]: 'read|create|update|delete',
      },
      '/admin/fichas': {
        [RolEnum.ADMINISTRADOR]: 'read|create|update|delete',
      },
      // '/admin/subsector': {
      //   [RolEnum.ADMINISTRADOR]: 'read|create|update|delete',
      // },
      // '/admin/variables': {
      //   [RolEnum.ADMINISTRADOR]: 'read|create|update|delete',
      // },
      // '/admin/items': {
      //   [RolEnum.ADMINISTRADOR]: 'read|create|update|delete',
      // },
      /* GESTIONES DATOS */
      '/admin/cargaDatos': {
        [RolEnum.TECNICO]: 'read|create|update|delete',
      },
    }

    const backendRoutes: CasbinValue = {
      '/api/autorizacion/politicas': {
        [RolEnum.ADMINISTRADOR]: 'GET|POST|DELETE|PATCH',
      },
      '/api/autorizacion/modulos': {
        [RolEnum.ADMINISTRADOR]: 'GET|POST|DELETE|PATCH',
        [RolEnum.TECNICO]: 'GET',
      },

      '/api/autorizacion/modulos/:id': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },

      '/api/autorizacion/modulos/:id/activacion': {
        [RolEnum.ADMINISTRADOR]: 'GET|POST|DELETE|PATCH',
      },

      '/api/autorizacion/modulos/:id/inactivacion': {
        [RolEnum.ADMINISTRADOR]: 'GET|POST|DELETE|PATCH',
      },

      '/api/autorizacion/roles': {
        [RolEnum.ADMINISTRADOR]: 'GET|POST',
        [RolEnum.TECNICO]: 'GET',
      },

      '/api/autorizacion/roles/todos': {
        [RolEnum.ADMINISTRADOR]: 'GET|POST',
      },
      '/api/autorizacion/roles/:id': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },

      '/api/autorizacion/roles/:id/activacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },

      '/api/autorizacion/roles/:id/inactivacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },

      '/api/usuarios': {
        [RolEnum.ADMINISTRADOR]: 'GET|POST',
        [RolEnum.TECNICO]: 'GET',
      },

      '/api/usuarios/:id': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },

      '/api/usuarios/cuenta/ciudadania': {
        [RolEnum.ADMINISTRADOR]: 'POST',
      },

      '/api/usuarios/:id/activacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },

      '/api/usuarios/:id/inactivacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/usuarios/:id/restauracion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },

      '/api/usuarios/:id/reenviar': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },

      '/api/parametros': {
        [RolEnum.ADMINISTRADOR]: 'GET|POST',
        [RolEnum.TECNICO]: 'GET|POST',
      },
      '/api/parametros/:id': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },

      '/api/parametros/:id/activacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },

      '/api/parametros/:id/inactivacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },

      '/api/parametros/:grupo/listado': {
        [RolEnum.TODOS]: 'GET',
      },

      '/api/autorizacion/permisos': {
        [RolEnum.TODOS]: 'GET',
      },

      '/api/usuarios/cuenta/perfil': {
        [RolEnum.TODOS]: 'GET',
      },

      '/api/usuarios/cuenta/contrasena': {
        [RolEnum.TODOS]: 'PATCH',
      },

      /* ENTIDAD */
      '/api/entidad/todos': {
        [RolEnum.ADMINISTRADOR]: 'GET',
      },
      '/api/entidad/departamentos': {
        [RolEnum.ADMINISTRADOR]: 'GET',
      },
      '/api/entidad': {
        [RolEnum.ADMINISTRADOR]: 'POST',
      },
      '/api/entidad/:id': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/entidad/:id/activacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/entidad/:id/inactivacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/entidad/:id/eliminar': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/entidad/cantidad': {
        [RolEnum.TECNICO]: 'GET',
      },
      //Sector Backend
      '/api/sector/todos': {
        [RolEnum.ADMINISTRADOR]: 'GET',
      },
      '/api/sector': {
        [RolEnum.ADMINISTRADOR]: 'POST',
      },
      '/api/sector/:id': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/sector/:id/activacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/sector/:id/inactivacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/sector/:id/eliminar': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      //SubSector Backend
      '/api/subsector/todos': {
        [RolEnum.ADMINISTRADOR]: 'GET',
      },
      '/api/subsector': {
        [RolEnum.ADMINISTRADOR]: 'POST',
      },
      '/api/subsector/:id': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/subsector/:id/activacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/subsector/:id/inactivacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/subsector/:id/eliminar': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      //Variables Backend
      '/api/variables/todos': {
        [RolEnum.ADMINISTRADOR]: 'GET',
      },
      '/api/variables': {
        [RolEnum.ADMINISTRADOR]: 'POST',
      },
      '/api/variables/:id': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/variables/:id/activacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/variables/:id/inactivacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/variables/:id/eliminar': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      //items Backend
      '/api/items/todos': {
        [RolEnum.ADMINISTRADOR]: 'GET',
      },
      '/api/items': {
        [RolEnum.ADMINISTRADOR]: 'POST',
      },
      '/api/items/:id': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/items/:id/activacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/items/:id/inactivacion': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/items/:id/eliminar': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      '/api/items/:id/activacionCruceVariable': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      //Tipo Grafico backen
      '/api/tipografico/todos': {
        [RolEnum.ADMINISTRADOR]: 'GET',
      },
      /* Grafico */
      '/api/grafico/todos': {
        [RolEnum.ADMINISTRADOR]: 'GET',
      },
      '/api/grafico': {
        [RolEnum.ADMINISTRADOR]: 'POST',
      },
      '/api/grafico/:id': {
        [RolEnum.ADMINISTRADOR]: 'PATCH',
      },
      //EntidadVariable Backend
      '/api/entidadvariable/todos': {
        [RolEnum.TECNICO]: 'GET',
      },
      '/api/entidadvariable': {
        [RolEnum.TECNICO]: 'POST',
      },
      '/api/entidadvariable/:id': {
        [RolEnum.TECNICO]: 'PATCH',
      },
      '/api/entidadvariable/:id/eliminar': {
        [RolEnum.TECNICO]: 'PATCH',
      },
      '/api/entidadvariable/:id/eliminar-idvariable': {
        [RolEnum.TECNICO]: 'PATCH',
      },
    }

    const registrarCasbin = async (
      valoresCasbin: CasbinValue,
      tipo: string
    ) => {
      for (const routePath of Object.keys(valoresCasbin)) {
        const rolNameList = Object.keys(valoresCasbin[routePath])
        for (const rolName of rolNameList) {
          const action = valoresCasbin[routePath][rolName]
          const datosRegistro = new CasbinRule({
            ptype: 'p',
            v0: rolName,
            v1: routePath,
            v2: action,
            v3: tipo,
          })
          await queryRunner.manager.save(datosRegistro)
        }
      }
    }

    await registrarCasbin(frontendRoutes, 'frontend')
    await registrarCasbin(backendRoutes, 'backend')
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}

export type RouteItem = {
  [key: string]: string
}

export type CasbinValue = {
  [key: string]: RouteItem
}
