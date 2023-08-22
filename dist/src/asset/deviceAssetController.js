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
exports.DeviceAssetController = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const express_1 = require("express");
const deviceAssetService_1 = require("./deviceAssetService");
dotenv_1.default.config();
class DeviceAssetController {
    constructor(auth, storage) {
        this.storage = storage;
        this._router = (0, express_1.Router)();
        const deviceAssetsSerivce = new deviceAssetService_1.DeviceAssetService(storage);
        this._router.get("/", (req, res, next) => {
            console.log("***************** get /device-asset  ===> upgrade firmware request");
            next();
        });
        this._router.post("/", auth.validateDeviceMiddleWare());
        this._router.get("/", (req, res) => __awaiter(this, void 0, void 0, function* () {
            /* try {
                this.storage.objectExists("assets",req.params.file).then(async exists=>{
                    if(exists){
                        
                      
                    }
                    res.status(404).send("Not Found")
                })
            } catch (error) {
                console.log(error);
                
            } */
            let asset;
            asset = yield deviceAssetsSerivce.getAssetFromStorage(req.query.asset);
            //console.log(asset.length);
            deviceAssetsSerivce.sendAsset(asset, res);
            //deviceAssetsSerivce.sendAsset__(res)
            /* const readStream = fs.createReadStream("/root/ww_WalabotHome_0.38.6.2.0x5e15ac12.bin")
            readStream.pipe(res);  */
        }));
    }
    get router() {
        return this._router;
    }
}
exports.DeviceAssetController = DeviceAssetController;
