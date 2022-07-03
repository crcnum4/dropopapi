import { PublicKey } from '@solana/web3.js';
import mongoose, {Schema, Types} from 'mongoose';
import { AccountData } from './Account';

export interface StakerModel {
  configKey: string;
  dispenserKey: string;
  creatorKey: string;
  payoutAccountKey: string;
  payoutMint: string;
  identifier: string;
  urlIdentifier: string;
  account: Types.ObjectId;
  displayName: string;
  theme: string;
  logoImg: string;
  displayImg: string;
  tokenSymbol: string;
}

const stakerSchema = new Schema<StakerModel>({
  configKey: String,
  dispenserKey: String,
  creatorKey: String,
  payoutAccountKey: String,
  payoutMint: String,
  identifier: String,
  urlIdentifier: {type: String, index: true, unique: true},
  account: {type: Schema.Types.ObjectId, ref: "accounts"},
  displayName: String,
  theme: String,
  logoImg: String,
  displayImg: String,
  tokenSymbol: String,
})

export const Staker = mongoose.model<StakerModel>("stakers", stakerSchema);

export class StakerDetails {
  configKey: PublicKey;
  dispenserKey: PublicKey;
  creatorKey: PublicKey;
  payoutAccountKey: PublicKey;
  payoutMint: PublicKey;
  identifier: string;
  urlIdentifier: string;
  account: PublicKey | null;
  displayName: string;
  theme: string;
  logoImg: string;
  displayImg: string;
  tokenSymbol: string;

  constructor(data: StakerModel) {
    this.configKey = new PublicKey(data.configKey);
    this.dispenserKey = new PublicKey(data.dispenserKey);
    this.creatorKey = new PublicKey(data.creatorKey);
    this.payoutAccountKey = new PublicKey(data.payoutAccountKey);
    this.payoutMint = new PublicKey(data.payoutMint);
    this.identifier = data.identifier;
    this.urlIdentifier = data.urlIdentifier;
    this.account = null;
    this.displayName = data.displayName;
    this.theme = data.theme;
    this.logoImg = data.logoImg;
    this.displayImg = data.displayImg;
    this.tokenSymbol = data.tokenSymbol;
  }
}