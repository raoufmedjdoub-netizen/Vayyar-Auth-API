export interface DeviceInfo
{
    buildId: string;
    buildTime: number;
    deviceId: string;
    board: string;
    brand: string;
    fingerprint: string;
    hardware: string;
    manufactorer: string;
    model: string;
    product: string;
    sdkVersion: number;
    currentApkMetadata: AppMetadata;
    androidDeviceID?: string;
    androidSerial: string;
    lastTelemetry?: number;
    //TODO:Remove name
    name?: string;
    roomType: RoomType;
    timeZone?: string;
    lat?: number;
    lng?: number;
    creationTimestamp?: number;
    //Gen2
    serialProduct?: string;
    hwRevRadar?: string;
    serialRadar?: string;
    factoryBurnTime?: string;
}

export interface AppMetadata
{
    packageName: string,
    versionCode: number,
    versionName: string,
    buildType: string

}


export enum RoomType
{
    Bathroom = 0,
    Bedroom = 1,
    FamilyRoom = 2,
    Hall = 3,
    Kitchen = 4,
    DiningRoom = 5,
    LivingRoom = 6,
    Other = 7,
}