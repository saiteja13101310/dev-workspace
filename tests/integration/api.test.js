const request = require('supertest');
const app = require('../../src/app');

describe('Health', () => {
  it('GET /health → 200', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ status: 'ok' });
  });
});

describe('Auth', () => {
  it('register: 400 on empty body', async () => {
    expect((await request(app).post('/api/v1/auth/register').send({})).status).toBe(400);
  });
  it('register: 400 on invalid email', async () => {
    expect((await request(app).post('/api/v1/auth/register')
      .send({ name: 'X', email: 'bad', password: 'password123' })).status).toBe(400);
  });
  it('register: 400 on short password', async () => {
    expect((await request(app).post('/api/v1/auth/register')
      .send({ name: 'X', email: 'x@y.com', password: '123' })).status).toBe(400);
  });
  it('login: 400 on empty body', async () => {
    expect((await request(app).post('/api/v1/auth/login').send({})).status).toBe(400);
  });
});

describe('Users', () => {
  it('GET /users/me requires auth', async () => {
    expect((await request(app).get('/api/v1/users/me')).status).toBe(401);
  });
});

describe('Admin', () => {
  it('GET /admin/stats requires admin auth', async () => {
    expect((await request(app).get('/api/v1/admin/stats')).status).toBe(401);
  });
});

describe('Posts', () => {
  it('GET /posts returns 200', async () => {
    expect((await request(app).get('/api/v1/posts')).status).toBe(200);
  });
  it('POST /posts requires auth', async () => {
    expect((await request(app).post('/api/v1/posts')
      .send({ title: 'X', content: 'Y' })).status).toBe(401);
  });
});
