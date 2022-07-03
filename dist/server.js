"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const cors_1 = __importDefault(require("cors"));
const balances_1 = __importDefault(require("./routes/balances"));
const stakers_1 = __importDefault(require("./routes/stakers"));
const dbConnect_1 = require("./dbConnect");
dotenv_1.default.config();
(0, dbConnect_1.dbConnect)(process.env.DB_CONNECTION_URI || "a");
const app = (0, express_1.default)();
const port = process.env.PORT;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get('/', (_req, res) => {
    return res.send('Express * Typescript server');
});
app.use('/api/balances', balances_1.default);
app.use("/api/stakers", stakers_1.default);
app.listen(port, () => {
    console.log(` [server]: Server is running at "http://localhost:${port}"`);
});
