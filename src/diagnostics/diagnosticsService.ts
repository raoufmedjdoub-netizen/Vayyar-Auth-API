import { Storage } from "../storage/storageController";


interface DiagnosticsManifest
{
    files: string[];
}
enum DIAGNOSTICS_TYPE
{
    AppLogs = "logs",
    DevLog = "devlogs",
    Telemetry = "telemetry"
}

interface DiagnosticsUploadLink
{

    uploadLink: string,
    expiration: number
}

export class DiagnosticsService{
    private static LINK_EXPIRATION_MILLIS = 60 * 60 * 1000;


    constructor (private storage:Storage){

    }

    public async generateUploadLink(host: string, deviceId: string, inFileName: string, inType: DIAGNOSTICS_TYPE): Promise<DiagnosticsUploadLink>
    {
        //console.log(DiagnosticsService.name, 'generate upload link ', deviceId, inFileName, inType)
        let fileName = inFileName;
        if (!fileName)
        {
            fileName = Date.now() + '';
        }
        
        let bucket:string
        let destFile :string

        if(inType === DIAGNOSTICS_TYPE.Telemetry){
            bucket = 'telemetry';
            destFile = deviceId + '/' + fileName;
        }else{
            bucket = 'diagnostics'
            destFile = deviceId + '/' + fileName;
        }
        let expires = Date.now();
        expires = expires + DiagnosticsService.LINK_EXPIRATION_MILLIS;
        const url = await this.storage.getUploadUrl(host, bucket, destFile, DiagnosticsService.LINK_EXPIRATION_MILLIS / 1000);
        return { uploadLink: url.toString(), expiration: expires };
        //return { uploadLink: "http://38.242.254.49:5051/diagnostics/id_QTg6MDM6MkE6NjI6QjU6RDg", expiration: expires };
    }


    
}