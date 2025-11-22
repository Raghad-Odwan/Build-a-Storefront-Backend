import express, { Request, Response } from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import userRoutes from './handlers/users';
import productRoutes from './handlers/products';
import orderRoutes from './handlers/orders';

const app: express.Application = express();
const address: string = '0.0.0.0:3000';

app.use(bodyParser.json());
app.use(cors());

app.get('/', (req: Request, res: Response) => {
  res.send('Welcome to Storefront API!');
});

userRoutes(app);
productRoutes(app);
orderRoutes(app);

app.listen(3000, () => {
  console.log(`Starting app on: ${address}`);
});

export default app;