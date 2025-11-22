"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const order_1 = require("../../models/order");
const store = new order_1.OrderStore();
describe('Order Model', () => {
    it('should have an index method', () => {
        expect(store.index).toBeDefined();
    });
    it('should have a show method', () => {
        expect(store.show).toBeDefined();
    });
    it('should have a create method', () => {
        expect(store.create).toBeDefined();
    });
    it('should have an addProduct method', () => {
        expect(store.addProduct).toBeDefined();
    });
    it('should have a getCurrentOrderByUser method', () => {
        expect(store.getCurrentOrderByUser).toBeDefined();
    });
    it('should have a getCompletedOrdersByUser method', () => {
        expect(store.getCompletedOrdersByUser).toBeDefined();
    });
    it('create method should add an order', async () => {
        const result = await store.create({
            user_id: 1,
            status: 'active'
        });
        expect(result.user_id).toBe(1);
        expect(result.status).toBe('active');
    });
    it('index method should return a list of orders', async () => {
        const result = await store.index();
        expect(result.length).toBeGreaterThan(0);
    });
    it('show method should return the correct order', async () => {
        const result = await store.show('1');
        expect(result.id).toBe(1);
    });
    it('addProduct method should add a product to order', async () => {
        const result = await store.addProduct(2, '1', '1');
        expect(result.order_id).toBe(1);
        expect(result.product_id).toBe(1);
        expect(result.quantity).toBe(2);
    });
    it('getCurrentOrderByUser should return active order', async () => {
        const result = await store.getCurrentOrderByUser('1');
        expect(result.status).toBe('active');
    });
});
