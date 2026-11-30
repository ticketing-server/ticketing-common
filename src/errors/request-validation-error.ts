import {
  CustomError,
  type SerializedError,
} from './custom-error.js';

/**
 * Error personalizado que representa una solicitud con datos no válidos.
 * Utiliza el código de estado HTTP 400 y conserva los errores de validación serializados.
 */
export class RequestValidationError extends CustomError {
  /** Código de estado HTTP asociado al error de validación. */
  readonly statusCode = 400;

  /**
   * Crea un error de validación de solicitud.
   *
   * @param errors - Lista de errores de validación serializados.
   */
  constructor(
    private readonly errors: SerializedError[],
  ) {
    super('Validación de la solicitud fallida');
  }

  /**
   * Devuelve los errores de validación en su formato serializado.
   *
   * @returns Lista de errores de validación serializados.
   */
  serializeErrors(): SerializedError[] {
    return this.errors;
  }
}