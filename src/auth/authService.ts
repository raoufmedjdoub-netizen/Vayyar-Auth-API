import * as dotenv from 'dotenv';
dotenv.config();

import { Request, Response } from "express";
import { DbClient } from "../database/mongodbClient";
import jwt from "jsonwebtoken"
import { DeviceUser } from "../database/models/device.js"
import { AuthHelper } from './authHelper';

interface OAuthTokenResponse {
    idToken: string;
    refreshToken: string;
    type:string;
    expiresIn:number
}


export class AuthService {
    constructor(private db: DbClient, private auth: AuthHelper) {

    }
    public async handleDeviceGenerateToken(deviceId: string): Promise<OAuthTokenResponse> {
        const idToken = this.auth.generateDeviceIdToken(deviceId);
        const refreshToken = await this.auth.generateRefreshToken(deviceId);
        const tokenResponse: OAuthTokenResponse = {idToken: idToken, refreshToken: refreshToken.token,type:"jwt",expiresIn:3600 };


        return tokenResponse;
    }
    public async handleDeviceRefreshToken(deviceId: string, refreshToken: string): Promise<OAuthTokenResponse|null> {
        const device: DeviceUser = await this.db.DeviceUser.findOne({ _id: deviceId }) as DeviceUser;

        if (device.refreshToken.token === refreshToken) {
                return this.handleDeviceGenerateToken(deviceId)
        }
        return null
    }
}
