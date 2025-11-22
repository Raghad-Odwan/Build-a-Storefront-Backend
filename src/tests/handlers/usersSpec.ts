import supertest from 'supertest';
import app from '../../server';

const request = supertest(app);
let token = '';

describe('Users Endpoints', () => {
  it('POST /users/register should create a new user', async () => {
    const response = await request
      .post('/users/register')
      .send({
        firstname: 'Test',
        lastname: 'User',
        password: 'password123'
      });

    expect(response.status).toBe(200);
    expect(response.body.user.firstname).toBe('Test');
    token = response.body.token;
  });

  it('POST /users/login should authenticate user', async () => {
    const response = await request
      .post('/users/login')
      .send({
        firstname: 'Test',
        password: 'password123'
      });

    expect(response.status).toBe(200);
    expect(response.body.token).toBeDefined();
  });

  it('GET /users should require authentication', async () => {
    const response = await request.get('/users');
    expect(response.status).toBe(401);
  });

  it('GET /users should return list of users with token', async () => {
    const response = await request
      .get('/users')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('GET /users/:id should require authentication', async () => {
    const response = await request.get('/users/1');
    expect(response.status).toBe(401);
  });

  it('GET /users/:id should return user with token', async () => {
    const response = await request
      .get('/users/1')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(1);
  });
});