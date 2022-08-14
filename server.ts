import express, {Express, Request, Response} from 'express';
import dotenv from 'dotenv';
import cors from "cors";
import {dbConnect} from './dbConnect';
import accountRouter from './routes/accounts';

dotenv.config();

dbConnect(process.env.DB_CONNECTION_URI || "a");

const app: Express = express();
const port = process.env.PORT;

app.use(cors());
app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  return res.send('Express * Typescript server');
});

app.use('/api/accounts', accountRouter)

app.listen(port, ()=> {
  console.log(` [server]: Server is running at "http://localhost:${port}"`);
})