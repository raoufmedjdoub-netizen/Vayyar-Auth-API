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
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const mongodbClient_js_1 = require("./database/mongodbClient.js");
const deviceController_js_1 = require("./device/deviceController.js");
const authHelper_js_1 = require("./auth/authHelper.js");
const deviceRepository_js_1 = require("./device/deviceRepository.js");
const authController_js_1 = require("./auth/authController.js");
const otaController_js_1 = require("./ota/otaController.js");
const storageController_js_1 = require("./storage/storageController.js");
const diagnosticsController_js_1 = require("./diagnostics/diagnosticsController.js");
const algoController_js_1 = require("./algo/algoController.js");
const deviceAssetController_js_1 = require("./asset/deviceAssetController.js");
const mqttController_js_1 = require("../mqtt/mqttController.js");
mongodbClient_js_1.DbClient.create().then((dbConnection) => __awaiter(void 0, void 0, void 0, function* () {
    const corsOptions = {
        origin: "*",
        credentials: true,
        optionSuccessStatus: 200,
    };
    const port = process.env.PORT || 5051;
    const app = (0, express_1.default)();
    const db = dbConnection;
    const mqtt = new mqttController_js_1.MqttController();
    console.log(mqtt.MQTT_URL);
    console.log(mqtt.MQTT_OPTIONS);
    mqtt.init();
    const auth = new authHelper_js_1.AuthHelper(db);
    const storage = new storageController_js_1.Storage();
    yield storage.init();
    const deviceRepository = new deviceRepository_js_1.DeviceRepository(db);
    const deviceController = new deviceController_js_1.DeviceController(auth, deviceRepository);
    const authController = new authController_js_1.AuthController(db, auth);
    const otaController = new otaController_js_1.OTAController(auth, storage);
    const diagnosticController = new diagnosticsController_js_1.DiagnosticController(auth, storage);
    const algoController = new algoController_js_1.AlgoController(auth, storage);
    const deviceAssetController = new deviceAssetController_js_1.DeviceAssetController(auth, storage);
    app.use(express_1.default.json());
    app.use((0, cors_1.default)(corsOptions));
    app.use("/device", deviceController.router);
    app.use("/token", authController.router);
    app.use("/ota", otaController.router);
    app.use("/diagnostics", diagnosticController.router);
    app.use("/algo", algoController.router);
    app.use("/device-asset", deviceAssetController.router);
    app.listen(port, () => {
        console.log(`Server running on http://localhost:${port}`);
    });
})).catch(error => {
    console.log(error);
});
