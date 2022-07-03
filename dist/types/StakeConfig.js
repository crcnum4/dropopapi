"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StakeConfig = void 0;
const web3_js_1 = require("@solana/web3.js");
const borsh_1 = require("borsh");
class StakeConfig {
    constructor(data) {
        this.isInitialized = data.isInitialized != 0;
        this.identifier = data.identifier;
        this.owner = new web3_js_1.PublicKey(data.owner);
        const view = new DataView(data.payCycle.buffer);
        this.payCycle = Number(view.getBigInt64(0, true));
        this.payValue = data.payValue.toNumber(),
            this.payCurrency = new web3_js_1.PublicKey(data.payCurrency);
        this.dispenser = new web3_js_1.PublicKey(data.dispenser);
        this.configKey = data.configKey;
        this.itemList = [];
    }
    static decode(data) {
        const stakeConfig = (0, borsh_1.deserialize)(web3_js_1.SOLANA_SCHEMA, this, data);
        let offset = 1 + 4 + stakeConfig.identifier.length + 32 + 8 + 8 + 32 + 32 + 1;
        let remaining = data.slice(offset);
        if (remaining[0] == 0) {
            return stakeConfig;
        }
        const itemsCount = remaining.slice(1, 5).readUint32LE();
        remaining = remaining.slice(5);
        for (let i = 0; i < itemsCount; i++) {
            stakeConfig.itemList.push(new web3_js_1.PublicKey(remaining.slice(0, 32)));
            remaining = remaining.slice(32);
        }
        return stakeConfig;
    }
}
exports.StakeConfig = StakeConfig;
web3_js_1.SOLANA_SCHEMA.set(StakeConfig, {
    kind: 'struct',
    fields: [
        ["isInitialized", "u8"],
        ["identifier", "string"],
        ['owner', [32]],
        ['payCycle', [8]],
        ['payValue', 'u64'],
        ['payCurrency', [32]],
        ['dispenser', [32]],
        ['configKey', 'u8'],
        ['buffer', 'buffer'],
    ]
});
