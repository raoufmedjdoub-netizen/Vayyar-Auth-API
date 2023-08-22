import * as Minio from 'minio'
import dotenv from "dotenv"
dotenv.config()

export class Storage {
    private STORAGE_HOST: string = process.env.STORAGE_URL ? process.env.STORAGE_URL : 'localhost';
    private STORAGE_KEY: string = process.env.STORAGE_KEY as string;
    private STORAGE_SECRET: string = process.env.STORAGE_SECRET as string;

    private client: Minio.Client

    constructor() {
        this.client = new Minio.Client({
            endPoint: this.STORAGE_HOST,
            port: parseInt(process.env.STORAGE_PORT!),
            useSSL: false, 
            accessKey: this.STORAGE_KEY,
            secretKey: this.STORAGE_SECRET
        });
        console.log(this.STORAGE_KEY);
        
        
    }
    public async init() {

        try {
            const otaExists = await this.client.bucketExists('ota');
            console.log(`OTA Bucket exists: ${otaExists}`);
            if (!otaExists) {
                console.log('Creating OTA Bucket');
                await this.client.makeBucket('ota', '');
            }
            const diagnosticsExists = await this.client.bucketExists('diagnostics');
            console.log(`diagnostic Bucket exists ${diagnosticsExists}`);
            if (!diagnosticsExists) {
                console.log('Creating diagnostics Bucket');
                await this.client.makeBucket('diagnostics', '');
            }
            const telemetryExists = await this.client.bucketExists('telemetry');
            console.log(`telemetry Bucket exists ${telemetryExists}`);
            if (!telemetryExists) {
                console.log('Creating telemetry Bucket');
                await this.client.makeBucket('telemetry', '');
            }
            const algoParamsExists = await this.client.bucketExists('algo');
            console.log(`algo params Bucket exists ${algoParamsExists}`);
            if (!algoParamsExists) {
                console.log('Creating algo params Bucket');
                await this.client.makeBucket('algo', '');
            }
            const deviceAssetsExists = await this.client.bucketExists('assets');
            console.log(`assets Bucket exists ${algoParamsExists}`);
            if (!deviceAssetsExists) {
                console.log('Creating assets params Bucket');
                await this.client.makeBucket('assets', '');
            }

        } catch (err) {
            console.warn(err)
        }


    }
    public async getObject(bucket: string, file: string) {
        return this.client.getObject(bucket, file);
    }
    public async getDownloadUrl(host: string, bucket: string, file: string) {
        const signedUrl = await this.client.presignedGetObject(bucket, file, 60 * 60)
        const url = new URL(signedUrl);

        url.host = host;
        return url;
        //return 
    }
    public async getUploadUrl(host: string, bucket: string, file: string, expiry: number) {
        const signedUrl = await this.client.presignedPutObject(bucket, file, expiry)
        //Here you should return a direct url for the ota download

        const url = new URL(signedUrl);

        url.host = host;

        //console.log("upload link");

        //console.log(url.toString());
        return url;
    }

    public async objectExists(bucket: string, file: string): Promise<Boolean> {
        return new Promise(async (resolve, reject) => {
            try {
                let data:string[] = []

                const stream = this.client.listObjects(bucket, "", true)
                stream.on('data', function (obj) {
                    data.push(obj.name)
    
                })
                stream.on("end", function () {
                    console.log(data)
                    
                    if(data.includes('file')){
                        resolve(true)
                    }
                    reject(false)
                })
                stream.on('error', function (err) { console.log(err) })

            } catch (error) {
                    console.log(error);
                    
            }
           

        })
    }
}