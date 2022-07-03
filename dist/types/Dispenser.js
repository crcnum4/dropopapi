"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dispenser = void 0;
const web3_js_1 = require("@solana/web3.js");
const borsh_1 = require("borsh");
class Dispenser {
    constructor(data) {
        this.authId = new web3_js_1.PublicKey(data.authId);
        this.payoutAccount = new web3_js_1.PublicKey(data.payoutAccount);
        this.payoutMint = new web3_js_1.PublicKey(data.payoutMint);
        this.creator = new web3_js_1.PublicKey(data.creator);
        this.identifier = data.identifier;
    }
    static decode(data) {
        const dispenser = (0, borsh_1.deserialize)(web3_js_1.SOLANA_SCHEMA, this, data);
        return dispenser;
    }
}
exports.Dispenser = Dispenser;
web3_js_1.SOLANA_SCHEMA.set(Dispenser, {
    kind: 'struct',
    fields: [
        ['authId', [32]],
        ['payoutMint', [32]],
        ['payoutAccount', [32]],
        ['creator', [32]],
        ['identifier', 'string'],
    ]
});
