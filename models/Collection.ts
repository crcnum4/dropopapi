import { isThawAccountInstruction } from '@solana/spl-token2';
import { PublicKey } from '@solana/web3.js';
import mongoose, {model, Model, ObjectId, Schema} from 'mongoose'

interface ICollection {
  pda: string;
  owner: ObjectId;
  name: string;
  shortDescription: string;
  detailedDescription: string;
  headerImage: string;
  gatcha: boolean;
  authority?: {
    publicKey: string,
    secret: Buffer,
  }
  price?: number;
  unit?: "Ree" | "SOL";
}

interface ICollectionMethods {
  pdaKey(): PublicKey;
}

type CollectionModel = Model<ICollection, {}, ICollectionMethods>;

const collectionSchema = new Schema<ICollection, CollectionModel, ICollectionMethods>({
  pda: {type: String, required: true},
  owner: {type: Schema.Types.ObjectId, ref: "accounts"},
  name: String,
  shortDescription: String,
  detailedDescription: String,
  headerImage: String,
  gatcha: Boolean,
  authority: {
    publicKey: String,
    secret: Buffer,
  },
  price: Number,
  unit: String,
})

collectionSchema.method("pdaKey", function pdaKey() {
  return new PublicKey(this.pda);
})

export const Collection = model<ICollection, CollectionModel>("collections", collectionSchema);
