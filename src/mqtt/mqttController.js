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
exports.MqttController = void 0;
var dotenv = require("dotenv");
dotenv.config();
var mqtt = require("mqtt");
var MqttController = /** @class */ (function () {
    function MqttController(axios) {
        this.axios = axios;
        this.MQTT_URL = "mqtt://".concat(process.env.MQTT_HOST, ":").concat(process.env.MQTT_PORT);
        this.MQTT_OPTIONS = { clientId: process.env.MQTT_CLIENTID };
        this.STATE_ENDPOINT = "".concat(process.env.AGGREGATOR_URL, "/state/").concat(process.env.AGGREGATOR_CLIENTID);
        this.EVENT_ENDPOINT = "".concat(process.env.AGGREGATOR_URL, "/events/").concat(process.env.AGGREGATOR_CLIENTID);
        this.ANALYTICS_ENDPOINT = "".concat(process.env.AGGREGATOR_URL, "/analytics/").concat(process.env.AGGREGATOR_CLIENTID);
    }
    MqttController.prototype.init = function () {
        var _this = this;
        var client = mqtt.connect(this.MQTT_URL, this.MQTT_OPTIONS);
        this.mqttClient = client;
        this.mqttClient.on("connect", function () {
            console.log("connected to mqtt broker");
            _this.mqttClient.subscribe([
                "/devices/+/events/#",
                "/devices/+/state",
            ], function (err) {
                if (err) {
                    console.log("error while trying to subscribe topics");
                }
                console.log("subscribed successfully to all topics");
            });
        });
        this.mqttClient.on("close", function () {
            console.log("close");
        });
        this.mqttClient.on("reconnect", function () {
            console.log("reconnect");
        });
        this.mqttClient.on("disconenct", function () {
            console.log("disconenct");
        });
        this.mqttClient.on("offline", function () {
            console.log("offline");
        });
        this.mqttClient.on("error", function (err) {
            console.log(err);
        });
        this.mqttClient.on("end", function () {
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
    };
    MqttController.prototype.parseTopic = function (topic) {
        var parsed = topic.split('/');
        var topicInfo = { deviceId: '', topic: '', subTopic: undefined };
        if (parsed && parsed.length > 3) {
            topicInfo.deviceId = parsed[2];
            topicInfo.topic = parsed[3];
            if (parsed.length > 4) {
                topicInfo.subTopic = parsed[4];
            }
        }
        return topicInfo;
    };
    MqttController.prototype.parseMessage = function (message) {
        return JSON.parse(message.toString());
    };
    MqttController.prototype.extractStatePayload = function (message) {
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
    };
    MqttController.prototype.extractPresenceEventPayload = function (message) {
        var payload = message.payload;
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
    };
    MqttController.prototype.extractFallEventPayload = function (message) {
        var payload = message.payload;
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
    };
    MqttController.prototype.sendMessage = function (topic, msg) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve, reject) { return __awaiter(_this, void 0, void 0, function () {
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, this.axios.post(topic, msg)
                                        .then(function (res) {
                                        resolve(res);
                                    })
                                        .catch(function (err) {
                                        reject(err);
                                    })];
                                case 1:
                                    _a.sent();
                                    return [2 /*return*/];
                            }
                        });
                    }); })];
            });
        });
    };
    MqttController.prototype.handleDeviceState = function (messageInfo, deviceId) {
        return __awaiter(this, void 0, void 0, function () {
            var payload, stateEndpoint;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        payload = this.extractStatePayload(messageInfo);
                        stateEndpoint = this.STATE_ENDPOINT + "/" + deviceId;
                        return [4 /*yield*/, this.sendMessage(stateEndpoint, payload).then(function (res) {
                                console.log(res);
                            })
                                .catch(function (err) {
                                console.log(err);
                            })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    MqttController.prototype.handleDevicePresenceEvent = function (messageInfo, deviceId) {
        return __awaiter(this, void 0, void 0, function () {
            var eventEndpoint, payload;
            return __generator(this, function (_a) {
                eventEndpoint = this.EVENT_ENDPOINT + "/" + deviceId;
                payload = this.extractPresenceEventPayload(messageInfo);
                this.sendMessage(eventEndpoint, payload).then(function (res) {
                    console.log(res);
                })
                    .catch(function (err) {
                    console.log(err);
                });
                return [2 /*return*/];
            });
        });
    };
    MqttController.prototype.handleDeviceFallEvent = function (messageInfo, deviceId) {
        return __awaiter(this, void 0, void 0, function () {
            var eventEndpoint, payload;
            return __generator(this, function (_a) {
                eventEndpoint = this.EVENT_ENDPOINT + "/" + deviceId;
                payload = this.extractFallEventPayload(messageInfo);
                this.sendMessage(eventEndpoint, payload).then(function (res) {
                    console.log(res);
                })
                    .catch(function (err) {
                    console.log(err);
                });
                return [2 /*return*/];
            });
        });
    };
    MqttController.prototype.handleDeviceAnalytics = function (messageInfo, deviceId) {
        return __awaiter(this, void 0, void 0, function () {
            var analyticsEndpoint;
            return __generator(this, function (_a) {
                analyticsEndpoint = this.ANALYTICS_ENDPOINT + "/" + deviceId;
                this.sendMessage(analyticsEndpoint, messageInfo).then(function (res) {
                    console.log(res);
                })
                    .catch(function (err) {
                    console.log(err);
                });
                return [2 /*return*/];
            });
        });
    };
    return MqttController;
}());
exports.MqttController = MqttController;
