"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = require("express");
const authService_1 = require("./authService");
class AuthController {
    constructor(db, auth) {
        this._router = (0, express_1.Router)();
        const authService = new authService_1.AuthService(db, auth);
        this._router.post("/oauth", (req, res, next) => {
            console.log("***************** post /oauth  ===> token request");
            next();
        });
        this._router.post('/oauth', auth.authenticateDevicePubkeyMiddleWare());
        this._router.post('/oauth', (req, res) => {
            const deviceId = auth.getDeviceIdFromJWTToken(req.headers.jwtToken);
            if (deviceId) {
                return authService.handleDeviceGenerateToken(deviceId)
                    .then((tokenResponse) => {
                    console.log("######## tokens sent successuflly to device");
                    console.log(JSON.stringify(tokenResponse));
                    res.status(200).send(tokenResponse);
                })
                    .catch((err) => res.status(err.code).send(JSON.stringify(err)));
            }
            else {
                console.log("Unauthorized");
                return res.status(401).send('Unauthorized');
            }
        });
        this._router.put("/oauth", (req, res, next) => {
            console.log("***************** put /oauth  ===>refresh token request");
            next();
        });
        this._router.put('/oauth', auth.authenticateDevicePubkeyMiddleWare());
        this._router.put('/oauth', (req, res) => {
            const refreshToken = req.body.refreshToken;
            const deviceId = auth.getDeviceIdFromJWTToken(req.headers.jwtToken);
            if (deviceId) {
                return authService.handleDeviceRefreshToken(deviceId, refreshToken)
                    .then(tokenResponse => {
                    // console.log("######## refresh token sent successuflly to device");
                    return res.status(200).send(tokenResponse);
                }).catch((err) => {
                    return res.status(err.code).send(JSON.stringify(err));
                });
            }
            else {
                return res.status(401).send('Unauthorized');
            }
        });
    }
    get router() {
        return this._router;
    }
}
exports.AuthController = AuthController;
