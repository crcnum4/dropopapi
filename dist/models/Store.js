"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Store = exports.storeType = void 0;
const mongoose_1 = require("mongoose");
var storeType;
(function (storeType) {
    storeType[storeType["STORE_FRONT"] = 0] = "STORE_FRONT";
    storeType[storeType["CAPSULE"] = 1] = "CAPSULE";
    storeType[storeType["CARD_PACK"] = 2] = "CARD_PACK";
})(storeType = exports.storeType || (exports.storeType = {}));
const storeSchema = new mongoose_1.Schema({
    collection: { type: mongoose_1.Schema.Types.ObjectId, ref: "collections" },
    kind: Number,
    price: Number,
    floor: Number,
    ceil: Number,
});
exports.Store = (0, mongoose_1.model)("stores", storeSchema);
