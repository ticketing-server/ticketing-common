import {
  CustomError,
  type SerializedError,
} from './custom-error.js';

/**
 * Error personalizado que representa que un recurso solicitado no fue encontrado.
 *
 * Utiliza el código de estado HTTP 404 y permite serializar el mensaje del error.
 */
export class NotFoundError extends CustomError {
  /** Código de estado HTTP asociado al error. */
  readonly statusCode = 404;

  /**
   * Crea un error de recurso no encontrado.
   *
   * @param message Mensaje descriptivo del error.
   */
  constructor(message = 'Recurso no encontrado') {
    super(message);
  }

  /**
   * Convierte el error en una lista de errores serializados.
   *
   * @returns La representación serializada del error.
   */
  serializeErrors(): SerializedError[] {
    return [{ message: this.message }];
  }
}
