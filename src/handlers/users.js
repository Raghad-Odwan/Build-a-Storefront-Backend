"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_1 = require("../models/user");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const auth_1 = require("../middleware/auth");
const store = new user_1.UserStore();
const { TOKEN_SECRET } = process.env;
const index = async (_req, res) => {
    try {
        const users = await store.index();
        res.json(users);
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
};
const show = async (req, res) => {
    try {
        const user = await store.show(req.params.id);
        res.json(user);
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
};
const create = async (req, res) => {
    try {
        const user = {
            firstname: req.body.firstname,
            lastname: req.body.lastname,
            password: req.body.password
        };
        const newUser = await store.create(user);
        const token = jsonwebtoken_1.default.sign({ user: newUser }, TOKEN_SECRET);
        res.json({ user: newUser, token });
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
};
const authenticate = async (req, res) => {
    try {
        const { firstname, password } = req.body;
        const user = await store.authenticate(firstname, password);
        if (!user) {
            res.status(401).json({ error: 'Invalid credentials' });
            return;
        }
        const token = jsonwebtoken_1.default.sign({ user }, TOKEN_SECRET);
        res.json({ user, token });
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
};
const userRoutes = (app) => {
    app.get('/users', auth_1.verifyAuthToken, index);
    app.get('/users/:id', auth_1.verifyAuthToken, show);
    app.post('/users/register', create);
    app.post('/users/login', authenticate);
};
exports.default = userRoutes;
