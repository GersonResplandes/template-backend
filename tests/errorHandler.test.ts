import express from 'express';
import request from 'supertest';
import { z } from 'zod';
import { errorHandler } from '../src/middlewares/errorHandler';
import { AppError } from '../src/utils/AppError';
import { logger } from '../src/infra/logger';

function buildApp(error: Error) {
  const app = express();
  app.get('/', () => {
    throw error;
  });
  app.use(errorHandler);
  return app;
}

describe('errorHandler', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('retorna o status e a mensagem de um AppError', async () => {
    const response = await request(buildApp(new AppError('Recurso não encontrado', 404))).get('/');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ status: 'error', message: 'Recurso não encontrado' });
  });

  it('retorna 400 com os detalhes de um ZodError', async () => {
    const result = z.object({ email: z.string().email() }).safeParse({ email: 'invalido' });
    if (result.success) throw new Error('o schema deveria falhar');

    const response = await request(buildApp(result.error)).get('/');

    expect(response.status).toBe(400);
    expect(response.body.status).toBe('error');
    expect(response.body.message).toBe('Validation error');
    expect(response.body.issues.email).toBeDefined();
  });

  it('retorna 500 sem vazar detalhes e registra o erro no logger', async () => {
    const logSpy = jest.spyOn(logger, 'error').mockImplementation(() => logger);
    const error = new Error('falha de conexão com o banco');

    const response = await request(buildApp(error)).get('/');

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ status: 'error', message: 'Internal server error' });
    expect(JSON.stringify(response.body)).not.toContain('banco');
    expect(logSpy).toHaveBeenCalledWith(error);
  });
});
