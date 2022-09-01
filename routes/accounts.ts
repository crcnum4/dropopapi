import {Router, Response, Request} from 'express';
import {Account, IAccount} from '../models';
import { IncomingHttpHeaders } from "http";
import { PublicKey } from '@solana/web3.js';
import { INonce, Nonce } from '../models';
import { verify } from 'crypto';
import b58 from 'bs58';
import nacl from 'tweetnacl';
import { CustomRequest, AuthHeaders } from '../config/CustomRequest';
import { sigAuth } from '../middleware/sigAuth';

const router = Router();

router.get('/test', async (_req: Request, res: Response) => {
  res.send("accounts endpoint")
})

router.post('/', async (req: Request<{}, {}, IAccount>, res: Response) => {

  console.log('create', req.body.wallet)

  try {
    if (!req.body.wallet || req.body.wallet === "null") {
      return res.status(400).json({message: "Invalid wallet key"})
    }

    let account = await Account.findOneAndUpdate({wallet: req.body.wallet}, {wallet: req.body.wallet}, {upsert: true});
    if (!account) {
      return res.status(500).json({message: "SERVER ERROR REGISTERING WALLET FOR SITE AUTHENTICATION"})
    }

    let newNonce:INonce = {
      pubkey: new PublicKey(account?.wallet), 
      nonce: Math.floor(Math.random() * (999_999_999 - 100_000_000) + 10_000),
    }

    const nonce = await Nonce.create(newNonce);
    res.json(nonce);

  } catch (err: any) {
    return res.json({error: err.message})
  }
})

router.get("/myDetails", sigAuth, async (req: CustomRequest<{}, AuthHeaders>, res: Response) => {

  if (!req.auth || !req.auth.authenticated) {
    return res.status(401).json({message: "Failed to validate signature."})
  }

  try {
    const account = await Account.findOne({wallet: req.headers['drop-pubkey']});
    if (!account) {
      return res.status(404).json({error:{ message: "Not found"}});
    }
    console.log(account);
    return res.json(account);
  } catch (err: any) {
    console.error(err.message);
    return res.json({error: err});
  }
})

interface UpdateBody {
  walletAlias?: string;
  ownerFname: string;
  ownerLname: string;
  password?: string;
}

router.post('/update', sigAuth, async (req: CustomRequest<UpdateBody, AuthHeaders>, res: Response) => {
  if (!req.auth || !req.auth.authenticated) {
    return res.status(401).json({message: "Failed to validate signature."})
  }

  if (!req.headers['drop-pubkey']) {
    return res.status(400).json({message: "missing pubkey"})
  }

  const updateObject: IAccount = {
    wallet: req.headers['drop-pubkey'],
  }


  const updated = await Account.findOneAndUpdate(
    {wallet: req.headers["drop-pubkey"]},
    req.body,
    {new: true}
  )

  return res.json(updated);

})

export default router;
