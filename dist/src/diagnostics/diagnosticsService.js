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
exports.DiagnosticsService = void 0;
var DIAGNOSTICS_TYPE;
(function (DIAGNOSTICS_TYPE) {
    DIAGNOSTICS_TYPE["AppLogs"] = "logs";
    DIAGNOSTICS_TYPE["DevLog"] = "devlogs";
    DIAGNOSTICS_TYPE["Telemetry"] = "telemetry";
})(DIAGNOSTICS_TYPE || (DIAGNOSTICS_TYPE = {}));
class DiagnosticsService {
    constructor(storage) {
        this.storage = storage;
    }
    generateUploadLink(host, deviceId, inFileName, inType) {
        return __awaiter(this, void 0, void 0, function* () {
            //console.log(DiagnosticsService.name, 'generate upload link ', deviceId, inFileName, inType)
            let fileName = inFileName;
            if (!fileName) {
                fileName = Date.now() + '';
            }
            let bucket;
            let destFile;
            if (inType === DIAGNOSTICS_TYPE.Telemetry) {
                bucket = 'telemetry';
                destFile = deviceId + '/' + fileName;
            }
            else {
                bucket = 'diagnostics';
                destFile = deviceId + '/' + fileName;
            }
            let expires = Date.now();
            expires = expires + DiagnosticsService.LINK_EXPIRATION_MILLIS;
            const url = yield this.storage.getUploadUrl(host, bucket, destFile, DiagnosticsService.LINK_EXPIRATION_MILLIS / 1000);
            return { uploadLink: url.toString(), expiration: expires };
            //return { uploadLink: "http://38.242.254.49:5051/diagnostics/id_QTg6MDM6MkE6NjI6QjU6RDg", expiration: expires };
        });
    }
}
DiagnosticsService.LINK_EXPIRATION_MILLIS = 60 * 60 * 1000;
exports.DiagnosticsService = DiagnosticsService;
