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
            if (!registrationRequest || !deviceId || deviceId !== registrationRequest.deviceInfo.deviceId) {
                return Promise.reject((0, error_1.AppError)(403, 'Unauthorized'));
            }
            //SAVE device Data in database (pubkey; mqtt auth; device info)
            yield this.auth.setDeviceKey(deviceId, registrationRequest.publicKey);
            yield this.auth.setDeviceMqttPass(deviceId);
            yield this.deviceRepository.updateDevice(deviceId, registrationRequest.deviceInfo);
            /*   const _response:_RegistrationResponse = {
                 registryId:"walabot_home_gen2",
                 mqttDetails: {
                     clientId: deviceId,
                     mqttPort: parseInt(process.env.MQTT_PORT!),
                     mqttUrl: `mqtt://${process.env.MQTT_HOST!}`,
                     registryId:"walabot_home_gen2",
                     registryRegion:"",
                     auth: {
                         type: "userpass",
                         userName: deviceId,
                         password:process.env.MQTT_PASSWORD!
                     }
                 }
             } */
            /* const response: RegistrationResponse={
                connectionDetails: {
                    type: "azure-iot-hub",
                    hostname: "ohmcare-hub.azure-devices.net",
                    sharedAccessKey: "amRJEV83IslEBjqysHvvgowB7r2LHaupYdt5LRNiTHg=",
                    deviceId: deviceId,
                  },
                  geoApiKey: "35f124a9-c926-48f6-ac18-cf87584e88f9",
                  timezoneApiKey: "northeurope",
                  authApiKey: "92mfpSvoIozKnsqoP4fAwwsWozdqIE6K8B_BQc7HBZw",
                  registryId: "35f124a9-c926-48f6-ac18-cf87584e88f9",
                 
                  mqttHook: {
                    host: `mqtt://${process.env.MQTT_HOST!}`,
                    port: parseInt(process.env.MQTT_PORT!),
                    username: "",
                    password: "",
                    
                  }
            } */
            /* const response: RegistrationResponse= {
             connectionDetails: {
               type: "azure-iot-hub",
               hostname: "ohmcare-hub.azure-devices.net",
               sharedAccessKey: "TFC9+c3XQJVEi4wDJT9GLirk7RBDeVnS4+Hhx2FUprI=",
               deviceId: deviceId,
             },
             geoApiKey: "",
             timezoneApiKey: "",
             authApiKey: "",
             registryId: "",
             mqttDetails: {
               clientId: deviceId,
               mqttPort: parseInt(process.env.MQTT_PORT!),
               mqttUrl: `mqtt://${process.env.MQTT_HOST!}`,
               registryId:"walabot_home_gen2",
               registryRegion:"",
               auth: {
                   type: "userpass",
                   userName: deviceId,
                   password:process.env.MQTT_PASSWORD!
               }
           },
             mqttHook: {
               host: `mqtt://${process.env.MQTT_HOST!}`,
               port:  parseInt(process.env.MQTT_PORT!),
               username: "",
               password: ""
             }
           }  */
            const response = {
                mqttDetails: {
                    clientId: deviceId,
                    mqttPort: parseInt(process.env.MQTT_PORT),
                    mqttUrl: `mqtt://${process.env.MQTT_HOST}`,
                    registryId: "walabot_home_gen2",
                    registryRegion: "",
                    auth: {
                        type: "userpass",
                        userName: deviceId,
                        password: process.env.MQTT_PASSWORD
                    }
                },
                mqttHook: {
                    host: `mqtt://${process.env.MQTT_HOST}`,
                    port: parseInt(process.env.MQTT_PORT),
                    username: "",
                    password: ""
                }
            };
            return response;
        });
    }
}
exports.DeviceService = DeviceService;
