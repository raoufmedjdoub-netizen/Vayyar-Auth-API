import dotenv from 'dotenv';
dotenv.config()

import mongoose, { ConnectOptions,Model } from "mongoose";

import { deviceInfoSchema,deviceUserSchema,deviceMqttAuthSchema } from "../database/models/device";

/* export const createDbConnection = async () =>{
    try {
        var connection = mongoose.createConnection(url, {
            useNewUrlParser: true,
        } as ConnectOptions)
    } catch {

        return 'Error while trying connecting to mongoDB !'
    }

    connection.on("connected", () => {
        console.log("connected to Mongodb !");
    })
    connection.on("error", (err) => {
        console.log(err);
        console.log("error while connecting to database ***************");
    })
    return connection
} */

type MongooseConnection = mongoose.Connection


export class DbClient {
    //public static DB_URL = `mongodb://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.HOST}:${process.env.DB_PORT_NUMBER}/${process.env.DB}`;
    public static DB_URL = `mongodb://ohmcare-user:ohmcare2021adp@localhost:27017/ohmcare`;
    public DeviceUser;
    public DeviceInfo;
    public DeviceMqttAuth;
    private constructor(public client: MongooseConnection) {
        //console.log(DbClient.DB_URL);

        
        this.DeviceUser = client.model("User",deviceUserSchema)
        this.DeviceInfo = client.model("Device",deviceInfoSchema)
        this.DeviceMqttAuth = client.model("vmq_acl_auth",deviceMqttAuthSchema,"vmq_acl_auth")
    }
    public static async create() {  
        var connection: mongoose.Connection
            connection = mongoose.createConnection(this.DB_URL, {
                useNewUrlParser: true,
            } as ConnectOptions)    
        
        connection.on("connected", () => {
            console.log("connected to Mongodb !");
        })
        connection.on("error", (err) => {
            console.log(err);
            console.log("error while connecting to database ***************");
        })

        return new DbClient(connection)
    }

}
