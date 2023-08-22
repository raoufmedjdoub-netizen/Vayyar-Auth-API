import dotenv from 'dotenv';
dotenv.config();

import { Request, Response } from "express";
import { DbClient } from "../database/mongodbClient";
import jwt from "jsonwebtoken"
import { DeviceUser } from "../database/models/device.js"
import { randomBytes } from "crypto"

interface RefreshToken {
    token: string;
    createdTimestampMills: number;
    expiry: number
}

interface DeviceOtaData {
    currentVersionCode: string | number;
    currentVersionName: string;
    currentFlavor: string;
    currentBuildType: string;
    packageName: string
}

export class AuthHelper {

    private static KEY = '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAol2+sYQPHCEUzOiMkPwk\npvOAMELjKGd7tUh5six+INLtddkM8bg1UfioRRH2guk2cNq1+xhj1nsN1bPUK+2g\nL0rz1715ld/BtFwn4TDCk4NDMpRvBFTL7l+SL+MHEwcllP+ELVxfbKXSJmSQ4vX7\ndDfX+Tr83AQ6D3rEfx6zltrHaQvkp7tM6QxzZ4nxaxt/muusP/ziN/VKZL2bZRVv\nWtHStaXH+cg8j9Y+ziq8PO4jn2gns0P2hUewfLOcAB9NeoQztMIyLdZVq8VbEIt5\nM6WhZqguzvkoAdxtGSvlp/9RbMdCjcHeNrSoGolfFIFINdC6oib0i1Uv92DzfM32\nswIDAQAB\n-----END PUBLIC KEY-----';

    constructor(public db: DbClient) {

    }

    public validateDeviceMiddleWare() {
        return (req: Request, res: Response, next: any) => {
            const token = this.getJwtTokenFromHeader(req);
            if (!token) {
                res.status(401).send('Unauthorized');
                return;
            }
            const decodedToken = this.decodeJwtToken(token, AuthHelper.KEY);
            if (!decodedToken) {
                res.status(401).send('Unauthorized');
                return;
            }
            req.headers.jwtToken = decodedToken as any;
            
            next();
        }
    }
    private getJwtTokenFromHeader(req: Request): string | null {
        const authorizationHeader = req.header('Authorization');
        if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
            return null;
        }
        const idToken = authorizationHeader.split('Bearer ')[1];
        if (!idToken || idToken === 'null') {
            return null;
        }
        return idToken;
    }
    private decodeJwtToken(jwtToken: string, publicKey: string): string | { [key: string]: any } | null {


        const token = jwt.verify(jwtToken, publicKey);

        

        if (token) {
            const fullDecodedJwt = jwt.decode(jwtToken, { complete: true });
            

            return fullDecodedJwt;
        }
        return null;
    }

    public async setDeviceKey(deviceId: string, pubKey: string) {
        await this.db.DeviceUser.updateOne({ _id: deviceId }, { $set: { _id: deviceId, pubKey } }, { upsert: true })
    }

    public async getDeviceKey(deviceId: string): Promise<string> {
        const result: DeviceUser = await this.db.DeviceUser.findOne({ _id: deviceId }) as DeviceUser
        return result.pubKey;
    }

    public async setDeviceMqttPass(deviceId: string) {
        try {
            await this.db.DeviceMqttAuth.updateOne({ client_id: deviceId },
                {
                    $set: {
                        mountPoint: "",
                        client_id: deviceId,
                        username: deviceId,
                        passhash: process.env.MQTT_PASSHASH,
                        publish_acl: [
                            { pattern: '/devices/+/state' },
                            { pattern: '/devices/+/events/telemetry' },
                            { pattern: '/devices/+/events/analytics' },
                            { pattern: '/devices/+/events' }
                        ],
                        subscribe_acl: [
                            { pattern: '/devices/+/commands/#' },
                            { pattern: '/devices/+/config' }
                        ]
                    }
                }, { upsert: true })
        } catch (error) {
            console.log(error);

        }

    }

    public authenticateDevicePubkeyMiddleWare() {
        return async (req: Request, res: Response, next: any) => {

            const token = this.getJwtTokenFromHeader(req);

            if (!token) {
                res.status(401).send('Unauthorized');
                return;
            }
            //TODO: Used the store device pubkey from the register request to verify the jwtToken
            const decodedUnverfiedJWT = jwt.decode(token, { complete: true });
            const deviceId = (decodedUnverfiedJWT as any)['header']['deviceId'];

            const devicePubKey = await this.getDeviceKey(deviceId);

            try {
                const decoded = this.decodeJwtToken(token, devicePubKey);

                req.headers.jwtToken = decoded as any;
                next();
            } catch (err) {
                const isExpired = false;//Check expiration using error
                if (isExpired) {
                    console.log("expired");
                    
                    res.status(401).send({ errorCode: 'expired', message: 'Token Expired' });

                }
                else {
                    console.log("not_found");

                    res.status(400).send({ errorCode: 'not_found', message: 'Error' });
                }
                return;
            }


        }
    }

    public authenticateDeviceOTAMiddleWare() {
        return async (req: Request, res: Response, next: any) => {
           

            const token = this.getJwtTokenFromHeader(req);

            if (!token) {
                res.status(401).send('Unauthorized');
                return;
            }

            if (!this.verifyIdToken(token)) {
                res.status(400).send({ errorCode: 'invalid_signature', message: 'Error' });

            }
            this.verifyIdToken(token)
            try {
                const decoded = jwt.decode(token, { complete: true });
                req.headers.jwtToken = decoded as any;

                next();
            } catch (error) {
                const isExpired = false;//Check expiration using error
                if (isExpired) {
                    res.status(401).send({ errorCode: 'expired', message: 'Token Expired' });

                }
                else {
                    res.status(400).send({ errorCode: 'not_found', message: 'Error' });
                }
                return;
            }


        }
    }

    public getDeviceIdFromJWTToken(decodedJWT: string | string[] | undefined): string | null {
        if (decodedJWT) {
            let deviceId: string = (decodedJWT as any)['deviceId'];
            if (!deviceId) {
                const headers = (decodedJWT as any)['header'];
                if (headers) {
                    deviceId = headers['deviceId'];
                }
            }
            return deviceId;
        }
        return null;
    }
    public getDeviceIdFromJWTTokenPayload(decodedJWT: string | string[] | undefined): string | null {
        if (decodedJWT) {
            let deviceId: string = (decodedJWT as any)['deviceId'];
            if (!deviceId) {
                const payload = (decodedJWT as any)['payload'];

                deviceId = payload['device'];

            }
            return deviceId;
        }
        return null;
    }

    public generateDeviceIdToken(deviceId: string) {

        return jwt.sign({ uid: deviceId, device: deviceId }, process.env.JWTSECRET!, { expiresIn: 3600 });
    }

    public async generateRefreshToken(deviceId: string): Promise<RefreshToken> {
        const newRefreshToken = randomBytes(32).toString('hex');
        const refreshTokenResponse: RefreshToken = { createdTimestampMills: Date.now(), expiry: 60 * 24, token: newRefreshToken };
        await this.db.DeviceUser.updateOne({ _id: deviceId }, { $set: { refreshToken: refreshTokenResponse } }, { upsert: true });
        return refreshTokenResponse;
    }
    public verifyIdToken(idToken: string) {
        const checkSignature = jwt.verify(idToken, process.env.JWTSECRET!);
        if (!checkSignature) {
            return false

        }
        return true
    }

}
