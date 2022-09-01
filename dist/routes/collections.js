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
const sigAuth_1 = require("../middleware/sigAuth");
const models_1 = require("../models");
const router = (0, express_1.Router)();
router.get('/test', (_req, res) => __awaiter(void 0, void 0, void 0, function* () { return res.send("collection route"); }));
router.post('/', sigAuth_1.sigAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const newCollection = req.body;
    try {
        if (yield models_1.Collection.exists({ urlName: newCollection.urlName })) {
            return res.status(400).json({ field: "urlName", message: "Url taken" });
        }
        const collection = yield models_1.Collection.create(newCollection);
        return res.json(collection);
    }
    catch (err) {
        console.error(err.message);
        return res.json({ error: err });
    }
}));
router.get('/key/:collectionPda', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const collection = yield models_1.Collection.findOne({ pda: req.params.collectionPda });
    if (!collection) {
        return res.status(404).send("Collection not found");
    }
    return res.json(collection);
}));
router.get("/name/:collectionName", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const collection = yield models_1.Collection.findOne({ urlName: req.params.collectionName });
    if (!collection) {
        return res.status(404).send('Collection not found');
    }
}));
