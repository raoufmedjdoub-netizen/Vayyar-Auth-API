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
exports.Storage = void 0;
var Minio = require("minio");
var dotenv = require("dotenv");
dotenv.config();
var Storage = /** @class */ (function () {
    function Storage() {
        this.STORAGE_HOST = process.env.STORAGE_URL ? process.env.STORAGE_URL : 'localhost';
        this.STORAGE_KEY = process.env.STORAGE_KEY;
        this.STORAGE_SECRET = process.env.STORAGE_SECRET;
        this.client = new Minio.Client({
            endPoint: this.STORAGE_HOST,
            port: parseInt(process.env.STORAGE_PORT),
            useSSL: false,
            accessKey: this.STORAGE_KEY,
            secretKey: this.STORAGE_SECRET
        });
    }
    Storage.prototype.init = function () {
        return __awaiter(this, void 0, void 0, function () {
            var otaExists, diagnosticsExists, telemetryExists, algoParamsExists, deviceAssetsExists, err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 16, , 17]);
                        return [4 /*yield*/, this.client.bucketExists('ota')];
                    case 1:
                        otaExists = _a.sent();
                        console.log("OTA Bucket exists: ".concat(otaExists));
                        if (!!otaExists) return [3 /*break*/, 3];
                        console.log('Creating OTA Bucket');
                        return [4 /*yield*/, this.client.makeBucket('ota', '')];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3: return [4 /*yield*/, this.client.bucketExists('diagnostics')];
                    case 4:
                        diagnosticsExists = _a.sent();
                        console.log("diagnostic Bucket exists ".concat(diagnosticsExists));
                        if (!!diagnosticsExists) return [3 /*break*/, 6];
                        console.log('Creating diagnostics Bucket');
                        return [4 /*yield*/, this.client.makeBucket('diagnostics', '')];
                    case 5:
                        _a.sent();
                        _a.label = 6;
                    case 6: return [4 /*yield*/, this.client.bucketExists('telemetry')];
                    case 7:
                        telemetryExists = _a.sent();
                        console.log("telemetry Bucket exists ".concat(telemetryExists));
                        if (!!telemetryExists) return [3 /*break*/, 9];
                        console.log('Creating telemetry Bucket');
                        return [4 /*yield*/, this.client.makeBucket('telemetry', '')];
                    case 8:
                        _a.sent();
                        _a.label = 9;
                    case 9: return [4 /*yield*/, this.client.bucketExists('algo')];
                    case 10:
                        algoParamsExists = _a.sent();
                        console.log("algo params Bucket exists ".concat(algoParamsExists));
                        if (!!algoParamsExists) return [3 /*break*/, 12];
                        console.log('Creating algo params Bucket');
                        return [4 /*yield*/, this.client.makeBucket('algo', '')];
                    case 11:
                        _a.sent();
                        _a.label = 12;
                    case 12: return [4 /*yield*/, this.client.bucketExists('assets')];
                    case 13:
                        deviceAssetsExists = _a.sent();
                        console.log("assets Bucket exists ".concat(algoParamsExists));
                        if (!!deviceAssetsExists) return [3 /*break*/, 15];
                        console.log('Creating assets params Bucket');
                        return [4 /*yield*/, this.client.makeBucket('assets', '')];
                    case 14:
                        _a.sent();
                        _a.label = 15;
                    case 15: return [3 /*break*/, 17];
                    case 16:
                        err_1 = _a.sent();
                        console.warn(err_1);
                        return [3 /*break*/, 17];
                    case 17: return [2 /*return*/];
                }
            });
        });
    };
    Storage.prototype.getObject = function (bucket, file) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.client.getObject(bucket, file)];
            });
        });
    };
    Storage.prototype.getDownloadUrl = function (host, bucket, file) {
        return __awaiter(this, void 0, void 0, function () {
            var signedUrl, url;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.client.presignedGetObject(bucket, file, 60 * 60)];
                    case 1:
                        signedUrl = _a.sent();
                        url = new URL(signedUrl);
                        url.host = host;
                        return [2 /*return*/, url];
                }
            });
        });
    };
    Storage.prototype.getUploadUrl = function (host, bucket, file, expiry) {
        return __awaiter(this, void 0, void 0, function () {
            var signedUrl, url;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.client.presignedPutObject(bucket, file, expiry)
                        //Here you should return a direct url for the ota download
                    ];
                    case 1:
                        signedUrl = _a.sent();
                        url = new URL(signedUrl);
                        url.host = host;
                        //console.log("upload link");
                        //console.log(url.toString());
                        return [2 /*return*/, url];
                }
            });
        });
    };
    Storage.prototype.objectExists = function (bucket, file) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve, reject) { return __awaiter(_this, void 0, void 0, function () {
                        var data_1, stream;
                        return __generator(this, function (_a) {
                            try {
                                data_1 = [];
                                stream = this.client.listObjects(bucket, "", true);
                                stream.on('data', function (obj) {
                                    data_1.push(obj.name);
                                });
                                stream.on("end", function () {
                                    console.log(data_1);
                                    if (data_1.includes('file')) {
                                        resolve(true);
                                    }
                                    reject(false);
                                });
                                stream.on('error', function (err) { console.log(err); });
                            }
                            catch (error) {
                                console.log(error);
                            }
                            return [2 /*return*/];
                        });
                    }); })];
            });
        });
    };
    return Storage;
}());
exports.Storage = Storage;
