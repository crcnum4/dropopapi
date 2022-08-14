"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoyaltyArt = void 0;
const mongoose_1 = require("mongoose");
const royaltyArtSchema = new mongoose_1.Schema({
    name: String,
    symbol: String,
    uri: String,
    resaleFee: Number,
    nft: { type: mongoose_1.Schema.Types.ObjectId, ref: "nfts" }
});
exports.RoyaltyArt = (0, mongoose_1.model)('royalty_arts', royaltyArtSchema);
