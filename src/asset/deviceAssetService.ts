import { Response } from "express";
import { Storage } from "../storage/storageController";
import {Readable,Duplex} from "stream"

import fs from "fs"
export class DeviceAssetService {

    constructor(private storage: Storage) {


    }
    public async getAssetFromStorage(name: string): Promise<Buffer> {
       
        return new Promise(async (resolve, reject) => {
            try {
                let size = 0
                var buffer: Buffer = Buffer.from("")
                
                /* await this.storage.listObjects("assets",'',true,stream=>{

                }) */
                await this.storage.getObject('assets', name).then(dataStream => {


                    dataStream.on('data', (chunk) => {
                        size += chunk.length
                        buffer = Buffer.concat([buffer, chunk])

                    })
                    dataStream.on('end', () => {
                        console.log('End. Total size = ' + size)
                        
                        resolve(buffer)

                    })
                    dataStream.on('error', (err) => {
                        console.log(err)
                    })

                })
              


            } catch (error) {
                reject(error)
            }


        })


    }
    public sendAsset(asset:Buffer,response:Response) {
       
        
        response.setHeader("Content-Type",'application/octet-stream')
        response.setHeader("Content-Length",asset.length)
        //response.setHeader("Transfer-Encoding","gzip")
        const readable = new Readable()
        
        readable._read = () => {}
        readable.push(asset)
        readable.push(null)
        readable.pipe(response)
        
    }

    public sendAsset__(response:Response) {
      
        const readStream = fs.createReadStream("/root/ww_WalabotHome_0.38.6.2.0x5e15ac12.bin")
        response.setHeader("Content-Type",'application/octet-stream')
        //response.setHeader("Content-Length",360114)
        
        
        readStream.pipe(response);
        
    }

    

}