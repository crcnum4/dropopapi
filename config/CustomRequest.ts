import { Request } from "express";
import { IncomingHttpHeaders } from "http";

export interface CustomRequest<Tbody, THeaders> extends Request{
  authenticated?: boolean,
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