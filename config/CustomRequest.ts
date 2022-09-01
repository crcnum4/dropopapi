import { PublicKey } from "@solana/web3.js";
import { Request } from "express";
import { IncomingHttpHeaders } from "http";
import { ObjectId } from "mongoose";

export interface CustomRequest<Tbody, THeaders, TParams = {}> extends Request<TParams>{
  auth?: {
    authenticated: boolean,
    pubkey: PublicKey,
    id: ObjectId,
  }
  body: Tbody,
  headers: IncomingHttpHeaders & THeaders,
}

export interface AuthHeaders {
  "drop-pubkey"?: string,
  "drop-nonce"?: string,
  'drop-signature'?: string,
  'drop-timestamp'?: string,
  'drop-usertext'?: string,
}