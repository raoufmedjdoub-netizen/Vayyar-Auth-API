import dotenv from 'dotenv';
dotenv.config();

import { Request, Router,Response } from "express";
import { AuthHelper } from "../auth/authHelper";
import { AuthService } from '../auth/authService';
import { DbClient } from "../database/mongodbClient";
import { AppError } from "../error";
import { DeviceRepository } from "./deviceRepository";
import { DeviceService } from "./deviceService";



export class DeviceController {
    private _router: Router;

    constructor(auth: AuthHelper, deviceRepository: DeviceRepository) {
        this._router = Router()
        const deviceService = new DeviceService(auth, deviceRepository)
        this._router.post("/", (req:Request,res:Response,next:any)=>{
            console.log("***************** post /device  ===> register request");
               next() 
        })
        this._router.post("/", auth.validateDeviceMiddleWare())
        this._router.post('/', async (req, res) => {
         
            const decoded = req.headers.jwtToken as any;
            const deviceId = decoded['header'] ? decoded['header'].deviceId : null;
            
            return await deviceService.handleRegister(deviceId, req.body)
                .then(response => {
                console.log(deviceId);
                
                    /* console.log("####### device registered successfully ######");*/
                        
                    return res.status(200).send(response);
                })
                .catch((err: AppError) => {
                    return res.status(err.code).send(JSON.stringify(err));
                });
        })
        
    }


    get router(): Router {
        return this._router
    }
}