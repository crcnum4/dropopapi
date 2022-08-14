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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const models_1 = require("../models");
const web3_js_1 = require("@solana/web3.js");
const models_2 = require("../models");
const bs58_1 = __importDefault(require("bs58"));
const tweetnacl_1 = __importDefault(require("tweetnacl"));
const sigAuth_1 = require("../middleware/sigAuth");
const router = (0, express_1.Router)();
router.get('/test', (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    res.send("accounts endpoint");
}));
router.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log('create', req.body.wallet);
    try {
        if (!req.body.wallet || req.body.wallet === "null") {
            return res.status(400).json({ message: "Invalid wallet key" });
        }
        let account = yield models_1.Account.findOneAndUpdate({ wallet: req.body.wallet }, { wallet: req.body.wallet }, { upsert: true });
        if (!account) {
            return res.status(500).json({ message: "SERVER ERROR REGISTERING WALLET FOR SITE AUTHENTICATION" });
        }
        let newNonce = {
            pubkey: new web3_js_1.PublicKey(account === null || account === void 0 ? void 0 : account.wallet),
            nonce: Math.floor(Math.random() * (999999999 - 100000000) + 10000),
        };
        const nonce = yield models_2.Nonce.create(newNonce);
        res.json(nonce);
    }
    catch (err) {
        return res.json({ error: err.message });
    }
}));
router.get("/myDetails", sigAuth_1.sigAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log('details');
    console.log(req.authenticated);
    if (!req.authenticated) {
        return res.status(401).json({ message: "Failed to validate signature." });
    }
    try {
        const account = yield models_1.Account.findOne({ wallet: req.headers['drop-pubkey'] });
        if (!account) {
            return res.status(404).json({ error: { message: "Not found" } });
        }
        console.log(account);
        return res.json(account);
    }
    catch (err) {
        console.error(err.message);
        return res.json({ error: err });
    }
}));
router.post('/update', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const endpoint = '/accounts/update';
    const method = req.method;
    console.log(req.baseUrl);
    const nonce = models_2.Nonce.find({ pubkey: req.headers["drop-pubkey"], nonce: req.headers["drop-nonce"] });
    if (!nonce) {
        return res.status(401).json({ message: "Nonce mismatch" });
    }
    if (!req.headers['drop-pubkey'] ||
        !req.headers["drop-nonce"] ||
        !req.headers['drop-signature'] ||
        !req.headers['drop-timestamp']) {
        return res.status(401).json({ message: 'missing headers' });
    }
    const sig = req.headers['drop-signature'];
    const message = `Authenticate to get wallet detalis\n${method}${endpoint}${req.headers['drop-timestamp']}${req.headers['drop-nonce']}`;
    const verified = tweetnacl_1.default.sign.detached.verify(new TextEncoder().encode(message), bs58_1.default.decode(sig), new web3_js_1.PublicKey(req.headers['drop-pubkey']).toBytes());
    if (!verified) {
        return res.status(401).json({ message: "Failed to validate signature." });
    }
    const updateObject = {
        wallet: req.headers['drop-pubkey'],
    };
    const updated = yield models_1.Account.findOneAndUpdate({ wallet: req.headers["drop-pubkey"] }, req.body, { new: true });
    return res.json(updated);
}));
exports.default = router;
