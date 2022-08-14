"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Nft = void 0;
const mongoose_1 = require("mongoose");
const types_1 = require("../types");
const RoyaltyArt_1 = require("./RoyaltyArt");
const nftSchema = new mongoose_1.Schema({
    kind: Number,
    mint: String,
    pda: String,
    updateType: Number,
    collectionKey: String,
    minted: Boolean,
    active: Boolean,
    metadata: mongoose_1.Schema.Types.ObjectId,
});
nftSchema.method('getMetadata', function getMetadata() {
    return __awaiter(this, void 0, void 0, function* () {
        // TODO add switch for other NFT types once released based on Kind.
        switch (this.kind) {
            case types_1.Kind.RoyaltyResaleArt:
                return yield RoyaltyArt_1.RoyaltyArt.findById(this.metadata);
                break;
            case types_1.Kind.Uninitialized:
                return null;
        }
    });
});
exports.Nft = (0, mongoose_1.model)('nfts', nftSchema);
