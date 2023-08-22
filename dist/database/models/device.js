"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deviceMqttAuthSchema = exports.deviceInfoSchema = exports.deviceUserSchema = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
exports.deviceUserSchema = new mongoose_1.default.Schema({
    _id: String,
    pubKey: String,
    refreshToken: {
        clientId: String,
        createdTimestampMills: Number,
        expiry: Number,
        token: String,
    }
});
exports.deviceInfoSchema = new mongoose_1.default.Schema({
    _id: String,
    board: String,
    brand: String,
    buildId: String,
    buildTime: Number,
    currentApkMetadata: {
        buildType: String, falvor: String, packageName: String,
        versionCode: Number,
        versionName: String,
    },
    factoryBurnTime: String,
    hardware: String,
    hwRevRadar: String,
    lat: Number,
    lng: Number,
    manufactorer: String,
    model: String,
    sdkVersion: Number,
    serialProduct: String,
    serialRadar: String,
    location: {
        id: { type: Number, enum: [0, 1, 2, 3, 4, 5, 6, 7] },
        name: { type: String },
    },
    configuration: String,
    room: { type: mongoose_1.default.Schema.Types.ObjectId, ref: "Room" },
    floor: { type: mongoose_1.default.Schema.Types.ObjectId, ref: "Floor" },
    building: { type: mongoose_1.default.Schema.Types.ObjectId, ref: "Building" },
    site: { type: mongoose_1.default.Schema.Types.ObjectId, ref: "Site" },
});
exports.deviceMqttAuthSchema = new mongoose_1.default.Schema({
    mountpoint: String,
    client_id: String,
    username: String,
    passhash: String,
    publish_acl: [],
    subscribe_acl: []
});
