import {Schema, model, Model, ObjectId, PopulatedDoc, Document} from 'mongoose'
import { ICollection } from './Collection';

export enum storeType {
  STORE_FRONT,
  CAPSULE,
  CARD_PACK,
}

export interface IStore {
  collection: PopulatedDoc<Document<ObjectId> & ICollection>;
  kind: storeType,
  price?: number,
  floor: number,
  ceil: number,
}

type StoreModel = Model<IStore>;

const storeSchema = new Schema<IStore, StoreModel>({
  collection: {type: "ObjectId", ref: "collections"},
  kind: Number,
  price: Number,
  floor: Number,
  ceil: Number,
})

export const Store = model<IStore>("stores", storeSchema);