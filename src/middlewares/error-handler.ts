import type { ErrorRequestHandler } from 'express'
import { CustomError } from '../errors/custom-error.js'

/**
 * Middleware de Express encargado de gestionar los errores ocurridos durante
 * el procesamiento de una solicitud HTTP.
 *
 * Si la respuesta ya fue enviada, delega el error al siguiente middleware.
 * Los errores personalizados se responden con su código de estado y formato
 * serializado; cualquier otro error se registra y se responde como un error
 * interno del servidor.
 *
 * @param error Error recibido por el middleware de Express.
 * @param _req Solicitud HTTP que originó el error.
 * @param res Respuesta HTTP utilizada para enviar la respuesta de error.
 * @param next Función para delegar al siguiente middleware.
 * @returns No devuelve ningún valor.
 */
export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, next): void => {
  if (res.headersSent) {
    next(error)

    return
  }

  if (error instanceof CustomError) {
    res.status(error.statusCode).json({
      errors: error.serializeErrors(),
    })

    return
  }

  console.error(error)

  res.status(500).json({
    errors: [
      {
        message: 'Internal server error',
      },
    ],
  })
}
