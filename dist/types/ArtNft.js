"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArtNft = void 0;
const web3_js_1 = require("@solana/web3.js");
const borsh_1 = require("borsh");
const _1 = require("./");
class ArtNft {
    constructor(data) {
        this.name = data.name;
        this.symbol = data.symbol;
        this.uri = data.uri;
        this.resaleFee = data.resaleFee;
        this.initialSale = data.initialSale != 0;
        this.royalties = []; // TODO: run through Buffer and decode each Royalty slice.
    }
    static decode(data) {
        const encoded = (0, borsh_1.deserialize)(web3_js_1.SOLANA_SCHEMA, this, data);
        const offset = 4 + encoded.name.length
            + 4 + encoded.symbol.length
            + 4 + encoded.uri.length
            + 2 // u16 resale
            + 1 // u8 initial sale
            + 1; // royalty optional;
        let remaining = data.slice(offset);
        const royaltiesCount = remaining.slice(0, 4).readUint32LE();
        remaining = remaining.slice(4);
        for (let i = 0; i < royaltiesCount; i++) {
            let royalty = _1.Royalty.decode(remaining.slice(0, _1.Royalty.size));
            encoded.royalties.push(royalty);
            remaining = remaining.slice(_1.Royalty.size);
        }
        return encoded;
    }
}
exports.ArtNft = ArtNft;
web3_js_1.SOLANA_SCHEMA.set(ArtNft, {
    kind: 'struct',
    fields: [
        ['name', 'string'],
        ['symbol', 'string'],
        ['uri', 'string'],
        ['resaleFee', 'u16'],
        ['initialSale', 'u8'],
        ['royalties', 'buffer']
    ]
});
