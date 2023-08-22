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
exports.DeviceAssetService = void 0;
const stream_1 = require("stream");
const fs_1 = __importDefault(require("fs"));
class DeviceAssetService {
    constructor(storage) {
        this.storage = storage;
    }
    getAssetFromStorage(name) {
        return __awaiter(this, void 0, void 0, function* () {
            return new Promise((resolve, reject) => __awaiter(this, void 0, void 0, function* () {
                try {
                    let size = 0;
                    var buffer = Buffer.from("");
                    /* await this.storage.listObjects("assets",'',true,stream=>{
    
                    }) */
                    yield this.storage.getObject('assets', name).then(dataStream => {
                        dataStream.on('data', (chunk) => {
                            size += chunk.length;
                            buffer = Buffer.concat([buffer, chunk]);
                        });
                        dataStream.on('end', () => {
                            console.log('End. Total size = ' + size);
                            resolve(buffer);
                        });
                        dataStream.on('error', (err) => {
                            console.log(err);
                        });
                    });
                }
                catch (error) {
                    reject(error);
                }
            }));
        });
    }
    sendAsset(asset, response) {
        response.setHeader("Content-Type", 'application/octet-stream');
        response.setHeader("Content-Length", asset.length);
        //response.setHeader("Transfer-Encoding","gzip")
        const readable = new stream_1.Readable();
        readable._read = () => { };
        readable.push(asset);
        readable.push(null);
        readable.pipe(response);
    }
    sendAsset__(response) {
        const readStream = fs_1.default.createReadStream("/root/ww_WalabotHome_0.38.6.2.0x5e15ac12.bin");
        response.setHeader("Content-Type", 'application/octet-stream');
        //response.setHeader("Content-Length",360114)
        readStream.pipe(response);
    }
}
exports.DeviceAssetService = DeviceAssetService;
