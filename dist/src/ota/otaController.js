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
exports.OTAController = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = require("express");
const otaService_1 = require("./otaService");
class OTAController {
    constructor(auth, storage) {
        this._router = (0, express_1.Router)();
        const otaService = new otaService_1.OTAService(storage);
        this._router.get("/", (req, res, next) => {
            console.log("***************** get /ota  ===> ota check request");
            next();
        });
        this._router.get('/', auth.authenticateDeviceOTAMiddleWare());
        this._router.get('/', (req, res) => __awaiter(this, void 0, void 0, function* () {
            //const deviceId = auth.getDeviceIdFromJWTToken(req.headers.jwtToken) as string;
            const deviceId = auth.getDeviceIdFromJWTTokenPayload(req.headers.jwtToken);
            //const currentVersionCode = parseInt(req.query.currentVersionCode as any, 10);
            let deviceOtaData = {
                packageName: req.query.packageName,
                currentVersionName: req.query.currentVersionName,
                currentVersionCode: parseInt(req.query.currentVersionCode),
                currentFlavor: req.query.currentFlavor,
                currentBuildType: req.query.currentBuildType
            };
            return otaService.handleCheckOTA(deviceId, deviceOtaData)
                .then(result => {
                return res.status(200).send(result);
            })
                .catch((err) => {
                return res.status(500).send(err);
            });
        }));
        this._router.post("/", (req, res, next) => {
            console.log("***************** post /ota  ===> ota get Download link request");
            next();
        });
        this._router.post('/', auth.authenticateDeviceOTAMiddleWare());
        this._router.post('/', (req, res) => {
            return otaService.genreateOTADownloadLink(process.env.HOST_IP, req.body)
                .then(result => {
                return res.status(200).send(result);
            })
                .catch(err => {
                return res.status(500).send(err);
            });
        });
    }
    get router() {
        return this._router;
    }
}
exports.OTAController = OTAController;
