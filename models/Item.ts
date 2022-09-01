import {Schema, Model, model, ObjectId} from "mongoose"

export interface IItem {
  store: ObjectId,
  price: number,
  style: "Self" | "Full",
  name: string,
  symbol: string,
  resaleFee: number,
  jsonUrl?: string, // self data
  // full data below
  stringOffchinData: String
  // TODO add purchasing timestamp for race conditions.
}

type ItemModel = Model<IItem>;

const itemSchema = new Schema<IItem, ItemModel>({
  store: {type: Schema.Types.ObjectId, ref: "stores"},
  price: Number,
  style: String,
  name: String,
  symbol: String,
  resaleFee: Number,
  jsonUrl: String,
  stringOffchinData: String,
})

export const Item = model<IItem, ItemModel>("items", itemSchema);