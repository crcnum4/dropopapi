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
router.get("/test", (_req, res) => {
    res.json({ message: "active" });
});
router.post("/", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log(req.body.urlIdentifier);
        const staker = yield models_1.Staker.create(req.body);
        return res.status(201).json(staker);
    }
    catch (error) {
        console.error(error.message);
        return res.status(500).json({ error, message: `Server error: ${error.message}` });
    }
}));
router.get("/:urlIdentifier", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const staker = yield models_1.Staker
            .findOne()
            .where("urlIdentifier")
            .equals(req.params.urlIdentifier);
        if (!staker) {
            return res.status(404).json({ error: { message: "Invalid Identifier" } });
        }
        return res.json(staker);
    }
    catch (error) {
        console.error(error.message);
        return res.status(500).json({ error, message: `Server error: ${error.message}` });
    }
}));
exports.default = router;
