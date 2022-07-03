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
exports.calculateEarnings = void 0;
const getStakeConfig_1 = require("./getStakeConfig");
const getUserVault_1 = require("./getUserVault");
const calculateEarnings = (connection, userWallet, configKey) => __awaiter(void 0, void 0, void 0, function* () {
    const stakeVault = yield (0, getUserVault_1.getUserVault)(connection, userWallet, configKey);
    if (stakeVault === null) {
        return 0;
    }
    const unixTime = Math.floor(Date.now() / 1000);
    let rewards = 0;
    const vaultConfig = yield (0, getStakeConfig_1.getStakeConfig)(connection, configKey);
    if (vaultConfig === null) {
        return 0;
    }
    const { payCycle, payValue } = vaultConfig;
    for (let i = 0; i < stakeVault.vault.length; i++) {
        console.log(stakeVault.vault[i].nftId.toString());
        console.log(stakeVault.vault[i].timestamp);
        let stakedTime = unixTime - stakeVault.vault[i].timestamp;
        let cycles = Math.floor(stakedTime / payCycle);
        rewards += cycles * payValue;
        console.log(`${unixTime} - ${stakeVault.vault[i].timestamp} = ${cycles} * ${payValue} = ${cycles * payValue}`);
    }
    return rewards;
});
exports.calculateEarnings = calculateEarnings;
