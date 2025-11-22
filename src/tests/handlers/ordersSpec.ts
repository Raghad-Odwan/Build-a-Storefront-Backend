import supertest from 'supertest';
import app from '../../server';

const request = supertest(app);
let token = '';

describe('Orders Endpoints', () => {
  beforeAll(async () => {
    const response = await request
      .post('/users/register')
      .send({
        firstname: 'OrderTest',
        lastname: 'User',
        password: 'password123'
      });
    token = response.body.token;
  });

  it('POST /orders should require authentication', async () => {
    const response = await request
      .post('/orders')
      .send({
        user_id: 1,
        status: 'active'
      });
    expect(response.status).toBe(401);
  });

  it('POST /orders should create an order with token', async () => {
    const response = await request
      .post('/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({
        user_id: 1,
        status: 'active'
      });
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('active');
  });

  it('GET /users/:id/orders/current should require authentication', async () => {
    const response = await request.get('/users/1/orders/current');
    expect(response.status).toBe(401);
  });

  it('GET /users/:id/orders/current should return current order', async () => {
    const response = await request
      .get('/users/1/orders/current')
      .set('Authorization', `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('active');
  });

  it('GET /users/:id/orders/completed should require authentication', async () => {
    const response = await request.get('/users/1/orders/completed');
    expect(response.status).toBe(401);
  });

  it('POST /orders/:id/products should add product to order', async () => {
    await request
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Test Product',
        price: '19.99',
        category: 'Electronics'
      });

    const orderResponse = await request
      .post('/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({
        user_id: 1,
        status: 'active'
      });

    const orderId = orderResponse.body.id;

    const response = await request
      .post(`/orders/${orderId}/products`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        product_id: 1,
        quantity: 3
      });
    expect(response.status).toBe(200);
    expect(response.body.quantity).toBe(3);
  });
});