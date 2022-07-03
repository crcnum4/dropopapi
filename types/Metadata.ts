import { PublicKey, SOLANA_SCHEMA } from '@solana/web3.js';
import BN from 'bn.js';
import {deserialize, serialize} from 'borsh';
import {Buffer} from 'buffer';
import {ArtNft} from "./";

export type MetadataData = {
  kind: number;
  mint: PublicKey;
  isModifiable: number;
  updateType: number;
  buffer: Buffer
}

export enum Kind {
  Uninitialized,
  RoyaltyResaleArt,
}

export enum UpdateType {
  None,
  WalletSigner,
  NftToken,
}

export class Metadata {
  kind: Kind;
  mint: PublicKey;
  isModifiable: boolean;
  updateType: UpdateType;
  updateAuthority: PublicKey | null;
  data: ArtNft | null;

  constructor(data: MetadataData) {
    this.kind = data.kind;
    this.mint = new PublicKey(data.mint);
    this.isModifiable = data.isModifiable != 0;
    this.updateType = data.updateType;
    this.updateAuthority = null;
    this.data = null;

    // TODO: take the data.data buffer and convert to the metadata kind.
    // switch (this.kind) {
    //   case Kind.RoyaltyResaleArt {
    //     this.data = new ArtNft()
    //     break;
    //   }
    //   default {
    //     this.data = null;
    //   }
    // }
  }

  static decode(data: Buffer): Metadata {
    return deserialize(SOLANA_SCHEMA, this, data);
  }

  static decode2(data: Buffer): Metadata {
    const encoded = deserialize(SOLANA_SCHEMA, this, data);
    let offset = 1 + 32 + 1 + 1; // kind + mintPubkey + isModifiable + updateType
    let remaining = data.slice(offset);
    if (remaining[0] == 1) {
      encoded.updateAuthority = new PublicKey(remaining.slice(1, 33))
      remaining = remaining.slice(33);
    }
    switch (encoded.kind) {
      case Kind.RoyaltyResaleArt: 
        encoded.data = ArtNft.decode(remaining)
        break;
      default:
        encoded.data = null;
    }
    return encoded
  }
}

SOLANA_SCHEMA.set(Metadata, {
  kind: "struct",
  fields: [
    ["kind", "u8"],
    ["mint", [32]],
    ["isModifiable", "u8"],
    ["updateType", "u8"],
    ["buffer", "buffer"]
  ]
})