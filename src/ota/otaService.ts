import { Storage } from "../storage/storageController";
interface DeviceOtaData {
    currentVersionCode:string|number;
    currentVersionName :string;
    currentFlavor : string;
    currentBuildType:string;
    packageName:string
}

export interface AppMetadata
{
    packageName: string,
    versionCode: number,
    versionName: string,
    buildType: string,
    flavor:string,

}

interface OTAAppDownloadLink
{

    downloadUrl: string,
    expiration: number,
    metaData: AppMetadata
}


interface OTAAppMetadata extends AppMetadata
{

    timeStamp: number,
    fileName: string,
    metaFile: string,
    channel : string,
}


export class OTAService{
    constructor(private storage:Storage){

    }


    public async handleCheckOTA(deviceId: string, otaDeviceData:DeviceOtaData): Promise<OTAAppMetadata>
    {
        //console.log(`handleCheckOTA ${deviceId}`);
        try
        {
            const otaMetadata = await this.getLatesetOTAMetaData(otaDeviceData.packageName);
            return otaMetadata;
        }
        catch (err)
        {
            return {} as OTAAppMetadata;
        }
    }

    private async getLatesetOTAMetaData(packageName: string): Promise<OTAAppMetadata>
    {
        return new Promise(async (resolve, reject) =>
        {
            let metaDataBuffer: Buffer = Buffer.from('');
            try
            {
                const otaMeta = await this.storage.getObject('ota', `${packageName}/ota.meta`);
                otaMeta.on('data', (chunk =>
                {
                    metaDataBuffer = Buffer.concat([metaDataBuffer, chunk]);
                }))
                otaMeta.on('error', (err) =>
                {
                    reject(err);
                })
                otaMeta.on('end', () =>
                {
                    try
                    {
                        const data: OTAAppMetadata = JSON.parse(metaDataBuffer.toString());
                        data.channel = ""
                        data.metaFile=  ""
                        resolve(data);
                    } catch (err)
                    {

                    }
                })
            } catch (err)
            {
                reject(err);
                return;
            }

        });
    }


    public async genreateOTADownloadLink(ourHostName: string, metaData: OTAAppMetadata): Promise<OTAAppDownloadLink>
    {
       
        const url = await this.storage.getDownloadUrl(ourHostName, 'ota', `${metaData.packageName}/${metaData.fileName}`);
        //Here you should return a direct url for the ota download
        
        return { downloadUrl: url.toString(), expiration: 3600, metaData: metaData };
    }
}