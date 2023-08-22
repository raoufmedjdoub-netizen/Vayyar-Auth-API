import { DbClient } from "../database/mongodbClient";
import { DeviceInfo } from "./entities";

export class DeviceRepository{
    constructor(private db:DbClient)
    {

    }

    public async updateDevice (deviceId:String,deviceInfo:DeviceInfo):Promise<DeviceInfo>
    {
        await this.db.DeviceInfo.updateOne({_id:deviceId},{ $set: { _id: deviceId, ...deviceInfo } },{ upsert: true })
        return deviceInfo
    }
    


}