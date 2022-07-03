"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Stake = void 0;
const web3_js_1 = require("@solana/web3.js");
const borsh_1 = require("borsh");
class Stake {
    constructor(data) {
        this.nftId = new web3_js_1.PublicKey(data.nftId);
        this.holdingAccount = new web3_js_1.PublicKey(data.holdingAccount);
        this.ownerAccount = new web3_js_1.PublicKey(data.ownerAccount);
        const view = new DataView(data.timestamp.buffer);
        this.timestamp = Number(view.getBigInt64(0, true));
    }
    static decode(data) {
        return (0, borsh_1.deserialize)(web3_js_1.SOLANA_SCHEMA, this, data);
    }
}
exports.Stake = Stake;
Stake.size = 32 + 32 + 32 + 8;
web3_js_1.SOLANA_SCHEMA.set(Stake, {
    kind: "struct",
    fields: [
        ['nftId', [32]],
        ['holdingAccount', [32]],
        ['ownerAccount', [32]],
        ['timestamp', [8]],
    ]
});
