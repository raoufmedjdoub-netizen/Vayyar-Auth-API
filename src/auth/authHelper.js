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
exports.AuthHelper = void 0;
var dotenv = require("dotenv");
dotenv.config();
var jsonwebtoken_1 = require("jsonwebtoken");
var crypto_1 = require("crypto");
var AuthHelper = exports.AuthHelper = /** @class */ (function () {
    function AuthHelper(db) {
        this.db = db;
    }
    AuthHelper.prototype.validateDeviceMiddleWare = function () {
        var _this = this;
        return function (req, res, next) {
            var token = _this.getJwtTokenFromHeader(req);
            if (!token) {
                res.status(401).send('Unauthorized');
                return;
            }
            var decodedToken = _this.decodeJwtToken(token, AuthHelper.KEY);
            if (!decodedToken) {
                res.status(401).send('Unauthorized');
                return;
            }
            req.headers.jwtToken = decodedToken;
            next();
        };
    };
    AuthHelper.prototype.getJwtTokenFromHeader = function (req) {
        var authorizationHeader = req.header('Authorization');
        if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
            return null;
        }
        var idToken = authorizationHeader.split('Bearer ')[1];
        if (!idToken || idToken === 'null') {
            return null;
        }
        return idToken;
    };
    AuthHelper.prototype.decodeJwtToken = function (jwtToken, publicKey) {
        var token = jsonwebtoken_1.default.verify(jwtToken, publicKey);
        if (token) {
            var fullDecodedJwt = jsonwebtoken_1.default.decode(jwtToken, { complete: true });
            return fullDecodedJwt;
        }
        return null;
    };
    AuthHelper.prototype.setDeviceKey = function (deviceId, pubKey) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.db.DeviceUser.updateOne({ _id: deviceId }, { $set: { _id: deviceId, pubKey: pubKey } }, { upsert: true })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AuthHelper.prototype.getDeviceKey = function (deviceId) {
        return __awaiter(this, void 0, void 0, function () {
            var result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.db.DeviceUser.findOne({ _id: deviceId })];
                    case 1:
                        result = _a.sent();
                        return [2 /*return*/, result.pubKey];
                }
            });
        });
    };
    AuthHelper.prototype.setDeviceMqttPass = function (deviceId) {
        return __awaiter(this, void 0, void 0, function () {
            var error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.db.DeviceMqttAuth.updateOne({ client_id: deviceId }, {
                                $set: {
                                    mountPoint: "",
                                    client_id: deviceId,
                                    username: deviceId,
                                    passhash: process.env.MQTT_PASSHASH,
                                    publish_acl: [
                                        { pattern: '/devices/+/state' },
                                        { pattern: '/devices/+/events/telemetry' },
                                        { pattern: '/devices/+/events/analytics' },
                                        { pattern: '/devices/+/events' }
                                    ],
                                    subscribe_acl: [
                                        { pattern: '/devices/+/commands/#' },
                                        { pattern: '/devices/+/config' }
                                    ]
                                }
                            }, { upsert: true })];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        error_1 = _a.sent();
                        console.log(error_1);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    AuthHelper.prototype.authenticateDevicePubkeyMiddleWare = function () {
        var _this = this;
        return function (req, res, next) { return __awaiter(_this, void 0, void 0, function () {
            var token, decodedUnverfiedJWT, deviceId, devicePubKey, decoded, isExpired;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        token = this.getJwtTokenFromHeader(req);
                        if (!token) {
                            res.status(401).send('Unauthorized');
                            return [2 /*return*/];
                        }
                        decodedUnverfiedJWT = jsonwebtoken_1.default.decode(token, { complete: true });
                        deviceId = decodedUnverfiedJWT['header']['deviceId'];
                        return [4 /*yield*/, this.getDeviceKey(deviceId)];
                    case 1:
                        devicePubKey = _a.sent();
                        try {
                            decoded = this.decodeJwtToken(token, devicePubKey);
                            console.log(decoded);
                            req.headers.jwtToken = decoded;
                            next();
                        }
                        catch (err) {
                            isExpired = false;
                            if (isExpired) {
                                console.log("expired");
                                res.status(401).send({ errorCode: 'expired', message: 'Token Expired' });
                            }
                            else {
                                console.log("not_found");
                                res.status(400).send({ errorCode: 'not_found', message: 'Error' });
                            }
                            return [2 /*return*/];
                        }
                        return [2 /*return*/];
                }
            });
        }); };
    };
    AuthHelper.prototype.authenticateDeviceOTAMiddleWare = function () {
        var _this = this;
        return function (req, res, next) { return __awaiter(_this, void 0, void 0, function () {
            var token, decoded, isExpired;
            return __generator(this, function (_a) {
                token = this.getJwtTokenFromHeader(req);
                if (!token) {
                    res.status(401).send('Unauthorized');
                    return [2 /*return*/];
                }
                if (!this.verifyIdToken(token)) {
                    res.status(400).send({ errorCode: 'invalid_signature', message: 'Error' });
                }
                this.verifyIdToken(token);
                try {
                    decoded = jsonwebtoken_1.default.decode(token, { complete: true });
                    req.headers.jwtToken = decoded;
                    next();
                }
                catch (error) {
                    isExpired = false;
                    if (isExpired) {
                        res.status(401).send({ errorCode: 'expired', message: 'Token Expired' });
                    }
                    else {
                        res.status(400).send({ errorCode: 'not_found', message: 'Error' });
                    }
                    return [2 /*return*/];
                }
                return [2 /*return*/];
            });
        }); };
    };
    AuthHelper.prototype.getDeviceIdFromJWTToken = function (decodedJWT) {
        if (decodedJWT) {
            var deviceId = decodedJWT['deviceId'];
            if (!deviceId) {
                var headers = decodedJWT['header'];
                if (headers) {
                    deviceId = headers['deviceId'];
                }
            }
            return deviceId;
        }
        return null;
    };
    AuthHelper.prototype.getDeviceIdFromJWTTokenPayload = function (decodedJWT) {
        if (decodedJWT) {
            var deviceId = decodedJWT['deviceId'];
            if (!deviceId) {
                var payload = decodedJWT['payload'];
                deviceId = payload['device'];
            }
            return deviceId;
        }
        return null;
    };
    AuthHelper.prototype.generateDeviceIdToken = function (deviceId) {
        return jsonwebtoken_1.default.sign({ uid: deviceId, device: deviceId }, process.env.JWTSECRET, { expiresIn: 3600 });
    };
    AuthHelper.prototype.generateRefreshToken = function (deviceId) {
        return __awaiter(this, void 0, void 0, function () {
            var newRefreshToken, refreshTokenResponse;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        newRefreshToken = (0, crypto_1.randomBytes)(32).toString('hex');
                        refreshTokenResponse = { createdTimestampMills: Date.now(), expiry: 60 * 24, token: newRefreshToken };
                        return [4 /*yield*/, this.db.DeviceUser.updateOne({ _id: deviceId }, { $set: { refreshToken: refreshTokenResponse } }, { upsert: true })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, refreshTokenResponse];
                }
            });
        });
    };
    AuthHelper.prototype.verifyIdToken = function (idToken) {
        var checkSignature = jsonwebtoken_1.default.verify(idToken, process.env.JWTSECRET);
        if (!checkSignature) {
            return false;
        }
        return true;
    };
    AuthHelper.KEY = '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAol2+sYQPHCEUzOiMkPwk\npvOAMELjKGd7tUh5six+INLtddkM8bg1UfioRRH2guk2cNq1+xhj1nsN1bPUK+2g\nL0rz1715ld/BtFwn4TDCk4NDMpRvBFTL7l+SL+MHEwcllP+ELVxfbKXSJmSQ4vX7\ndDfX+Tr83AQ6D3rEfx6zltrHaQvkp7tM6QxzZ4nxaxt/muusP/ziN/VKZL2bZRVv\nWtHStaXH+cg8j9Y+ziq8PO4jn2gns0P2hUewfLOcAB9NeoQztMIyLdZVq8VbEIt5\nM6WhZqguzvkoAdxtGSvlp/9RbMdCjcHeNrSoGolfFIFINdC6oib0i1Uv92DzfM32\nswIDAQAB\n-----END PUBLIC KEY-----';
    return AuthHelper;
}());
