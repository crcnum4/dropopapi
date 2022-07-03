import mongoose, {Schema} from "mongoose";

export type AccountData = {
  _id: Schema.Types.ObjectId;
  wallet: string;
  walletAlias: string | null;
  ownerName: string | null;
  ownerFname: string | null;
  ownerLname: string | null;
  password: string | null;
}

const accountSchema = new Schema({
  wallet: {type: String, require: true},
  walletAlias: String,
  ownerName: String,
  ownerFname: String,
  password: String,
})

export const Account = mongoose.model("accounts", accountSchema);