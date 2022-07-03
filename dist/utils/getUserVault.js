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
exports.getUserVault = void 0;
const web3_js_1 = require("@solana/web3.js");
const getStakeVaultKey_1 = require("./getStakeVaultKey");
const StakeVault_1 = require("../types/StakeVault");
const getUserVault = (connection, wallet, configKey) => __awaiter(void 0, void 0, void 0, function* () {
    let vaultKey = yield (0, getStakeVaultKey_1.getStakeVaultKey)(new web3_js_1.PublicKey(process.env.STAKE_PROGRAM_KEY || ""), wallet, configKey);
    const vaultAccountInfo = yield connection.getAccountInfo(vaultKey);
    if (vaultAccountInfo === null || vaultAccountInfo.data.length === 0) {
        console.log("no stake vault yet");
        return null;
    }
    return StakeVault_1.StakeVault.decode(vaultAccountInfo.data);
});
exports.getUserVault = getUserVault;
