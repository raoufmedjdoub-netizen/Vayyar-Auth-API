"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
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
exports.MqttController = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const mqtt = __importStar(require("mqtt"));
class MqttController {
    constructor(axios) {
        this.axios = axios;
        this.MQTT_URL = `mqtt://${process.env.MQTT_HOST}:${process.env.MQTT_PORT}`;
        this.MQTT_OPTIONS = { clientId: process.env.MQTT_CLIENTID };
        this.STATE_ENDPOINT = `${process.env.AGGREGATOR_URL}/state/${process.env.AGGREGATOR_CLIENTID}`;
        this.EVENT_ENDPOINT = `${process.env.AGGREGATOR_URL}/events/${process.env.AGGREGATOR_CLIENTID}`;
        this.ANALYTICS_ENDPOINT = `${process.env.AGGREGATOR_URL}/analytics/${process.env.AGGREGATOR_CLIENTID}`;
    }
    init() {
        const client = mqtt.connect(this.MQTT_URL, this.MQTT_OPTIONS);
        this.mqttClient = client;
        this.mqttClient.on("connect", () => {
            console.log("connected to mqtt broker");
            this.mqttClient.subscribe([
                "/devices/+/events/#",
                "/devices/+/state",
            ], (err) => {
                if (err) {
                    console.log("error while trying to subscribe topics");
                }
                console.log("subscribed successfully to all topics");
            });
        });
        this.mqttClient.on("close", () => {
            console.log("close");
        });
        this.mqttClient.on("reconnect", () => {
            console.log("reconnect");
        });
        this.mqttClient.on("disconenct", () => {
            console.log("disconenct");
        });
        this.mqttClient.on("offline", () => {
            console.log("offline");
        });
        this.mqttClient.on("error", (err) => {
            console.log(err);
        });
        this.mqttClient.on("end", () => {
            console.log("end");
        });
        /* this.mqttClient.on('message', async (topic, message) => {

            const topicInfo = this.parseTopic(topic);
            const messageInfo = this.parseMessage(message)
            if (topicInfo.topic === "state") {
                await this.handleDeviceState(messageInfo, topicInfo.deviceId)
            }
            if (topicInfo.topic === "events" && !topicInfo.subTopic) {

                if (messageInfo.payload.type === 4) {
                    this.handleDevicePresenceEvent(messageInfo, topicInfo.deviceId)

                }
                if (messageInfo.payload.type === 5) {
                    this.handleDeviceFallEvent(messageInfo, topicInfo.deviceId)

                }

            }
            if (topicInfo.topic === "events" && topicInfo.subTopic === "analytics") {

                this.handleDeviceAnalytics(messageInfo, topicInfo.deviceId)


            }


        }) */
    }
    parseTopic(topic) {
        const parsed = topic.split('/');
        const topicInfo = { deviceId: '', topic: '', subTopic: undefined };
        if (parsed && parsed.length > 3) {
            topicInfo.deviceId = parsed[2];
            topicInfo.topic = parsed[3];
            if (parsed.length > 4) {
                topicInfo.subTopic = parsed[4];
            }
        }
        return topicInfo;
    }
    parseMessage(message) {
        return JSON.parse(message.toString());
    }
    extractStatePayload(message) {
        var _a, _b;
        return {
            status: message.status,
            timestamp: message.timestamp,
            upTime: message.upTime,
            memoryUsage: message.memoryUsage,
            temperature: message.temperature,
            wifiState: {
                rssi: (_a = message.wifiState) === null || _a === void 0 ? void 0 : _a.rssi,
                ssid: (_b = message.wifiState) === null || _b === void 0 ? void 0 : _b.ssid
            }
        };
    }
    extractPresenceEventPayload(message) {
        let { payload } = message;
        return {
            type: 4,
            payload: {
                presenceDetected: payload.presenceDetected,
                presenceTargetType: payload.presenceTargetType,
                roomPresenceIndication: payload.roomPresenceIndication,
                timestamp: payload.timestamp,
                timestampStr: payload.timestamp.toString(),
                trackerTargets: payload.trackerTargets,
                presenceRegionMap: payload.presenceRegionMap
            }
        };
    }
    extractFallEventPayload(message) {
        let { payload } = message;
        return {
            type: 5,
            payload: {
                timestamp: payload.timestamp,
                statusUpdateTimestamp: payload.statusUpdateTimestamp,
                status: payload.status,
                type: payload.type,
                deviceId: payload.deviceId,
                endTimestamp: payload.endTimestamp,
                isSimulated: payload.isSimulated,
                isLearning: payload.isLearning,
                extra: payload.extra,
                isSilent: payload.isSilent,
            }
        };
    }
    sendMessage(topic, msg) {
        return __awaiter(this, void 0, void 0, function* () {
            return new Promise((resolve, reject) => __awaiter(this, void 0, void 0, function* () {
                yield this.axios.post(topic, msg)
                    .then(res => {
                    resolve(res);
                })
                    .catch(err => {
                    reject(err);
                });
            }));
        });
    }
    handleDeviceState(messageInfo, deviceId) {
        return __awaiter(this, void 0, void 0, function* () {
            let payload = this.extractStatePayload(messageInfo);
            let stateEndpoint = this.STATE_ENDPOINT + "/" + deviceId;
            yield this.sendMessage(stateEndpoint, payload).then(res => {
                console.log(res);
            })
                .catch(err => {
                console.log(err);
            });
        });
    }
    handleDevicePresenceEvent(messageInfo, deviceId) {
        return __awaiter(this, void 0, void 0, function* () {
            let eventEndpoint = this.EVENT_ENDPOINT + "/" + deviceId;
            let payload = this.extractPresenceEventPayload(messageInfo);
            this.sendMessage(eventEndpoint, payload).then(res => {
                console.log(res);
            })
                .catch(err => {
                console.log(err);
            });
        });
    }
    handleDeviceFallEvent(messageInfo, deviceId) {
        return __awaiter(this, void 0, void 0, function* () {
            let eventEndpoint = this.EVENT_ENDPOINT + "/" + deviceId;
            let payload = this.extractFallEventPayload(messageInfo);
            this.sendMessage(eventEndpoint, payload).then(res => {
                console.log(res);
            })
                .catch(err => {
                console.log(err);
            });
        });
    }
    handleDeviceAnalytics(messageInfo, deviceId) {
        return __awaiter(this, void 0, void 0, function* () {
            let analyticsEndpoint = this.ANALYTICS_ENDPOINT + "/" + deviceId;
            this.sendMessage(analyticsEndpoint, messageInfo).then(res => {
                console.log(res);
            })
                .catch(err => {
                console.log(err);
            });
        });
    }
}
exports.MqttController = MqttController;
