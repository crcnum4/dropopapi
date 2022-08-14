"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Nonce = void 0;
const mongoose_1 = require("mongoose");
const nonceSchema = new mongoose_1.Schema({
    pubkey: { type: String, required: true },
    nonce: { type: Number, required: true },
    expiration: { type: Date, default: () => {
            return new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000);
        } }
});
exports.Nonce = (0, mongoose_1.model)("nonce", nonceSchema);
