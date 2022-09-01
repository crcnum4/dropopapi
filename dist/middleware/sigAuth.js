"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sigAuth = void 0;
const web3_js_1 = require("@solana/web3.js");
const bs58_1 = __importDefault(require("bs58"));
const tweetnacl_1 = __importDefault(require("tweetnacl"));
const models_1 = require("../models");
const sigAuth = (req, res, next) => {
    const endpoint = req.originalUrl;
    const method = req.method;
    if (!req.headers['drop-pubkey'] ||
        !req.headers["drop-nonce"] ||
        !req.headers['drop-signature'] ||
        !req.headers['drop-timestamp'] ||
        !req.headers['drop-usertext']) {
        return res.status(401).json({ message: 'missing headers' });
    }
    const nonceStr = req.headers['drop-nonce'];
    const sig = req.headers['drop-signature'];
    const pubkeyStr = req.headers["drop-pubkey"];
    const timestamp = req.headers['drop-timestamp'];
    const userText = req.headers['drop-usertext'];
    const nonce = models_1.Nonce.find({ pubkey: pubkeyStr, nonce: nonceStr });
    if (!nonce) {
        return res.status(401).json({ message: "Nonce mismatch" });
    }
    const message = `${userText}\n${method}${endpoint}${timestamp}${nonceStr}`;
    console.log(message);
    req.authenticated = tweetnacl_1.default.sign.detached.verify(new TextEncoder().encode(message), bs58_1.default.decode(sig), new web3_js_1.PublicKey(pubkeyStr).toBytes());
    req.authPubkey = new web3_js_1.PublicKey(pubkeyStr);
    next();
};
exports.sigAuth = sigAuth;
