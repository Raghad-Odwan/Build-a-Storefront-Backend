"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_1 = require("../../models/user");
const store = new user_1.UserStore();
describe('User Model', () => {
    it('should have an index method', () => {
        expect(store.index).toBeDefined();
    });
    it('should have a show method', () => {
        expect(store.show).toBeDefined();
    });
    it('should have a create method', () => {
        expect(store.create).toBeDefined();
    });
    it('should have an authenticate method', () => {
        expect(store.authenticate).toBeDefined();
    });
    it('create method should add a user', async () => {
        const result = await store.create({
            firstname: 'John',
            lastname: 'Doe',
            password: 'password123'
        });
        expect(result.firstname).toBe('John');
        expect(result.lastname).toBe('Doe');
    });
    it('index method should return a list of users', async () => {
        const result = await store.index();
        expect(result.length).toBeGreaterThan(0);
    });
    it('show method should return the correct user', async () => {
        const result = await store.show('1');
        expect(result.id).toBe(1);
    });
    it('authenticate method should return user when credentials are correct', async () => {
        const result = await store.authenticate('John', 'password123');
        expect(result).toBeDefined();
        if (result) {
            expect(result.firstname).toBe('John');
        }
    });
    it('authenticate method should return null when credentials are incorrect', async () => {
        const result = await store.authenticate('John', 'wrongpassword');
        expect(result).toBeNull();
    });
});
