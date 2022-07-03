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
const web3_js_1 = require("@solana/web3.js");
const express_1 = require("express");
const connection_1 = require("../utils/connection");
const spl_token2_1 = require("@solana/spl-token2");
const getUserVault_1 = require("../utils/getUserVault");
const calculateEarnings_1 = require("../utils/calculateEarnings");
const models_1 = require("../models");
const router = (0, express_1.Router)();
router.get("/test", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    res.send("I'm dead");
}));
router.get("/:urlIdentifier/tokens", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    return res.json({ urlIdentifier: req.params.urlIdentifier });
}));
router.get("/:urlIdentifier/tokens/:wallet", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const connection = (0, connection_1.getConnection)();
    console.log(req.params.wallet);
    const wallet = new web3_js_1.PublicKey(req.params.wallet);
    const solBalance = yield connection.getBalance(wallet);
    const staker = yield models_1.Staker.findOne({ urlIdentifier: req.params.urlIdentifier });
    if (!staker) {
        return res.status(404).json({ solBalance, tokenBalance: 0, tokenBalanceUi: 0, tokenSymbol: "NA" });
    }
    const tokenKey = staker.payoutMint;
    const tokenAccount = yield (0, spl_token2_1.getAssociatedTokenAddress)(new web3_js_1.PublicKey(tokenKey), wallet, false, spl_token2_1.TOKEN_PROGRAM_ID, spl_token2_1.ASSOCIATED_TOKEN_PROGRAM_ID);
    let tokenBalance = null;
    try {
        tokenBalance = yield connection.getTokenAccountBalance(tokenAccount);
    }
    catch (error) {
        console.log("no token acocunt");
    }
    res.json({
        solBalance: solBalance / web3_js_1.LAMPORTS_PER_SOL,
        tokenBalance: tokenBalance ? tokenBalance.value : 0,
        tokenBalanceUi: tokenBalance ? tokenBalance.value.uiAmount : 0,
        tokenSymbol: staker.tokenSymbol,
    });
}));
router.get("/:urlIdentifier/earnings/:wallet", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const connection = (0, connection_1.getConnection)();
    const wallet = new web3_js_1.PublicKey(req.params.wallet);
    const staker = yield models_1.Staker.findOne({ urlIdentifier: req.params.urlIdentifier });
    if (!staker) {
        return res.json({ estimatedEarnings: 0, nftCount: 0 });
    }
    console.log('earnings');
    const configKey = new web3_js_1.PublicKey(staker.configKey);
    const userVault = yield (0, getUserVault_1.getUserVault)(connection, wallet, configKey);
    const earnings = yield (0, calculateEarnings_1.calculateEarnings)(connection, wallet, configKey);
    res.json({
        estimatedEarnings: earnings / 1000000,
        nftCount: userVault ? userVault.vault.length : 0,
        tokenSymbol: staker.tokenSymbol
    });
}));
exports.default = router;
