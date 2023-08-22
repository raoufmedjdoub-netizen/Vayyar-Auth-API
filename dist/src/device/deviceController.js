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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeviceController = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = require("express");
const deviceService_1 = require("./deviceService");
class DeviceController {
    constructor(auth, deviceRepository) {
        this._router = (0, express_1.Router)();
        const deviceService = new deviceService_1.DeviceService(auth, deviceRepository);
        this._router.post("/", (req, res, next) => {
            console.log("***************** get /device  ===> register request");
            next();
        });
        this._router.post("/", auth.validateDeviceMiddleWare());
        this._router.post('/', (req, res) => __awaiter(this, void 0, void 0, function* () {
            const decoded = req.headers.jwtToken;
            const deviceId = decoded['header'] ? decoded['header'].deviceId : null;
            console.log(deviceId);
            return yield deviceService.handleRegister(deviceId, req.body)
                .then(response => {
                /* console.log("####### device registered successfully ######");
                console.log(response); */
                return res.status(200).send(response);
            })
                .catch((err) => {
                return res.status(err.code).send(JSON.stringify(err));
            });
        }));
    }
    get router() {
        return this._router;
    }
}
exports.DeviceController = DeviceController;
