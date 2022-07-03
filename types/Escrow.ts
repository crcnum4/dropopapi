import { PublicKey, SOLANA_SCHEMA } from '@solana/web3.js';
import BN from 'bn.js';
import {deserialize, serialize} from 'borsh';
import { Buffer } from 'buffer';

export type EscrowData = {
  isInitialized: number;
  mint: PublicKey;
  initializer: PublicKey;
  initializerNftAccount: PublicKey;
  escrowNftAccount: PublicKey;
  tokenExpected: PublicKey;
  expectedAmount: BN;
}

export class Escrow {
  isInitialized: boolean;
  mint: PublicKey;
  initializer: PublicKey;
  initializesNftAccount: PublicKey;
  escrowNftAccount: PublicKey;
  tokenExpected: PublicKey;
  expectedAmount: number;

  constructor(data: EscrowData) {
    this.isInitialized = data.isInitialized != 0;
    this.mint = new PublicKey(data.mint);
    this.initializer = new PublicKey(data.initializer);
    this.initializesNftAccount = new PublicKey(data.initializerNftAccount);
    this.escrowNftAccount = new PublicKey(data.escrowNftAccount);
    this.tokenExpected = new PublicKey(data.tokenExpected);
    this.expectedAmount = data.expectedAmount.toNumber();
  }

  static decode (data: Buffer): Escrow {
    return deserialize(SOLANA_SCHEMA, this, data);
  }
}

SOLANA_SCHEMA.set(Escrow, {
  kind: 'struct',
  fields: [
    ['isInitialized', 'u8'],
    ['mint', [32]],
    ['initializer', [32]],
    ['initializerNftAccount', [32]],
    ['escrowNftAccount', [32]],
    ['tokenExpected', [32]],
    ['expectedAmount', 'u64']
  ]
})