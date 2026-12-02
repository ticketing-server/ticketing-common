import {
  CustomError,
  type SerializedError,
} from './custom-error.js';

/**
 * Error personalizado que representa un conflicto con el estado actual de un recurso.
 *
 * Utiliza el código de estado HTTP 409 y serializa el mensaje del error.
 */
export class ConflictError extends CustomError {
  /** Código de estado HTTP asociado al error. */
  readonly statusCode = 409

  /**
   * Crea un error de conflicto.
   *
   * @param message Mensaje descriptivo del error.
   */
  constructor(message = 'Resource conflict') {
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
