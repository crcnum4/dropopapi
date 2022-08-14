import { PublicKey } from "@solana/web3.js";
import { Schema, Model, model } from "mongoose";

export interface INonce {
  pubkey: PublicKey,
  nonce: number,
  expiration?: Date,
}

type NonceModel = Model<INonce>;

const nonceSchema = new Schema<INonce, NonceModel>({
  pubkey: {type: String, required: true},
  nonce: {type: Number, required: true},
  expiration: {type: Date, default: () => {
    return new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000);
  }}
})

export const Nonce = model<INonce, NonceModel>("nonce", nonceSchema);