import express, { Request, Response } from 'express';
import { User, UserStore } from '../models/user';
import jwt from 'jsonwebtoken';
import { verifyAuthToken } from '../middleware/auth';

const store = new UserStore();
const { TOKEN_SECRET } = process.env;

const index = async (_req: Request, res: Response) => {
  try {
    const users = await store.index();
    res.json(users);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
};

const show = async (req: Request, res: Response) => {
  try {
    const user = await store.show(req.params.id);
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
};

const create = async (req: Request, res: Response) => {
  try {
    const user: User = {
      firstname: req.body.firstname,
      lastname: req.body.lastname,
      password: req.body.password
    };

    const newUser = await store.create(user);
    const token = jwt.sign({ user: newUser }, TOKEN_SECRET as string);
    res.json({ user: newUser, token });
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
};

const authenticate = async (req: Request, res: Response) => {
  try {
    const { firstname, password } = req.body;
    const user = await store.authenticate(firstname, password);
    
    if (!user) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }
    
    const token = jwt.sign({ user }, TOKEN_SECRET as string);
    res.json({ user, token });
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
};

const userRoutes = (app: express.Application) => {
  app.get('/users', verifyAuthToken, index);
  app.get('/users/:id', verifyAuthToken, show);
  app.post('/users/register', create);
  app.post('/users/login', authenticate);
};

export default userRoutes;