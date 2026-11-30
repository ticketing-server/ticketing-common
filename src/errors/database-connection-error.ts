import {
  CustomError,
  type SerializedError,
} from './custom-error.js';

/**
 * Error personalizado que representa un fallo al establecer o mantener
 * la conexión con la base de datos.
 *
 * @remarks
 * Se utiliza el código de estado HTTP 503 (Service Unavailable) para indicar
 * que el servicio no está disponible temporalmente.
 */
export class DatabaseConnectionError extends CustomError {
  /** Código de estado HTTP asociado al error. */
  readonly statusCode = 503;

  /**
   * Crea una instancia de `DatabaseConnectionError`.
   *
   * @param cause - Error o valor original que provocó el fallo de conexión.
   */
  constructor(cause?: unknown) {
    super('Fallo en la conexion a la base de datos');

    this.cause = cause;
  }

  /**
   * Convierte el error en el formato serializado enviado al cliente.
   *
   * @returns Una lista con el mensaje de error indicado al cliente.
   */
  serializeErrors(): SerializedError[] {
    return [
      {
        message: 'Servicio temporalmente no disponible',
      },
    ];
  }
}
