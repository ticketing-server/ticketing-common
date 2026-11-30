import {
  CustomError,
  type SerializedError,
} from './custom-error.js';

/**
 * Representa un error producido cuando la solicitud del cliente es inválida.
 *
 * @remarks
 * El estado HTTP asociado a este error es 400 (Bad Request).
 */
export class BadRequestError extends CustomError {
  /** Código de estado HTTP asociado al error. */
  readonly statusCode = 400;

  /**
   * Crea una instancia de `BadRequestError`.
   *
   * @param message - Descripción del error de la solicitud.
   */
  constructor(message: string) {
    super(message);
  }

  /**
   * Convierte el error en un formato serializable para la respuesta HTTP.
   *
   * @returns Una lista con el mensaje de error serializado.
   */
  serializeErrors(): SerializedError[] {
    return [{ message: this.message }];
  }
}
