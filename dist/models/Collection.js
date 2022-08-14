"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Collection = void 0;
const web3_js_1 = require("@solana/web3.js");
const mongoose_1 = require("mongoose");
const collectionSchema = new mongoose_1.Schema({
    pda: { type: String, required: true },
    owner: { type: mongoose_1.Schema.Types.ObjectId, ref: "accounts" },
    name: String,
    shortDescription: String,
    detailedDescription: String,
    headerImage: String,
    gatcha: Boolean,
    authority: {
        publicKey: String,
        secret: Buffer,
    },
    price: Number,
    unit: String,
});
collectionSchema.method("pdaKey", function pdaKey() {
    return new web3_js_1.PublicKey(this.pda);
});
exports.Collection = (0, mongoose_1.model)("collections", collectionSchema);
