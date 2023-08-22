import { Storage } from "../storage/storageController";

interface AlgoFileLink
{
    name: string;
    url: string;
    expiry: number;
}
export class AlgoService
{

    //private algoBucket = `${process.env.GCLOUD_PROJECT}-algo`
    //private subscription: Subscription;
    //private LINK_EXPIRATION_MILLIS = 1000 * 60 * 60;
    constructor(private storage: Storage)
    {
       
    }

    /* public async getAlgoFiles(ourHostName: string, deviceId: string): Promise<{ sensitivityMap?: AlgoFileLink }>
    {
        const sensitivityMap = await this.getSensitivityMap(ourHostName, deviceId);
        if (sensitivityMap)
        {
            return { sensitivityMap };
        }
        else return {};
    } */

   /*  public async getSensitivityMap(ourHostName: string, deviceId: string): Promise<AlgoFileLink | null>
    {

        const fileName = 'sensitivitymap.bin';
        const filePath = `${deviceId}/sensitivitymap.bin`;
        if (await this.storage.objectExists('algo', filePath))
        {
            const url = await this.storage.getDownloadUrl(ourHostName, 'algo', filePath);
            //Here you should return a direct url for the ota download
            console.log(url.toString());
            return { url: url.toString(), expiry: 3600, name: fileName };
        }
        return null;

    }

    public async handleSensitivityMapUpdate(object: { bucket: string, name: string }): Promise<void>
    {
        const regexResult = object.name ? object.name.match('(\\S*)/sensitivitymap.bin$') : null;
        if (regexResult && regexResult.length > 1)
        {
            const deviceId = regexResult[1];
            if (deviceId)
            {
                console.log(AlgoService.name, `${deviceId} update sensitivityMap`);
            }
            try
            {
                await this.mqtt.sendMsg(deviceId, 'commands', { id: 0, timestamp: Date.now(), type: CommandType.UpdateSensitivityMap });
            } catch (err)
            {
                console.warn(AlgoService.name, `Failed to send command to ${deviceId}`);
            }
        }
    } */
}