import {Router, Response, Request} from 'express';
import _ from 'lodash';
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

  console.log('details')
  console.log(req.authenticated);

  if (!req.authenticated) {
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

router.post('/update', async (req: CustomRequest<UpdateBody, AuthHeaders>, res: Response) => {
  const endpoint = '/accounts/update';
  const method = req.method;
  console.log(req.baseUrl)
  
  const nonce = Nonce.find({pubkey: req.headers["drop-pubkey"], nonce: req.headers["drop-nonce"]})

  if (!nonce) {
    return res.status(401).json({message: "Nonce mismatch"});
  }
  if (
    !req.headers['drop-pubkey'] || 
    !req.headers["drop-nonce"] || 
    !req.headers['drop-signature'] || 
    !req.headers['drop-timestamp']
  ) {
    return res.status(401).json({message: 'missing headers'})
  }

  const sig = req.headers['drop-signature'];
  const message = `Authenticate to get wallet detalis\n${method}${endpoint}${req.headers['drop-timestamp']}${req.headers['drop-nonce']}`

  const verified = nacl.sign.detached.verify(
    new TextEncoder().encode(message),
    b58.decode(sig),
    new PublicKey(req.headers['drop-pubkey']).toBytes(),
  )

  if (!verified) {
    return res.status(401).json({message: "Failed to validate signature."})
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
