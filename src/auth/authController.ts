import dotenv from 'dotenv';
dotenv.config();

import express, { Request,Response, Router } from "express";
import { AuthService } from "./authService";
import { AuthHelper } from './authHelper';
import { DbClient } from "../database/mongodbClient";
import { AppError } from "../error";

export class AuthController {


    private _router: express.Router

    constructor(db: DbClient, auth: AuthHelper) {
        this._router = Router()
        const authService = new AuthService(db, auth)
        this._router.post("/oauth", (req:Request,res:Response,next:any)=>{
            console.log("***************** post /oauth  ===> token request");
               next() 
        })
        this._router.post('/oauth', auth.authenticateDevicePubkeyMiddleWare())
        this._router.post('/oauth', (req, res) => {
         
            
            
            const deviceId = auth.getDeviceIdFromJWTToken(req.headers.jwtToken);
            
            if (deviceId) {

                return authService.handleDeviceGenerateToken(deviceId)
                    .then((tokenResponse) =>{ 
                        console.log("######## tokens sent successuflly to device");
                        console.log(JSON.stringify(tokenResponse));
                        
                        res.status(200).send(tokenResponse)})
                    .catch((err: AppError) => res.status(err.code).send(JSON.stringify(err)));
            } else {
                console.log("Unauthorized");
                
                return res.status(401).send('Unauthorized');
            }
        })
        
        this._router.put("/oauth", (req:Request,res:Response,next:any)=>{
            console.log("***************** put /oauth  ===>refresh token request");
               next() 
        })
        this._router.put('/oauth', auth.authenticateDevicePubkeyMiddleWare())
        this._router.put('/oauth', (req, res) =>
        {
            const refreshToken = req.body.refreshToken;
            const deviceId = auth.getDeviceIdFromJWTToken(req.headers.jwtToken);
            if (deviceId)
            {
                return authService.handleDeviceRefreshToken(deviceId, refreshToken)
                    .then(tokenResponse =>
                    {
                       // console.log("######## refresh token sent successuflly to device");

                        return res.status(200).send(tokenResponse);

                    }).catch((err: AppError) =>
                    {
                        return res.status(err.code).send(JSON.stringify(err));
                    });
            }
            else
            {
                return res.status(401).send('Unauthorized');

            }
        })

    }

    public get router(): express.Router {
        return this._router
    }

}