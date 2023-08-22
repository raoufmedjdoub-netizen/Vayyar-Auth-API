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
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OTAController = void 0;
var dotenv = require("dotenv");
dotenv.config();
var express_1 = require("express");
var otaService_1 = require("./otaService");
var OTAController = /** @class */ (function () {
    function OTAController(auth, storage) {
        var _this = this;
        this._router = (0, express_1.Router)();
        var otaService = new otaService_1.OTAService(storage);
        this._router.get("/", function (req, res, next) {
            console.log("***************** get /ota  ===> ota check request");
            next();
        });
        this._router.get('/', auth.authenticateDeviceOTAMiddleWare());
        this._router.get('/', function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var deviceId, deviceOtaData;
            return __generator(this, function (_a) {
                deviceId = auth.getDeviceIdFromJWTTokenPayload(req.headers.jwtToken);
                deviceOtaData = {
                    packageName: req.query.packageName,
                    currentVersionName: req.query.currentVersionName,
                    currentVersionCode: parseInt(req.query.currentVersionCode),
                    currentFlavor: req.query.currentFlavor,
                    currentBuildType: req.query.currentBuildType
                };
                return [2 /*return*/, otaService.handleCheckOTA(deviceId, deviceOtaData)
                        .then(function (result) {
                        return res.status(200).send(result);
                    })
                        .catch(function (err) {
                        return res.status(500).send(err);
                    })];
            });
        }); });
        this._router.post("/", function (req, res, next) {
            console.log("***************** post /ota  ===> ota get Download link request");
            next();
        });
        this._router.post('/', auth.authenticateDeviceOTAMiddleWare());
        this._router.post('/', function (req, res) {
            return otaService.genreateOTADownloadLink(process.env.HOST_IP, req.body)
                .then(function (result) {
                return res.status(200).send(result);
            })
                .catch(function (err) {
                return res.status(500).send(err);
            });
        });
    }
    Object.defineProperty(OTAController.prototype, "router", {
        get: function () {
            return this._router;
        },
        enumerable: false,
        configurable: true
    });
    return OTAController;
}());
exports.OTAController = OTAController;
