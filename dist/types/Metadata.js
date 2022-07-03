"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Metadata = exports.UpdateType = exports.Kind = void 0;
const web3_js_1 = require("@solana/web3.js");
const borsh_1 = require("borsh");
const _1 = require("./");
var Kind;
(function (Kind) {
    Kind[Kind["Uninitialized"] = 0] = "Uninitialized";
    Kind[Kind["RoyaltyResaleArt"] = 1] = "RoyaltyResaleArt";
})(Kind = exports.Kind || (exports.Kind = {}));
var UpdateType;
(function (UpdateType) {
    UpdateType[UpdateType["None"] = 0] = "None";
    UpdateType[UpdateType["WalletSigner"] = 1] = "WalletSigner";
    UpdateType[UpdateType["NftToken"] = 2] = "NftToken";
})(UpdateType = exports.UpdateType || (exports.UpdateType = {}));
class Metadata {
    constructor(data) {
        this.kind = data.kind;
        this.mint = new web3_js_1.PublicKey(data.mint);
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
    static decode(data) {
        return (0, borsh_1.deserialize)(web3_js_1.SOLANA_SCHEMA, this, data);
    }
    static decode2(data) {
        const encoded = (0, borsh_1.deserialize)(web3_js_1.SOLANA_SCHEMA, this, data);
        let offset = 1 + 32 + 1 + 1; // kind + mintPubkey + isModifiable + updateType
        let remaining = data.slice(offset);
        if (remaining[0] == 1) {
            encoded.updateAuthority = new web3_js_1.PublicKey(remaining.slice(1, 33));
            remaining = remaining.slice(33);
        }
        switch (encoded.kind) {
            case Kind.RoyaltyResaleArt:
                encoded.data = _1.ArtNft.decode(remaining);
                break;
            default:
                encoded.data = null;
        }
        return encoded;
    }
}
exports.Metadata = Metadata;
web3_js_1.SOLANA_SCHEMA.set(Metadata, {
    kind: "struct",
    fields: [
        ["kind", "u8"],
        ["mint", [32]],
        ["isModifiable", "u8"],
        ["updateType", "u8"],
        ["buffer", "buffer"]
    ]
});
