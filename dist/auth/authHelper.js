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
exports.AuthHelper = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const crypto_1 = require("crypto");
class AuthHelper {
    constructor(db) {
        this.db = db;
    }
    validateDeviceMiddleWare() {
        return (req, res, next) => {
            const token = this.getJwtTokenFromHeader(req);
            if (!token) {
                res.status(401).send('Unauthorized');
                return;
            }
            const decodedToken = this.decodeJwtToken(token, AuthHelper.KEY);
            if (!decodedToken) {
                res.status(401).send('Unauthorized');
                return;
            }
            req.headers.jwtToken = decodedToken;
            next();
        };
    }
    getJwtTokenFromHeader(req) {
        const authorizationHeader = req.header('Authorization');
        if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
            return null;
        }
        const idToken = authorizationHeader.split('Bearer ')[1];
        if (!idToken || idToken === 'null') {
            return null;
        }
        return idToken;
    }
    decodeJwtToken(jwtToken, publicKey) {
        const token = jsonwebtoken_1.default.verify(jwtToken, publicKey);
        if (token) {
            const fullDecodedJwt = jsonwebtoken_1.default.decode(jwtToken, { complete: true });
            return fullDecodedJwt;
        }
        return null;
    }
    setDeviceKey(deviceId, pubKey) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.db.DeviceUser.updateOne({ _id: deviceId }, { $set: { _id: deviceId, pubKey } }, { upsert: true });
        });
    }
    getDeviceKey(deviceId) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield this.db.DeviceUser.findOne({ _id: deviceId });
            return result.pubKey;
        });
    }
    setDeviceMqttPass(deviceId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                yield this.db.DeviceMqttAuth.updateOne({ client_id: deviceId }, {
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
                }, { upsert: true });
            }
            catch (error) {
                console.log(error);
            }
        });
    }
    authenticateDevicePubkeyMiddleWare() {
        return (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const token = this.getJwtTokenFromHeader(req);
            if (!token) {
                res.status(401).send('Unauthorized');
                return;
            }
            //TODO: Used the store device pubkey from the register request to verify the jwtToken
            const decodedUnverfiedJWT = jsonwebtoken_1.default.decode(token, { complete: true });
            const deviceId = decodedUnverfiedJWT['header']['deviceId'];
            const devicePubKey = yield this.getDeviceKey(deviceId);
            try {
                const decoded = this.decodeJwtToken(token, devicePubKey);
                req.headers.jwtToken = decoded;
                next();
            }
            catch (err) {
                const isExpired = false; //Check expiration using error
                if (isExpired) {
                    console.log("expired");
                    res.status(401).send({ errorCode: 'expired', message: 'Token Expired' });
                }
                else {
                    console.log("not_found");
                    res.status(400).send({ errorCode: 'not_found', message: 'Error' });
                }
                return;
            }
        });
    }
    authenticateDeviceOTAMiddleWare() {
        return (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const token = this.getJwtTokenFromHeader(req);
            if (!token) {
                res.status(401).send('Unauthorized');
                return;
            }
            if (!this.verifyIdToken(token)) {
                res.status(400).send({ errorCode: 'invalid_signature', message: 'Error' });
            }
            this.verifyIdToken(token);
            try {
                const decoded = jsonwebtoken_1.default.decode(token, { complete: true });
                req.headers.jwtToken = decoded;
                next();
            }
            catch (error) {
                const isExpired = false; //Check expiration using error
                if (isExpired) {
                    res.status(401).send({ errorCode: 'expired', message: 'Token Expired' });
                }
                else {
                    res.status(400).send({ errorCode: 'not_found', message: 'Error' });
                }
                return;
            }
        });
    }
    getDeviceIdFromJWTToken(decodedJWT) {
        if (decodedJWT) {
            let deviceId = decodedJWT['deviceId'];
            if (!deviceId) {
                const headers = decodedJWT['header'];
                if (headers) {
                    deviceId = headers['deviceId'];
                }
            }
            return deviceId;
        }
        return null;
    }
    getDeviceIdFromJWTTokenPayload(decodedJWT) {
        if (decodedJWT) {
            let deviceId = decodedJWT['deviceId'];
            if (!deviceId) {
                const payload = decodedJWT['payload'];
                deviceId = payload['device'];
            }
            return deviceId;
        }
        return null;
    }
    generateDeviceIdToken(deviceId) {
        return jsonwebtoken_1.default.sign({ uid: deviceId, device: deviceId }, process.env.JWTSECRET, { expiresIn: 3600 });
    }
    generateRefreshToken(deviceId) {
        return __awaiter(this, void 0, void 0, function* () {
            const newRefreshToken = (0, crypto_1.randomBytes)(32).toString('hex');
            const refreshTokenResponse = { createdTimestampMills: Date.now(), expiry: 60 * 24, token: newRefreshToken };
            yield this.db.DeviceUser.updateOne({ _id: deviceId }, { $set: { refreshToken: refreshTokenResponse } }, { upsert: true });
            return refreshTokenResponse;
        });
    }
    verifyIdToken(idToken) {
        const checkSignature = jsonwebtoken_1.default.verify(idToken, process.env.JWTSECRET);
        if (!checkSignature) {
            return false;
        }
        return true;
    }
}
AuthHelper.KEY = '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAol2+sYQPHCEUzOiMkPwk\npvOAMELjKGd7tUh5six+INLtddkM8bg1UfioRRH2guk2cNq1+xhj1nsN1bPUK+2g\nL0rz1715ld/BtFwn4TDCk4NDMpRvBFTL7l+SL+MHEwcllP+ELVxfbKXSJmSQ4vX7\ndDfX+Tr83AQ6D3rEfx6zltrHaQvkp7tM6QxzZ4nxaxt/muusP/ziN/VKZL2bZRVv\nWtHStaXH+cg8j9Y+ziq8PO4jn2gns0P2hUewfLOcAB9NeoQztMIyLdZVq8VbEIt5\nM6WhZqguzvkoAdxtGSvlp/9RbMdCjcHeNrSoGolfFIFINdC6oib0i1Uv92DzfM32\nswIDAQAB\n-----END PUBLIC KEY-----';
exports.AuthHelper = AuthHelper;
