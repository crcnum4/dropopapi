"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StakerDetails = exports.Staker = void 0;
const web3_js_1 = require("@solana/web3.js");
const mongoose_1 = __importStar(require("mongoose"));
const stakerSchema = new mongoose_1.Schema({
    configKey: String,
    dispenserKey: String,
    creatorKey: String,
    payoutAccountKey: String,
    payoutMint: String,
    identifier: String,
    urlIdentifier: { type: String, index: true, unique: true },
    account: { type: mongoose_1.Schema.Types.ObjectId, ref: "accounts" },
    displayName: String,
    theme: String,
    logoImg: String,
    displayImg: String,
    tokenSymbol: String,
});
exports.Staker = mongoose_1.default.model("stakers", stakerSchema);
class StakerDetails {
    constructor(data) {
        this.configKey = new web3_js_1.PublicKey(data.configKey);
        this.dispenserKey = new web3_js_1.PublicKey(data.dispenserKey);
        this.creatorKey = new web3_js_1.PublicKey(data.creatorKey);
        this.payoutAccountKey = new web3_js_1.PublicKey(data.payoutAccountKey);
        this.payoutMint = new web3_js_1.PublicKey(data.payoutMint);
        this.identifier = data.identifier;
        this.urlIdentifier = data.urlIdentifier;
        this.account = null;
        this.displayName = data.displayName;
        this.theme = data.theme;
        this.logoImg = data.logoImg;
        this.displayImg = data.displayImg;
        this.tokenSymbol = data.tokenSymbol;
    }
}
exports.StakerDetails = StakerDetails;
