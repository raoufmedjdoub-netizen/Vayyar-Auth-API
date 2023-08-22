import express, { Request, Response } from 'express';
import { AuthHelper } from '../auth/authHelper';



import { AppError } from "../error";
import { Storage } from '../storage/storageController';
import { AlgoService } from './algoService';

interface algoResponse {
    sensitivityMap:
    {
        name: string,
        url: string,
        expiry: number
    }
}


export class AlgoController {

    get router(): express.Router {
        return this._router
    }
    private _router: express.Router;


    constructor(auth: AuthHelper, storage: Storage) {
        this._router = express.Router();
        const algoService = new AlgoService(storage);
        this._router.get("/:deviceId", (req: Request, res: Response, next: any) => {
            console.log("***************** get /algo  ===>  get sensitive map");
            next()
        })

        this._router.get('/:deviceId', (req, res) => {
            const deviceId = auth.getDeviceIdFromJWTToken(req.headers.jwtToken);
            res.status(200).send({})
        })
    }


}