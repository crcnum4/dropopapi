import { PublicKey } from "@solana/web3.js";
import { Schema, model, Model, ObjectId  } from "mongoose";

// 2 types of sales:
// unminted collection sales. The NFT does not exist and must be minted by
// the user. This will be a striaght purchase contract after minting the NFT.
// this is a direct purchase from the creator.

// minted escrow sale
// the NFT exists and was put up for sale via an escrow contract.
// the user purchases the NFT via the escrow contract.
// may not be a creator sale and could be secondary.

export interface ISale {
  nft: ObjectId,
  minted: boolean,
  price: number,
  unit: string,
  owner: PublicKey,
  escrow: PublicKey | null,
  collection: ObjectId | null,
}

type SaleModel = Model<ISale>;

const saleSchema = new Schema<ISale, SaleModel>({
  nft: {type: Schema.Types.ObjectId, ref: "nfts"},
  minted: Boolean,
  price: Number,
  unit: String,
  owner: String,
  escrow: String,
  collection: {type: Schema.Types.ObjectId, ref:"collections"},
})

export const Sale = model<ISale, SaleModel>("sales", saleSchema);