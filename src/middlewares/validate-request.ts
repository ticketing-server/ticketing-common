import type { RequestHandler } from 'express'
import type { ZodType } from 'zod'
import { RequestValidationError } from '../errors/request-validation-error.js'
import type { SerializedError } from '../errors/custom-error.js'

/**
 * Crea un middleware de Express que valida el cuerpo de una petición con un esquema de Zod.
 *
 * @param schema Esquema de Zod utilizado para analizar y validar `req.body`.
 * @returns Middleware que reemplaza `req.body` con los datos validados o pasa un
 * `RequestValidationError` al siguiente middleware si la validación falla.
 */
export const validateRequest = (schema: ZodType): RequestHandler => {
  return async (req, _res, next): Promise<void> => {
    const result = await schema.safeParseAsync(req.body)

    if (!result.success) {
      const errors = result.error.issues.map((issue): SerializedError => ({
        message: issue.message,
        ...(issue.path.length > 0 ? { field: issue.path.map(String).join('.') } : {}),
      }))

      next(new RequestValidationError(errors))

      return
    }

    req.body = result.data

    next()
  }
}
