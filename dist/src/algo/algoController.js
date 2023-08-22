"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlgoController = void 0;
const express_1 = __importDefault(require("express"));
const algoService_1 = require("./algoService");
class AlgoController {
    get router() {
        return this._router;
    }
    constructor(auth, storage) {
        this._router = express_1.default.Router();
        const algoService = new algoService_1.AlgoService(storage);
        this._router.get("/:deviceId", (req, res, next) => {
            console.log("***************** get /algo  ===>  get sensitive map");
            next();
        });
        this._router.get('/:deviceId', (req, res) => {
            const deviceId = auth.getDeviceIdFromJWTToken(req.headers.jwtToken);
            res.status(200).send({});
        });
    }
}
exports.AlgoController = AlgoController;
