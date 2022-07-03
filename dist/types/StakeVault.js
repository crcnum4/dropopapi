"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StakeVault = void 0;
const web3_js_1 = require("@solana/web3.js");
const borsh_1 = require("borsh");
const _1 = require("./");
class StakeVault {
    constructor(data) {
        this.isInitialized = data.isInitialized != 0;
        this.ownerAccount = new web3_js_1.PublicKey(data.ownerAccount);
        this.payoutAccount = new web3_js_1.PublicKey(data.payoutAccount);
        this.config = new web3_js_1.PublicKey(data.config);
        this.lastEarningEstimate = data.lastEarningEstimate.toNumber();
        this.vault = [];
    }
    static decode(data) {
        const stakeVault = (0, borsh_1.deserialize)(web3_js_1.SOLANA_SCHEMA, this, data);
        let offset = 1 + 32 + 32 + 32 + 8;
        let remaining = data.slice(offset);
        if (remaining[0] == 0) {
            return stakeVault;
        }
        const stakeCount = remaining.slice(1, 5).readUint32LE();
        remaining = remaining.slice(5);
        for (let i = 0; i < stakeCount; i++) {
            let stake = _1.Stake.decode(remaining.slice(0, _1.Stake.size));
            stakeVault.vault.push(stake);
            remaining = remaining.slice(_1.Stake.size);
        }
        return stakeVault;
    }
}
exports.StakeVault = StakeVault;
web3_js_1.SOLANA_SCHEMA.set(StakeVault, {
    kind: "struct",
    fields: [
        ["isInitialized", "u8"],
        ["ownerAccount", [32]],
        ["payoutAccount", [32]],
        ["config", [32]],
        ["lastEarningEstimate", "u64"],
        ["buffer", "buffer"],
    ]
});
