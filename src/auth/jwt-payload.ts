/**
 * Representa los datos del usuario incluidos en el payload del token JWT.
 */
export interface UserPayload {
  /**
   * Identificador único del usuario.
   */
  id: string;
  /**
   * Dirección de correo electrónico del usuario.
   */
  email: string;
}
