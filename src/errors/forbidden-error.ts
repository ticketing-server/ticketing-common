import {
  CustomError,
  type SerializedError,
} from './custom-error.js';

/**
 * Error personalizado que representa la falta de permisos para realizar una operación.
 *
 * Utiliza el código de estado HTTP 403 y serializa el mensaje del error.
 */
export class ForbiddenError extends CustomError {
  /** Código de estado HTTP asociado al error. */
  readonly statusCode = 403

  /**
   * Crea un error de acceso prohibido.
   *
   * @param message Mensaje descriptivo del error.
   */
  constructor(message = 'Forbidden') {
    super(message)
  }

  /**
   * Convierte el error en una lista de errores serializados.
   *
   * @returns La representación serializada del error.
   */
  serializeErrors(): SerializedError[] {
    return [{ message: this.message }]
  }
}
