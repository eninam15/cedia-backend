// response messages

export enum Messages {
  // Excepciones genéricas
  EXCEPTION_BAD_REQUEST = 'La solicitud no se puede completar debido a errores de validación.',
  EXCEPTION_UNAUTHORIZED = 'Usuario no autorizado.',
  EXCEPTION_FORBIDDEN = 'No tienes permiso para realizar la acción sobre el recurso solicitado.',
  EXCEPTION_NOT_FOUND = 'Recurso no encontrado.',
  EXCEPTION_PRECONDITION_FAILED = 'La solicitud no cumple con una condición previa.',
  EXCEPTION_DEFAULT = 'Ocurrió un error desconocido.',
  EXCEPTION_REFRESH_TOKEN_NOT_FOUND = 'Sesión finalizada.',
  EXCEPTION_REFRESH_TOKEN_EXPIRED = 'Sesión expirada por inactividad.',
  EXCEPTION_INTERNAL_SERVER_ERROR = 'Ocurrió un error interno.',
  EXCEPTION_OWN_ACCOUNT_ACTION = 'No tienes permiso para realizar esta acción en tu propia cuenta.',

  // Mensajes de éxito genéricos
  SUCCESS_DEFAULT = '¡Tarea completada con éxito!',
  SUCCESS_LIST = 'Registros obtenidos con éxito.',
  SUCCESS_CREATE = 'Registro creado con éxito.',
  SUCCESS_UPDATE = 'Registro actualizado con éxito.',
  SUCCESS_DELETE = 'Registro eliminado con éxito.',

  // Mensajes de lógica de negocios
  SUCCESS_RESTART_PASSWORD = 'Se ha enviado una nueva contraseña por correo.',
  SUCCESS_RESEND_MAIL_ACTIVATION = 'Se ha enviado un nuevo correo de activación.',
  SUCCESS_ACCOUNT_UNLOCK = 'Cuenta desbloqueada exitosamente.',
  INVALID_USER_CREDENTIALS = 'Credenciales de usuario inválidas.',
  NO_PERMISSION_USER = 'El usuario no tiene roles asignados.',
  INVALID_USER = 'El usuario no existe o no tiene un estado válido.',
  INVALID_ENTIDAD = 'La entidad no existe o no tiene un estado válido.',
  CODIGO_ENTIDAD_REPETIDO = 'El código entidad ya existe registrado, este debe se único.',
  CODIGO_ENTIDAD_VACIO = 'El código entidad debe tener un valor',
  INVALID_CREDENTIALS = 'Credenciales incorrectas.',
  INACTIVE_USER = 'El usuario está inactivo.',
  PENDING_USER = 'El usuario está pendiente de activación. Revisa tu correo electrónico.',
  INACTIVE_PERSON = 'El registro de persona está inactivo.',
  INVALID_PASSWORD_SCORE = 'La nueva contraseña no cumple con el nivel de seguridad necesario.',
  USER_BLOCKED = 'El usuario ha sido bloqueado debido a demasiados intentos fallidos de inicio de sesión. Revisa tu correo electrónico.',
  SUBJECT_EMAIL_ACCOUNT_ACTIVE = 'Generación de credenciales.',
  SUBJECT_EMAIL_ACCOUNT_RECOVERY = 'Revisa tu bandeja de correo. Enviamos un enlace para que puedas recuperar tu cuenta.',
  SUBJECT_EMAIL_ACCOUNT_RESET = 'Restauración de contraseña.',
  SUBJECT_EMAIL_ACCOUNT_LOCKED = 'Bloqueo temporal de cuenta.',
  EXISTING_USER = 'Ya existe un usuario registrado con el mismo número de documento.',
  EXISTING_EMAIL = 'Ya existe un usuario registrado con el mismo correo electrónico.',
  NEW_USER_ACCOUNT = '¡Usuario creado exitosamente!',
  NEW_USER_ACCOUNT_VERIFY = 'Activación de cuenta.',
  ACCOUNT_ACTIVED_SUCCESSFULLY = '¡Activación de cuenta exitosa!',
  NO_PERMISSION_FOUND = 'Rol no encontrado.',

  //Mensajes para tabla Sector
  INVALID_SECTOR = 'El sector no existe o no tiene un estado válido.',
  CODIGO_SECTOR_REPETIDO = 'El código de ficha ya existe registrado, este debe se único',
  CODIGO_SECTOR_VACIO = 'El código  de ficha debe tener un valor',
  //Mensajes para SubSector
  INVALID_SUB_SECTOR = 'El sub sector no existe o no tiene un estado válido.',
  CODIGO_SUB_SECTOR_REPETIDO = 'El código sub sector ya existe registrado, este debe se único',
  CODIGO_SUB_SECTOR_VACIO = 'El código sub sector debe tener un valor',
  //Mensajes para Variables
  INVALID_VARIABLES = 'La variable no existe o no tiene un estado válido.',
   //Mensajes para Items
   INVALID_ITEMS = 'El Item no existe o no tiene un estado válido.',
   //Mensaje para entidad variable
   INVALID_ENTIDAD_VARIABLE = 'Los registros no existe o no tienen un estado válido.',
    //Mensajes para entidadVariables
    INVALID_CARGA_ENTIDAD_VARIABLE = 'No se encuuentran registros de carga para esta variable.',
  // Parámetros
  REPEATED_PARAMETER = 'Parámetro repetido.',
}
