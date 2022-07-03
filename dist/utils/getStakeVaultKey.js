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
exports.getNftStakeHoldingKey = exports.getStakeVaultKey = void 0;
const web3_js_1 = require("@solana/web3.js");
const getStakeVaultKey = (programId, owner, configKey) => __awaiter(void 0, void 0, void 0, function* () {
    const seeds = [
        Buffer.from(process.env.STAKE_VAULT_PREFIX || "ree-staking"),
        programId.toBuffer(),
        configKey.toBuffer(),
        owner.toBuffer(),
    ];
    const [vaultKey, _bumpSeed] = yield web3_js_1.PublicKey.findProgramAddress(seeds, programId);
    return vaultKey;
});
exports.getStakeVaultKey = getStakeVaultKey;
const getNftStakeHoldingKey = (programId, owner, stakedNftMint) => __awaiter(void 0, void 0, void 0, function* () {
    const seeds = [
        Buffer.from(process.env.STAKE_VAULT_PREFIX || "ree-staking"),
        programId.toBuffer(),
        owner.toBuffer(),
        stakedNftMint.toBuffer(),
    ];
    const [holdingKey, _bumpSeed] = yield web3_js_1.PublicKey.findProgramAddress(seeds, programId);
    return holdingKey;
});
exports.getNftStakeHoldingKey = getNftStakeHoldingKey;
