import dotenv from 'dotenv';
import { Router, Request, Response } from 'express';
import { AuthHelper } from '../auth/authHelper';
import { isConditionalExpression } from 'typescript';
import { Storage } from '../storage/storageController';
import { DeviceAssetService } from './deviceAssetService';
import { Readable, Duplex } from "stream"
dotenv.config();
import fs from "fs"

export class DeviceAssetController {

    private _router: Router;

    constructor(auth: AuthHelper, private storage: Storage) {
        this._router = Router()
        const deviceAssetsSerivce = new DeviceAssetService(storage)
        this._router.get("/", (req: Request, res: Response, next: any) => {
            console.log("***************** get /device-asset  ===> upgrade firmware request");
            next()
        })
        this._router.post("/", auth.validateDeviceMiddleWare())

        this._router.get("/", async (req: Request, res: Response) => {
            /* try {
                this.storage.objectExists("assets",req.params.file).then(async exists=>{
                    if(exists){
                        
                      
                    }                       
                    res.status(404).send("Not Found")
                })
            } catch (error) {
                console.log(error);
                
            } */
            let asset: Buffer;

            asset = await deviceAssetsSerivce.getAssetFromStorage(req.query.asset as string)
            //console.log(asset.length);

            deviceAssetsSerivce.sendAsset(asset, res)
            //deviceAssetsSerivce.sendAsset__(res)








            /* const readStream = fs.createReadStream("/root/ww_WalabotHome_0.38.6.2.0x5e15ac12.bin")
            readStream.pipe(res);  */


        })
    }

    get router(): Router {
        return this._router
    }

}