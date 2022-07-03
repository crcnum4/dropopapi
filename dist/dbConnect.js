"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.dbConnect = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const dbConnect = (uri) => {
    const connectOptions = {};
    mongoose_1.default.connect(uri);
    mongoose_1.default.connection.on("open", () => {
        console.log("Connected to database");
    });
    mongoose_1.default.connection.on("error", (err) => {
        console.log(`\nERROR: ${err}\n`);
    });
    mongoose_1.default.connection.on("connection", (err) => {
        console.log("\nConnected to Database");
    });
    mongoose_1.default.connection.on("disconnected", (err) => {
        console.log("\nThe Application has been disconnected from the database");
    });
};
exports.dbConnect = dbConnect;
