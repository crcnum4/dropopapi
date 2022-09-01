"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Collection = void 0;
const web3_js_1 = require("@solana/web3.js");
const mongoose_1 = require("mongoose");
const collectionSchema = new mongoose_1.Schema({
    pda: { type: String, required: true, index: true },
    urlName: { type: String, unique: true, index: true },
    owner: { type: mongoose_1.Schema.Types.ObjectId, ref: "accounts" },
    name: String,
    shortDescription: String,
    detailedDescription: String,
    headerImage: String,
    authority: {
        publicKey: String,
        secret: Buffer,
    },
});
collectionSchema.method("pdaKey", function pdaKey() {
    return new web3_js_1.PublicKey(this.pda);
});
exports.Collection = (0, mongoose_1.model)("collections", collectionSchema);
