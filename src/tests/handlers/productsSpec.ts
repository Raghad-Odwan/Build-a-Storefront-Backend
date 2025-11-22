import supertest from 'supertest';
import app from '../../server';

const request = supertest(app);
let token = '';

describe('Products Endpoints', () => {
  beforeAll(async () => {
    // Get token for authenticated routes
    const response = await request
      .post('/users/register')
      .send({
        firstname: 'ProductTest',
        lastname: 'User',
        password: 'password123'
      });
    token = response.body.token;
  });

  it('GET /products should return list of products', async () => {
    const response = await request.get('/products');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('POST /products should require authentication', async () => {
    const response = await request
      .post('/products')
      .send({
        name: 'Test Product',
        price: 29.99,
        category: 'Test'
      });
    expect(response.status).toBe(401);
  });

  it('POST /products should create a product with token', async () => {
    const response = await request
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Test Product',
        price: 29.99,
        category: 'Electronics'
      });

    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Test Product');
  });

  it('GET /products/:id should return a product', async () => {
    const response = await request.get('/products/1');
    expect(response.status).toBe(200);
    expect(response.body.id).toBe(1);
  });

  it('GET /products/category/:category should return products in category', async () => {
    const response = await request.get('/products/category/Electronics');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });
});