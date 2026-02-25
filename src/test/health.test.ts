import request from 'supertest';
import app from '../app';

describe('GET /health', () => {
  it('✅ retorna 200 con status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});

describe('Ruta inexistente', () => {
  it('❌ retorna 404 para rutas no definidas', async () => {
    const res = await request(app).get('/ruta-que-no-existe');
    expect(res.status).toBe(404);
    expect(res.body.error).toBeDefined();
  });
});
