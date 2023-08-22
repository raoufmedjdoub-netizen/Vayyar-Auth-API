import { Request, Response, Router } from "express";
import { AuthHelper } from "../auth/authHelper";
import { Storage } from "../storage/storageController";
import { DiagnosticsService } from "./diagnosticsService";



export class DiagnosticController {

    private _router : Router

    constructor(auth:AuthHelper,storage:Storage){
        this._router = Router()
        const diagnosticsService = new DiagnosticsService(storage)

        this._router.post("/:deviceId", (req:Request,res:Response,next:any)=>{
            console.log("***************** post /diagnostics  ===> generate upload link");
                
               next() 
        })
        this._router.post("/:deviceId",(req:Request,res:Response)=>{
           const deviceId = req.params.deviceId;
            const fileName = req.body.fileName;
            const type = req.body.type;

            return diagnosticsService.generateUploadLink(req.hostname, deviceId, fileName, type).then((diagnosticUploadLink) =>
            {                     
                 return res.status(200).send(diagnosticUploadLink)
            }).catch((err: Error) =>
            {
                //console.log(DiagnosticsController.name, 'generate upload link error', err);
                return res.status(500).send("generate upload link error")
            });

        })

        this._router.put("/:deviceId", (req:Request,res:Response,next:any)=>{
            console.log("***************** put /diagnostics  ===>  upload diagnostics");
            console.log(req);
                   
            next() 
        })
        this._router.put("/:deviceId",async (req:Request,res:Response)=>{
           const deviceId = req.params.deviceId;
         
           console.log(deviceId);
           console.log(req.body);
           
           res.status(200).send('ok')
           //return diagnosticsService.updateDiagnosticsManifest(deviceId, req.body).
           //then(manifest => res.status(200).send(manifest)).
           //catch(err => res.status(500).send(err));


        })  


    }

    get router() :Router {
        return this._router
    }

}