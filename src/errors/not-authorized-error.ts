import {
  CustomError,
  type SerializedError,
} from './custom-error.js';

/**
 * Error personalizado utilizado cuando el usuario no está autorizado
 * para realizar una operación.
 *
 * @remarks
 * Define el código de estado HTTP 401 y serializa el mensaje del error
 * para que pueda enviarse como respuesta de la API.
 */
export class NotAuthorizedError extends CustomError {
  /** Código de estado HTTP asociado al error. */
  readonly statusCode = 401;

  /**
   * Crea una instancia del error de falta de autorización.
   *
   * @param message - Mensaje descriptivo del error.
   */
  constructor(message = 'No autenticado') {
    super(message);
  }

  /**
   * Convierte el error en el formato serializado utilizado por la API.
   *
   * @returns Una lista con el mensaje de error serializado.
   */
  serializeErrors(): SerializedError[] {
    return [{ message: this.message }];
  }
}
