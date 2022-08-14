"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Account = void 0;
const web3_js_1 = require("@solana/web3.js");
const mongoose_1 = require("mongoose");
const accountSchema = new mongoose_1.Schema({
    wallet: { type: String, require: true },
    walletAlias: String,
    ownerFname: String,
    ownerLname: String,
    password: String,
});
accountSchema
    .method("ownerFullName", function fullName() {
    if (!this.ownerFname || !this.ownerLName) {
        return null;
    }
    return `${this.ownerFname} ${this.ownerLName}`;
})
    .method("walletKey", function walletKey() {
    return new web3_js_1.PublicKey(this.wallet);
});
exports.Account = (0, mongoose_1.model)('accounts', accountSchema);
