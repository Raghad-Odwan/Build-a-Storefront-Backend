"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const product_1 = require("../../models/product");
const store = new product_1.ProductStore();
describe('Product Model', () => {
    it('should have an index method', () => {
        expect(store.index).toBeDefined();
    });
    it('should have a show method', () => {
        expect(store.show).toBeDefined();
    });
    it('should have a create method', () => {
        expect(store.create).toBeDefined();
    });
    it('should have a getByCategory method', () => {
        expect(store.getByCategory).toBeDefined();
    });
    it('create method should add a product', async () => {
        const result = await store.create({
            name: 'Product 1',
            price: 19.99,
            category: 'Electronics'
        });
        expect(result.name).toBe('Product 1');
        expect(result.price).toBe(19.99);
    });
    it('index method should return a list of products', async () => {
        const result = await store.index();
        expect(result.length).toBeGreaterThan(0);
    });
    it('show method should return the correct product', async () => {
        const result = await store.show('1');
        expect(result.id).toBe(1);
    });
    it('getByCategory method should return products in category', async () => {
        const result = await store.getByCategory('Electronics');
        expect(result.length).toBeGreaterThan(0);
        expect(result[0].category).toBe('Electronics');
    });
});
