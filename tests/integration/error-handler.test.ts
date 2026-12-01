import express from 'express';
import request from 'supertest';

import { describe, expect, it } from 'vitest';

import {
  BadRequestError,
  errorHandler,
} from '../../src/index.js';

describe('Middleware de manejo de errores', () => {
  it('deberia manejar errores personalizados asincrónicos', async () => {
    // Arrange
    const app = express();

    app.get('/test', async () => {
      await Promise.resolve();

      throw new BadRequestError('Invalid request');
    });

    app.use(errorHandler);

    // Act
    const response = await request(app).get('/test');

    // Assert
    expect(response.status).toBe(400);

    expect(response.body).toEqual({
      errors: [
        {
          message: 'Invalid request',
        },
      ],
    });
  });
});
