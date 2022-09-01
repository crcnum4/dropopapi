"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Item = void 0;
const mongoose_1 = require("mongoose");
const itemSchema = new mongoose_1.Schema({
    store: { type: mongoose_1.Schema.Types.ObjectId, ref: "stores" },
    price: Number,
    style: String,
    name: String,
    symbol: String,
    resaleFee: Number,
    jsonUrl: String,
    stringOffchinData: String,
});
exports.Item = (0, mongoose_1.model)("items", itemSchema);
