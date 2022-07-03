"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getConnection = void 0;
const web3_js_1 = require("@solana/web3.js");
const getConnection = () => {
    return new web3_js_1.Connection(process.env.NETWORK_CLUSTER === "mainnet"
        ? 'https://empty-misty-firefly.solana-mainnet.quiknode.pro/6d7f6bacb644285615b4a0a26ebf763d8000c1fe/'
        : 'https://api.devnet.solana.com');
};
exports.getConnection = getConnection;
