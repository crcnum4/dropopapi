import {Router, Request, Response} from 'express';
import _ from 'lodash';
import {Account, AccountData} from '../models';

const router = Router();

router.get('/test', async (_req: Request, res: Response) => {
  res.send("accounts endpoint")
})

router.post('/', async (req: Request, res: Response) => {
  const newAccount = req.body;
  try {
    const account = await Account.create(newAccount);

  } catch (err: any) {
    return res.json({error: err.message})
  }
})

router.get("/:wallet", async (req: Request<{wallet: string}>, res: Response) => {
  try {
    
    const account = await Account.findById(req.params.wallet);
    if (!account) {
      return res.status(404).json({error:{ message: "Not found"}});
    }
  } catch (err: any) {
    console.error(err.message);
    res.json({error: err});
  }
})

export default router;