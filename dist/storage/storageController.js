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
exports.Storage = void 0;
const Minio = __importStar(require("minio"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
class Storage {
    constructor() {
        this.STORAGE_HOST = process.env.STORAGE_URL ? process.env.STORAGE_URL : 'localhost';
        this.STORAGE_KEY = process.env.STORAGE_KEY;
        this.STORAGE_SECRET = process.env.STORAGE_SECRET;
        this.client = new Minio.Client({
            endPoint: this.STORAGE_HOST,
            port: parseInt(process.env.STORAGE_PORT),
            useSSL: false,
            accessKey: this.STORAGE_KEY,
            secretKey: this.STORAGE_SECRET
        });
        console.log(this.STORAGE_KEY);
    }
    init() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const otaExists = yield this.client.bucketExists('ota');
                console.log(`OTA Bucket exists: ${otaExists}`);
                if (!otaExists) {
                    console.log('Creating OTA Bucket');
                    yield this.client.makeBucket('ota', '');
                }
                const diagnosticsExists = yield this.client.bucketExists('diagnostics');
                console.log(`diagnostic Bucket exists ${diagnosticsExists}`);
                if (!diagnosticsExists) {
                    console.log('Creating diagnostics Bucket');
                    yield this.client.makeBucket('diagnostics', '');
                }
                const telemetryExists = yield this.client.bucketExists('telemetry');
                console.log(`telemetry Bucket exists ${telemetryExists}`);
                if (!telemetryExists) {
                    console.log('Creating telemetry Bucket');
                    yield this.client.makeBucket('telemetry', '');
                }
                const algoParamsExists = yield this.client.bucketExists('algo');
                console.log(`algo params Bucket exists ${algoParamsExists}`);
                if (!algoParamsExists) {
                    console.log('Creating algo params Bucket');
                    yield this.client.makeBucket('algo', '');
                }
                const deviceAssetsExists = yield this.client.bucketExists('assets');
                console.log(`assets Bucket exists ${algoParamsExists}`);
                if (!deviceAssetsExists) {
                    console.log('Creating assets params Bucket');
                    yield this.client.makeBucket('assets', '');
                }
            }
            catch (err) {
                console.warn(err);
            }
        });
    }
    getObject(bucket, file) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.client.getObject(bucket, file);
        });
    }
    getDownloadUrl(host, bucket, file) {
        return __awaiter(this, void 0, void 0, function* () {
            const signedUrl = yield this.client.presignedGetObject(bucket, file, 60 * 60);
            const url = new URL(signedUrl);
            url.host = host;
            return url;
            //return 
        });
    }
    getUploadUrl(host, bucket, file, expiry) {
        return __awaiter(this, void 0, void 0, function* () {
            const signedUrl = yield this.client.presignedPutObject(bucket, file, expiry);
            //Here you should return a direct url for the ota download
            const url = new URL(signedUrl);
            url.host = host;
            //console.log("upload link");
            //console.log(url.toString());
            return url;
        });
    }
    objectExists(bucket, file) {
        return __awaiter(this, void 0, void 0, function* () {
            return new Promise((resolve, reject) => __awaiter(this, void 0, void 0, function* () {
                try {
                    let data = [];
                    const stream = this.client.listObjects(bucket, "", true);
                    stream.on('data', function (obj) {
                        data.push(obj.name);
                    });
                    stream.on("end", function () {
                        console.log(data);
                        if (data.includes('file')) {
                            resolve(true);
                        }
                        reject(false);
                    });
                    stream.on('error', function (err) { console.log(err); });
                }
                catch (error) {
                    console.log(error);
                }
            }));
        });
    }
}
exports.Storage = Storage;
