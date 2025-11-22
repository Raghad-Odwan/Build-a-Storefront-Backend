"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const order_1 = require("../models/order");
const auth_1 = require("../middleware/auth");
const store = new order_1.OrderStore();
const getCurrentOrderByUser = async (req, res) => {
    try {
        const order = await store.getCurrentOrderByUser(req.params.id);
        res.json(order);
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
};
const getCompletedOrdersByUser = async (req, res) => {
    try {
        const orders = await store.getCompletedOrdersByUser(req.params.id);
        res.json(orders);
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
};
const create = async (req, res) => {
    try {
        const order = {
            user_id: req.body.user_id,
            status: req.body.status || 'active'
        };
        const newOrder = await store.create(order);
        res.json(newOrder);
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
};
const addProduct = async (req, res) => {
    try {
        const orderId = req.params.id;
        const productId = req.body.product_id;
        const quantity = req.body.quantity;
        const orderProduct = await store.addProduct(quantity, orderId, productId);
        res.json(orderProduct);
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
};
const orderRoutes = (app) => {
    app.get('/users/:id/orders/current', auth_1.verifyAuthToken, getCurrentOrderByUser);
    app.get('/users/:id/orders/completed', auth_1.verifyAuthToken, getCompletedOrdersByUser);
    app.post('/orders', auth_1.verifyAuthToken, create);
    app.post('/orders/:id/products', auth_1.verifyAuthToken, addProduct);
};
exports.default = orderRoutes;
