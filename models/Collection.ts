import { PublicKey } from '@solana/web3.js';
import mongoose, {model, Model, ObjectId, Schema} from 'mongoose'

export interface ICollection {
  pda: string;
  urlName: string;
  owner: ObjectId;
  name: string;
  shortDescription: string;
  detailedDescription: string;
  headerImage: string;
  authority?: {
    publicKey: string,
    secret: Buffer,
  }
}

interface ICollectionMethods {
  pdaKey(): PublicKey;
}

export type CollectionModel = Model<ICollection, {}, ICollectionMethods>;

const collectionSchema = new Schema<ICollection, CollectionModel, ICollectionMethods>({
  pda: {type: String, required: true, index: true},
  urlName: {type: String, unique: true, index: true},
  owner: {type: Schema.Types.ObjectId, ref: "accounts"},
  name: String,
  shortDescription: String,
  detailedDescription: String,
  headerImage: String,
  authority: {
    publicKey: String,
    secret: Buffer,
  },
})

collectionSchema.method("pdaKey", function pdaKey() {
  return new PublicKey(this.pda);
})

export const Collection = model<ICollection, CollectionModel>("collections", collectionSchema);
