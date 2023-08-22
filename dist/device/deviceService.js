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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeviceService = void 0;
const error_1 = require("../error");
class DeviceService {
    constructor(auth, deviceRepository) {
        this.auth = auth;
        this.deviceRepository = deviceRepository;
    }
    handleRegister(deviceId, registrationRequest) {
        return __awaiter(this, void 0, void 0, function* () {
            //console.log(`handleRegister ${deviceId} ${JSON.stringify(registrationRequest)}`);
            if (!registrationRequest ||
                !deviceId ||
                deviceId !== registrationRequest.deviceInfo.deviceId) {
                return Promise.reject((0, error_1.AppError)(403, "Unauthorized"));
            }
            //SAVE device Data in database (pubkey; mqtt auth; device info)
            yield this.auth.setDeviceKey(deviceId, registrationRequest.publicKey);
            yield this.auth.setDeviceMqttPass(deviceId);
            yield this.deviceRepository.updateDevice(deviceId, registrationRequest.deviceInfo);
            const response = {
                connectionDetails: {
                    type: "alibaba-iot-platform",
                    mqttHost: `mqtt://38.242.254.49`,
                    mqttPort: parseInt(process.env.MQTT_PORT),
                    productKey: "",
                    deviceName: deviceId,
                    deviceSecret: ""
                },
                geoApiKey: "",
                timezoneApiKey: "",
                authApiKey: "",
                registryId: "",
                mqttDetails: {
                    clientId: deviceId,
                    mqttPort: parseInt(process.env.MQTT_PORT),
                    mqttUrl: `mqtt://${process.env.MQTT_HOST}`,
                    registryId: "walabot_home_gen2",
                    registryRegion: "",
                    auth: {
                        type: "userpass",
                        username: "client-dev",
                        password: "ohmcare"
                    }
                },
                mqttHook: {
                    host: `mqtt://${process.env.MQTT_HOST}`,
                    port: parseInt(process.env.MQTT_PORT),
                    username: "client-dev",
                    password: "ohmcare"
                }
            };
            const response__37 = {
                registryId: "ohmcare",
                mqttDetails: {
                    clientId: deviceId,
                    mqttPort: 1883,
                    mqttUrl: `mqtt://${process.env.MQTT_HOST}`,
                    registryId: "ohmcare",
                    registryRegion: "",
                    auth: {
                        type: "userpass",
                        username: "client-dev",
                        password: "ohmcare",
                    },
                },
            };
            return response__37;
        });
    }
}
exports.DeviceService = DeviceService;
