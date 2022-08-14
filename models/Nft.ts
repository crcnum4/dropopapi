import { PublicKey } from '@solana/web3.js';
import mongoose, {model, Model, ObjectId, Schema} from 'mongoose';
import { Kind, RoyaltyData, UpdateType } from '../types';
import { IRoyaltyArt, RoyaltyArt } from './RoyaltyArt';

export interface INft {
  kind: Kind,
  mint: PublicKey | null,
  pda: PublicKey | null,
  updateType: UpdateType,
  collectionKey: PublicKey | null,
  minted: boolean,
  active: boolean,
  metadata: ObjectId,
}

interface INftMethods {
  getMetadata(): IRoyaltyArt | null,
}

type NftModel = Model<INft, {}, INftMethods>;

const nftSchema = new Schema<INft, NftModel, INftMethods>({
  kind: Number,
  mint: String,
  pda: String,
  updateType: Number,
  collectionKey: String,
  minted: Boolean,
  active: Boolean,
  metadata: Schema.Types.ObjectId,
})  

nftSchema.method('getMetadata', async function getMetadata() {
  // TODO add switch for other NFT types once released based on Kind.

  switch(this.kind) {
    case Kind.RoyaltyResaleArt:
      return await RoyaltyArt.findById(this.metadata);
      break;
    case Kind.Uninitialized:
      return null
  }
})

export const Nft = model<INft, NftModel>('nfts', nftSchema);


