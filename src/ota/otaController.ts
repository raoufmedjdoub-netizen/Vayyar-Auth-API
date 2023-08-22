import dotenv from 'dotenv';
dotenv.config();

import { Router,Request,Response } from "express";
import { AuthHelper } from "../auth/authHelper";
import { Storage } from "../storage/storageController";
import { OTAService } from "./otaService";

interface DeviceOtaData {
    currentVersionCode:string|number;
    currentVersionName :string;
    currentFlavor : string;
    currentBuildType:string;
    packageName:string
}
export class OTAController {

    private _router:Router

    constructor(auth:AuthHelper,storage:Storage){
        this._router = Router()
        const otaService = new OTAService(storage)
        this._router.get("/", (req:Request,res:Response,next:any)=>{
            console.log("***************** get /ota  ===> ota check request");              
            next() 
        })
        this._router.get('/',auth.authenticateDeviceOTAMiddleWare())
        this._router.get('/',async (req:Request,res:Response)=>{
            
            //const deviceId = auth.getDeviceIdFromJWTToken(req.headers.jwtToken) as string;
            const deviceId = auth.getDeviceIdFromJWTTokenPayload(req.headers.jwtToken) as string;
                
            //const currentVersionCode = parseInt(req.query.currentVersionCode as any, 10);
            let deviceOtaData :DeviceOtaData= {
                packageName : req.query.packageName as string,
                currentVersionName : req.query.currentVersionName as string,
                currentVersionCode : parseInt(req.query.currentVersionCode as string),
                currentFlavor : req.query.currentFlavor as string,
                currentBuildType : req.query.currentBuildType as string
            }

            return otaService.handleCheckOTA(deviceId,deviceOtaData )
            .then(result =>
            {
                return res.status(200).send(result);
            })
            .catch((err) =>
            {
                return res.status(500).send(err);
            })   
            
        })
        this._router.post("/", (req:Request,res:Response,next:any)=>{
            console.log("***************** post /ota  ===> ota get Download link request");
               
            next() 
        })
        this._router.post('/',auth.authenticateDeviceOTAMiddleWare())

        this._router.post('/', (req: Request, res: Response) =>
        {
            return otaService.genreateOTADownloadLink(process.env.HOST_IP!, req.body)
                .then(result =>
                {
                    return res.status(200).send(result);
                })
                .catch(err =>
                {
                    return res.status(500).send(err);
                })
        })

    }

    get router():Router{
            return this._router
    }
}