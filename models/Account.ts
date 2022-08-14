import { PublicKey } from "@solana/web3.js";
import mongoose, {Schema, Model, model} from "mongoose";

export interface IAccount {
  wallet: string;
  walletAlias?: string;
  ownerFname?: string;
  ownerLname?: string;
  password?: string;
}

interface IAccountMethods {
  ownerFullName(): string | null;
  walletKey(): PublicKey;
}

type AccountModel = Model<IAccount, {}, IAccountMethods>;

const accountSchema = new Schema<IAccount, AccountModel, IAccountMethods>({
  wallet: {type: String, require: true},
  walletAlias: String,
  ownerFname: String,
  ownerLname: String,
  password: String,
})

accountSchema
  .method("ownerFullName", function fullName() {
    if (!this.ownerFname || !this.ownerLName) {
      return null;
    }
    return `${this.ownerFname} ${this.ownerLName}`;
  })
  .method("walletKey", function walletKey() {
    return new PublicKey(this.wallet);
  });

export const Account = model<IAccount, AccountModel>('accounts', accountSchema);