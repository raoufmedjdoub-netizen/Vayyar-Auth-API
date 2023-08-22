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
exports.AuthService = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
class AuthService {
    constructor(db, auth) {
        this.db = db;
        this.auth = auth;
    }
    handleDeviceGenerateToken(deviceId) {
        return __awaiter(this, void 0, void 0, function* () {
            const idToken = this.auth.generateDeviceIdToken(deviceId);
            const refreshToken = yield this.auth.generateRefreshToken(deviceId);
            const tokenResponse = { idToken: idToken, refreshToken: refreshToken.token, type: "jwt", expiresIn: 3600 };
            return tokenResponse;
        });
    }
    handleDeviceRefreshToken(deviceId, refreshToken) {
        return __awaiter(this, void 0, void 0, function* () {
            const device = yield this.db.DeviceUser.findOne({ _id: deviceId });
            if (device.refreshToken.token === refreshToken) {
                return this.handleDeviceGenerateToken(deviceId);
            }
            return null;
        });
    }
}
exports.AuthService = AuthService;
