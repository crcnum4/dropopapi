"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sale = void 0;
const mongoose_1 = require("mongoose");
const saleSchema = new mongoose_1.Schema({
    nft: { type: mongoose_1.Schema.Types.ObjectId, ref: "nfts" },
    minted: Boolean,
    price: Number,
    unit: String,
    owner: String,
    escrow: String,
    collection: { type: mongoose_1.Schema.Types.ObjectId, ref: "collections" },
});
exports.Sale = (0, mongoose_1.model)("sales", saleSchema);
