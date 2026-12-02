import request from 'supertest';
import { app } from '../src/app';

describe('app', () => {
  it('GET /health responde 200 com status ok', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('aplica headers de segurança do helmet', async () => {
    const response = await request(app).get('/health');

    expect(response.headers['x-content-type-options']).toBe('nosniff');
    expect(response.headers['x-powered-by']).toBeUndefined();
  });

  it('habilita CORS', async () => {
    const response = await request(app).get('/health').set('Origin', 'http://exemplo.com');

    expect(response.headers['access-control-allow-origin']).toBe('*');
  });

  it('responde 404 para rotas inexistentes', async () => {
    const response = await request(app).get('/rota-inexistente');

    expect(response.status).toBe(404);
  });
});
