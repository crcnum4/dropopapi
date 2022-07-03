import { PublicKey, SOLANA_SCHEMA } from '@solana/web3.js';
import BN from 'bn.js';
import {deserialize, serialize} from 'borsh';
import { Buffer } from 'buffer';
import {Royalty} from './';

export type ArtNftData = {
  name: string;
  symbol: string;
  uri: string;
  resaleFee: number;
  initialSale: number;
  Buffer: Buffer;
}

export class ArtNft {
  name: string;
  symbol: string;
  uri: string;
  resaleFee: number;
  initialSale: boolean;
  royalties: Royalty[];

  constructor(data: ArtNftData) {
    this.name = data.name;
    this.symbol = data.symbol;
    this.uri = data.uri;
    this.resaleFee = data.resaleFee;
    this.initialSale = data.initialSale != 0
    this.royalties = []; // TODO: run through Buffer and decode each Royalty slice.
  }

  static decode(data: Buffer): ArtNft {
    const encoded = deserialize(SOLANA_SCHEMA, this, data);
    const offset = 4 + encoded.name.length 
      + 4 + encoded.symbol.length 
      + 4 + encoded.uri.length
      + 2 // u16 resale
      + 1 // u8 initial sale
      + 1 // royalty optional;
    
    let remaining = data.slice(offset);
    const royaltiesCount = remaining.slice(0,4).readUint32LE();
    remaining = remaining.slice(4);
    for (let i = 0; i < royaltiesCount; i++) {
      let royalty = Royalty.decode(remaining.slice(0, Royalty.size))
      encoded.royalties.push(royalty);
      remaining = remaining.slice(Royalty.size);
    }
    
    return encoded;

  }
}

SOLANA_SCHEMA.set(ArtNft, {
  kind: 'struct',
  fields: [
    ['name', 'string'],
    ['symbol', 'string'],
    ['uri', 'string'],
    ['resaleFee', 'u16'],
    ['initialSale', 'u8'],
    ['royalties', 'buffer']
  ]
})