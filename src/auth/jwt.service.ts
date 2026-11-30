import { SignJWT, jwtVerify } from 'jose'
import { z } from 'zod'
import type { UserPayload } from './jwt-payload.js'

/**
 * Configuración necesaria para crear y validar tokens JWT.
 */
export interface JwtConfig {
  /** Clave secreta utilizada para firmar y verificar los tokens. */
  secret: string
  /** Emisor esperado en los tokens. */
  issuer: string
  /** Audiencia esperada en los tokens. */
  audience: string
}

/**
 * Esquema de validación para los datos de usuario contenidos en el token.
 */
const userPayloadSchema = z.object({
  sub: z.string().min(1),
  email: z.email(),
})

/**
 * Servicio para firmar y verificar tokens JWT mediante el algoritmo HS256.
 */
export class JwtService {
  /** Clave secreta codificada como una secuencia de bytes. */
  private readonly secret: Uint8Array

  /**
   * Crea una nueva instancia del servicio JWT.
   *
   * @param config Configuración del emisor, la audiencia y la clave secreta.
   * @throws {Error} Si la clave secreta tiene menos de 32 bytes.
   */
  constructor(private readonly config: JwtConfig) {
    this.secret = new TextEncoder().encode(config.secret)

    if (this.secret.byteLength < 32) {
      throw new Error('La clave secreta JWT debe contener al menos 32 bytes')
    }
  }

  /**
   * Firma un token JWT con los datos del usuario.
   *
   * @param user Usuario cuyos identificador y correo se incluirán en el token.
   * @returns Una promesa que resuelve con el token JWT firmado.
   */
  async sign(user: UserPayload): Promise<string> {
    return new SignJWT({
      email: user.email,
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setSubject(user.id)
      .setIssuer(this.config.issuer)
      .setAudience(this.config.audience)
      .setIssuedAt()
      .setExpirationTime('1h')
      .sign(this.secret)
  }

  /**
   * Verifica la firma, el emisor, la audiencia y las reclamaciones del token.
   *
   * @param token Token JWT que se desea verificar.
   * @returns Una promesa que resuelve con los datos validados del usuario.
   * @throws Si el token no es válido, ha expirado o contiene datos incorrectos.
   */
  async verify(token: string): Promise<UserPayload> {
    const { payload } = await jwtVerify(token, this.secret, {
      algorithms: ['HS256'],
      issuer: this.config.issuer,
      audience: this.config.audience,
      requiredClaims: ['sub', 'iat', 'exp'],
    })

    const result = userPayloadSchema.parse(payload)

    return {
      id: result.sub,
      email: result.email,
    }
  }
}
