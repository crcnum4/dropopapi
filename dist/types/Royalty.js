"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Royalty = void 0;
const web3_js_1 = require("@solana/web3.js");
const borsh_1 = require("borsh");
const buffer_1 = require("buffer");
class Royalty {
    constructor(data) {
        this.address = new web3_js_1.PublicKey(data.address);
        this.share = data.share;
        this.verified = data.verified != 0;
    }
    encode() {
        return buffer_1.Buffer.from((0, borsh_1.serialize)(web3_js_1.SOLANA_SCHEMA, this));
    }
    static decode(data) {
        return (0, borsh_1.deserialize)(web3_js_1.SOLANA_SCHEMA, this, data);
    }
}
exports.Royalty = Royalty;
Royalty.size = 35;
web3_js_1.SOLANA_SCHEMA.set(Royalty, {
    kind: 'struct',
    fields: [
        ['address', [32]],
        ['share', 'u16'],
        ['verified', 'u8']
    ]
});
