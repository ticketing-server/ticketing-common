import { describe, expect, it } from 'vitest';
import {
  BadRequestError,
  CustomError,
} from '../../../src/errors/index.js';

describe('BadRequestError', () => {
  it('deberia retornar el código de estado HTTP 400', () => {
    // Arrange
    const error = new BadRequestError('Invalid request');

    // Act
    const statusCode = error.statusCode;

    // Assert
    expect(statusCode).toBe(400);
  });

  it('deberia serializar el mensaje de error', () => {
    // Arrange
    const error = new BadRequestError('Invalid request');

    // Act
    const result = error.serializeErrors();

    // Assert
    expect(result).toEqual([
      {
        message: 'Invalid request',
      },
    ]);
  });

  it('deberia extender CustomError', () => {
    const error = new BadRequestError('Invalid request');

    expect(error).toBeInstanceOf(CustomError);
    expect(error).toBeInstanceOf(Error);
  });
});
