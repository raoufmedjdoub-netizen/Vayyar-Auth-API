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
exports.DeviceAssetService = void 0;
var stream_1 = require("stream");
var fs_1 = require("fs");
var DeviceAssetService = /** @class */ (function () {
    function DeviceAssetService(storage) {
        this.storage = storage;
    }
    DeviceAssetService.prototype.getAssetFromStorage = function (name) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve, reject) { return __awaiter(_this, void 0, void 0, function () {
                        var size_1, buffer, error_1;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    _a.trys.push([0, 2, , 3]);
                                    size_1 = 0;
                                    buffer = Buffer.from("");
                                    /* await this.storage.listObjects("assets",'',true,stream=>{
                    
                                    }) */
                                    return [4 /*yield*/, this.storage.getObject('assets', name).then(function (dataStream) {
                                            dataStream.on('data', function (chunk) {
                                                size_1 += chunk.length;
                                                buffer = Buffer.concat([buffer, chunk]);
                                            });
                                            dataStream.on('end', function () {
                                                console.log('End. Total size = ' + size_1);
                                                resolve(buffer);
                                            });
                                            dataStream.on('error', function (err) {
                                                console.log(err);
                                            });
                                        })];
                                case 1:
                                    /* await this.storage.listObjects("assets",'',true,stream=>{
                    
                                    }) */
                                    _a.sent();
                                    return [3 /*break*/, 3];
                                case 2:
                                    error_1 = _a.sent();
                                    reject(error_1);
                                    return [3 /*break*/, 3];
                                case 3: return [2 /*return*/];
                            }
                        });
                    }); })];
            });
        });
    };
    DeviceAssetService.prototype.sendAsset = function (asset, response) {
        response.setHeader("Content-Type", 'application/octet-stream');
        response.setHeader("Content-Length", asset.length);
        //response.setHeader("Transfer-Encoding","gzip")
        var readable = new stream_1.Readable();
        readable._read = function () { };
        readable.push(asset);
        readable.push(null);
        readable.pipe(response);
    };
    DeviceAssetService.prototype.sendAsset__ = function (response) {
        var readStream = fs_1.default.createReadStream("/root/ww_WalabotHome_0.38.6.2.0x5e15ac12.bin");
        response.setHeader("Content-Type", 'application/octet-stream');
        //response.setHeader("Content-Length",360114)
        readStream.pipe(response);
    };
    return DeviceAssetService;
}());
exports.DeviceAssetService = DeviceAssetService;
