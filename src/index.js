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
var dotenv = require("dotenv");
dotenv.config();
var express_1 = require("express");
var cors_1 = require("cors");
var mongodbClient_js_1 = require("./database/mongodbClient.js");
var deviceController_js_1 = require("./device/deviceController.js");
var authHelper_js_1 = require("./auth/authHelper.js");
var deviceRepository_js_1 = require("./device/deviceRepository.js");
var authController_js_1 = require("./auth/authController.js");
var otaController_js_1 = require("./ota/otaController.js");
var storageController_js_1 = require("./storage/storageController.js");
var diagnosticsController_js_1 = require("./diagnostics/diagnosticsController.js");
var algoController_js_1 = require("./algo/algoController.js");
var deviceAssetController_js_1 = require("./asset/deviceAssetController.js");
mongodbClient_js_1.DbClient.create().then(function (dbConnection) { return __awaiter(void 0, void 0, void 0, function () {
    var corsOptions, port, app, db, auth, storage, deviceRepository, deviceController, authController, otaController, diagnosticController, algoController, deviceAssetController;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                corsOptions = {
                    origin: "*",
                    credentials: true,
                    optionSuccessStatus: 200,
                };
                port = process.env.PORT || 5051;
                app = (0, express_1.default)();
                db = dbConnection;
                auth = new authHelper_js_1.AuthHelper(db);
                storage = new storageController_js_1.Storage();
                return [4 /*yield*/, storage.init()];
            case 1:
                _a.sent();
                deviceRepository = new deviceRepository_js_1.DeviceRepository(db);
                deviceController = new deviceController_js_1.DeviceController(auth, deviceRepository);
                authController = new authController_js_1.AuthController(db, auth);
                otaController = new otaController_js_1.OTAController(auth, storage);
                diagnosticController = new diagnosticsController_js_1.DiagnosticController(auth, storage);
                algoController = new algoController_js_1.AlgoController(auth, storage);
                deviceAssetController = new deviceAssetController_js_1.DeviceAssetController(auth, storage);
                app.use(express_1.default.json());
                app.use((0, cors_1.default)(corsOptions));
                app.use("/device", deviceController.router);
                app.use("/token", authController.router);
                app.use("/ota", otaController.router);
                app.use("/diagnostics", diagnosticController.router);
                app.use("/algo", algoController.router);
                app.use("/device-asset", deviceAssetController.router);
                app.listen(port, function () {
                    console.log("Server running on http://localhost:".concat(port));
                });
                return [2 /*return*/];
        }
    });
}); }).catch(function (error) {
    console.log(error);
});
