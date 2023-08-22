import mongoose from "mongoose"
import {MqttAuth} from "../../auth/entities"

export interface DeviceInfo {
    _id: String;
    board: String;
    brand: String;
    buildId: String;
    buildTime: Number;
    currentApkMetadata: {
        buildType: String;
         falvor: String; packageName: String;
        versionCode: Number;
        versionName: String;
    },
    factoryBurnTime: String;
    hardware: String;
    hwRevRadar: String;
    lat: Number;
    lng: Number;
    manufactorer: String;
    model: String;
    sdkVersion: Number;
    serialProduct: String;
    serialRadar: String;
    location: {
        id: { type: Number; enum: [0, 1, 2, 3, 4, 5, 6, 7] },
        name: { type: String },
    };
    configuration: String,
    room: { type: mongoose.Schema.Types.ObjectId; ref: "Room" };
    floor: { type: mongoose.Schema.Types.ObjectId; ref: "Floor" };
    building: { type: mongoose.Schema.Types.ObjectId; ref: "Building" };
    site: { type: mongoose.Schema.Types.ObjectId; ref: "Site" };
}
export interface DeviceUser  {
    _id:string;
    pubKey:string;
    refreshToken : {
        createdTimestampMills:number;
        expiry:number;
        token:string;
    }
}


export const deviceUserSchema = new mongoose.Schema<DeviceUser>({
    _id:String,
    pubKey:String,
    refreshToken : {
        clientId:String,
        createdTimestampMills:Number,
        expiry:Number,
        token:String,
    }
})


export const deviceInfoSchema = new mongoose.Schema<DeviceInfo>({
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
    room: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },
    floor: { type: mongoose.Schema.Types.ObjectId, ref: "Floor" },
    building: { type: mongoose.Schema.Types.ObjectId, ref: "Building" },
    site: { type: mongoose.Schema.Types.ObjectId, ref: "Site" },
})

export const deviceMqttAuthSchema = new mongoose.Schema<MqttAuth>({
    mountpoint: String,
    client_id:String,
    username: String,
    passhash: String,
    publish_acl: [],
    subscribe_acl: []
})

