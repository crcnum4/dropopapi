import { PublicKey } from '@solana/web3.js';
import base58 from 'bs58';
import { NextFunction, Response } from 'express';
import nacl from 'tweetnacl';
import { AuthHeaders, CustomRequest } from '../config/CustomRequest';
import { Nonce } from '../models';

export const sigAuth = (req: CustomRequest<any, AuthHeaders>, res: Response, next: NextFunction) => {
  const endpoint = req.originalUrl;
  const method = req.method;

  if (
    !req.headers['drop-pubkey'] || 
    !req.headers["drop-nonce"] || 
    !req.headers['drop-signature'] || 
    !req.headers['drop-timestamp'] ||
    !req.headers['drop-usertext']
  ) {
    return res.status(401).json({message: 'missing headers'})
  }
  const nonceStr = req.headers['drop-nonce'];
  const sig = req.headers['drop-signature']
  const pubkeyStr = req.headers["drop-pubkey"];
  const timestamp = req.headers['drop-timestamp'];
  const userText = req.headers['drop-usertext'];

  const nonce = Nonce.find({pubkey: pubkeyStr, nonce: nonceStr})

  if (!nonce) {
    return res.status(401).json({message: "Nonce mismatch"});
  }

  const message = `${userText}\n${method}${endpoint}${timestamp}${nonceStr}`

  console.log(message);

  req.authenticated = nacl.sign.detached.verify(
    new TextEncoder().encode(message),
    base58.decode(sig),
    new PublicKey(pubkeyStr).toBytes(),
  )
  
  next();
}