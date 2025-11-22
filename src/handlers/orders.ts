import express, { Request, Response } from 'express';
import { Order, OrderStore } from '../models/order';
import { verifyAuthToken } from '../middleware/auth';

const store = new OrderStore();

const getCurrentOrderByUser = async (req: Request, res: Response) => {
  try {
    const order = await store.getCurrentOrderByUser(req.params.id);
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
};

const getCompletedOrdersByUser = async (req: Request, res: Response) => {
  try {
    const orders = await store.getCompletedOrdersByUser(req.params.id);
    res.json(orders);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
};

const create = async (req: Request, res: Response) => {
  try {
    const order: Order = {
      user_id: req.body.user_id,
      status: req.body.status || 'active'
    };

    const newOrder = await store.create(order);
    res.json(newOrder);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
};

const addProduct = async (req: Request, res: Response) => {
  try {
    const orderId = req.params.id;
    const productId = req.body.product_id;
    const quantity = req.body.quantity;

    const orderProduct = await store.addProduct(quantity, orderId, productId);
    res.json(orderProduct);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
};

const orderRoutes = (app: express.Application) => {
  app.get('/users/:id/orders/current', verifyAuthToken, getCurrentOrderByUser);
  app.get('/users/:id/orders/completed', verifyAuthToken, getCompletedOrdersByUser);
  app.post('/orders', verifyAuthToken, create);
  app.post('/orders/:id/products', verifyAuthToken, addProduct);
};

export default orderRoutes;