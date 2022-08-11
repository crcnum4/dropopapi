import { PublicKey } from "@solana/web3.js";
import {Schema, Model, model, ObjectId} from 'mongoose'

export interface IRoyaltyArt {
  name: string,
  symbol?: string,
  uri: string,
  resaleFee: number,
  nft: ObjectId,
}

type RoyaltyArtModel = Model<IRoyaltyArt>;

const royaltyArtSchema = new Schema<IRoyaltyArt, RoyaltyArtModel>({
  name: String,
  symbol: String,
  uri: String,
  resaleFee: Number,
  nft: {type: Schema.Types.ObjectId, ref: "nfts"}
})

export const RoyaltyArt = model<IRoyaltyArt, RoyaltyArtModel>('royalty_arts', royaltyArtSchema);