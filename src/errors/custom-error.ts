/**
 * Representa un error serializable que puede enviarse en una respuesta HTTP.
 */
export interface SerializedError {
  /** Mensaje descriptivo del error. */
  message: string;
  /** Campo relacionado con el error, si aplica. */
  field?: string;
}

/**
 * Clase base abstracta para los errores personalizados de la aplicación.
 *
 * Proporciona el código de estado HTTP y la información necesaria para
 * serializar los errores que se devolverán al cliente.
 */
export abstract class CustomError extends Error {
  /** Código de estado HTTP asociado al error. */
  abstract readonly statusCode: number;

  /**
   * Crea una instancia de un error personalizado.
   *
   * @param message Mensaje descriptivo del error.
   */
  constructor(message: string) {
    super(message);

    this.name = new.target.name;
  }

  /**
   * Convierte el error en una lista de errores serializables.
   *
   * @returns Los errores preparados para enviarse al cliente.
   */
  abstract serializeErrors(): SerializedError[];
}
