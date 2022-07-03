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
const express_1 = require("express");
const models_1 = require("../models");
const router = (0, express_1.Router)();
router.get('/test', (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    res.send("accounts endpoint");
}));
router.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const newAccount = req.body;
    try {
        const account = yield models_1.Account.create(newAccount);
    }
    catch (err) {
        return res.json({ error: err.message });
    }
}));
router.get("/:wallet", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const account = yield models_1.Account.findById(req.params.wallet);
        if (!account) {
            return res.status(404).json({ error: { message: "Not found" } });
        }
    }
    catch (err) {
        console.error(err.message);
        res.json({ error: err });
    }
}));
exports.default = router;
