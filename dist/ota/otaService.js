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
exports.OTAService = void 0;
class OTAService {
    constructor(storage) {
        this.storage = storage;
    }
    handleCheckOTA(deviceId, otaDeviceData) {
        return __awaiter(this, void 0, void 0, function* () {
            //console.log(`handleCheckOTA ${deviceId}`);
            try {
                const otaMetadata = yield this.getLatesetOTAMetaData(otaDeviceData.packageName);
                return otaMetadata;
            }
            catch (err) {
                return {};
            }
        });
    }
    getLatesetOTAMetaData(packageName) {
        return __awaiter(this, void 0, void 0, function* () {
            return new Promise((resolve, reject) => __awaiter(this, void 0, void 0, function* () {
                let metaDataBuffer = Buffer.from('');
                try {
                    const otaMeta = yield this.storage.getObject('ota', `${packageName}/ota.meta`);
                    otaMeta.on('data', (chunk => {
                        metaDataBuffer = Buffer.concat([metaDataBuffer, chunk]);
                    }));
                    otaMeta.on('error', (err) => {
                        reject(err);
                    });
                    otaMeta.on('end', () => {
                        try {
                            const data = JSON.parse(metaDataBuffer.toString());
                            data.channel = "";
                            data.metaFile = "";
                            resolve(data);
                        }
                        catch (err) {
                        }
                    });
                }
                catch (err) {
                    reject(err);
                    return;
                }
            }));
        });
    }
    genreateOTADownloadLink(ourHostName, metaData) {
        return __awaiter(this, void 0, void 0, function* () {
            const url = yield this.storage.getDownloadUrl(ourHostName, 'ota', `${metaData.packageName}/${metaData.fileName}`);
            //Here you should return a direct url for the ota download
            return { downloadUrl: url.toString(), expiration: 3600, metaData: metaData };
        });
    }
}
exports.OTAService = OTAService;
