"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlgoController = void 0;
var express_1 = require("express");
var algoService_1 = require("./algoService");
var AlgoController = /** @class */ (function () {
    function AlgoController(auth, storage) {
        this._router = express_1.default.Router();
        var algoService = new algoService_1.AlgoService(storage);
        this._router.get("/:deviceId", function (req, res, next) {
            console.log("***************** get /algo  ===>  get sensitive map");
            next();
        });
        this._router.get('/:deviceId', function (req, res) {
            var deviceId = auth.getDeviceIdFromJWTToken(req.headers.jwtToken);
            res.status(200).send({});
        });
    }
    Object.defineProperty(AlgoController.prototype, "router", {
        get: function () {
            return this._router;
        },
        enumerable: false,
        configurable: true
    });
    return AlgoController;
}());
exports.AlgoController = AlgoController;
