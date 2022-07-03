import { PublicKey, SOLANA_SCHEMA } from '@solana/web3.js';
import BN from 'bn.js';
import {deserialize, serialize} from 'borsh';
import {Buffer} from 'buffer';

export type RoyaltyData = {
  address: PublicKey,
  share: number,
  verified: number
}

export class Royalty {
  address: PublicKey;
  share: number;
  verified: boolean;

  constructor(data: RoyaltyData) {
    this.address = new PublicKey(data.address);
    this.share = data.share;
    this.verified = data.verified != 0;
  }

  encode(): Buffer {
    return Buffer.from(serialize(SOLANA_SCHEMA, this));
  }

  static decode(data: Buffer): Royalty {
    return deserialize(SOLANA_SCHEMA, this, data);
  }

  static size = 35;
}

SOLANA_SCHEMA.set(Royalty, {
  kind: 'struct',
  fields: [
    ['address', [32]],
    ['share', 'u16'],
    ['verified', 'u8']
  ]
})