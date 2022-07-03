"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Escrow = void 0;
const web3_js_1 = require("@solana/web3.js");
const borsh_1 = require("borsh");
class Escrow {
    constructor(data) {
        this.isInitialized = data.isInitialized != 0;
        this.mint = new web3_js_1.PublicKey(data.mint);
        this.initializer = new web3_js_1.PublicKey(data.initializer);
        this.initializesNftAccount = new web3_js_1.PublicKey(data.initializerNftAccount);
        this.escrowNftAccount = new web3_js_1.PublicKey(data.escrowNftAccount);
        this.tokenExpected = new web3_js_1.PublicKey(data.tokenExpected);
        this.expectedAmount = data.expectedAmount.toNumber();
    }
    static decode(data) {
        return (0, borsh_1.deserialize)(web3_js_1.SOLANA_SCHEMA, this, data);
    }
}
exports.Escrow = Escrow;
web3_js_1.SOLANA_SCHEMA.set(Escrow, {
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
});
