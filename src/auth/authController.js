"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
var dotenv = require("dotenv");
dotenv.config();
var express_1 = require("express");
var authService_1 = require("./authService");
var AuthController = /** @class */ (function () {
    function AuthController(db, auth) {
        this._router = (0, express_1.Router)();
        var authService = new authService_1.AuthService(db, auth);
        this._router.post("/oauth", function (req, res, next) {
            console.log("***************** post /oauth  ===> token request");
            next();
        });
        this._router.post('/oauth', auth.authenticateDevicePubkeyMiddleWare());
        this._router.post('/oauth', function (req, res) {
            var deviceId = auth.getDeviceIdFromJWTToken(req.headers.jwtToken);
            console.log(deviceId);
            if (deviceId) {
                console.log(deviceId);
                return authService.handleDeviceGenerateToken(deviceId)
                    .then(function (tokenResponse) {
                    console.log("######## tokens sent successuflly to device");
                    res.status(200).send(tokenResponse);
                })
                    .catch(function (err) { return res.status(err.code).send(JSON.stringify(err)); });
            }
            else {
                console.log("Unauthorized");
                return res.status(401).send('Unauthorized');
            }
        });
        this._router.put("/oauth", function (req, res, next) {
            console.log("***************** put /oauth  ===>refresh token request");
            next();
        });
        this._router.put('/oauth', auth.authenticateDevicePubkeyMiddleWare());
        this._router.put('/oauth', function (req, res) {
            var refreshToken = req.body.refreshToken;
            var deviceId = auth.getDeviceIdFromJWTToken(req.headers.jwtToken);
            if (deviceId) {
                return authService.handleDeviceRefreshToken(deviceId, refreshToken)
                    .then(function (tokenResponse) {
                    // console.log("######## refresh token sent successuflly to device");
                    return res.status(200).send(tokenResponse);
                }).catch(function (err) {
                    return res.status(err.code).send(JSON.stringify(err));
                });
            }
            else {
                return res.status(401).send('Unauthorized');
            }
        });
    }
    Object.defineProperty(AuthController.prototype, "router", {
        get: function () {
            return this._router;
        },
        enumerable: false,
        configurable: true
    });
    return AuthController;
}());
exports.AuthController = AuthController;
