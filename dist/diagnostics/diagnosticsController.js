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
exports.DiagnosticController = void 0;
const express_1 = require("express");
const diagnosticsService_1 = require("./diagnosticsService");
class DiagnosticController {
    constructor(auth, storage) {
        this._router = (0, express_1.Router)();
        const diagnosticsService = new diagnosticsService_1.DiagnosticsService(storage);
        this._router.post("/:deviceId", (req, res, next) => {
            console.log("***************** post /diagnostics  ===> generate upload link");
            next();
        });
        this._router.post("/:deviceId", (req, res) => {
            const deviceId = req.params.deviceId;
            const fileName = req.body.fileName;
            const type = req.body.type;
            return diagnosticsService.generateUploadLink(req.hostname, deviceId, fileName, type).then((diagnosticUploadLink) => {
                return res.status(200).send(diagnosticUploadLink);
            }).catch((err) => {
                //console.log(DiagnosticsController.name, 'generate upload link error', err);
                return res.status(500).send("generate upload link error");
            });
        });
        this._router.put("/:deviceId", (req, res, next) => {
            console.log("***************** put /diagnostics  ===>  upload diagnostics");
            console.log(req);
            next();
        });
        this._router.put("/:deviceId", (req, res) => __awaiter(this, void 0, void 0, function* () {
            const deviceId = req.params.deviceId;
            console.log(deviceId);
            console.log(req.body);
            res.status(200).send('ok');
            //return diagnosticsService.updateDiagnosticsManifest(deviceId, req.body).
            //then(manifest => res.status(200).send(manifest)).
            //catch(err => res.status(500).send(err));
        }));
    }
    get router() {
        return this._router;
    }
}
exports.DiagnosticController = DiagnosticController;
