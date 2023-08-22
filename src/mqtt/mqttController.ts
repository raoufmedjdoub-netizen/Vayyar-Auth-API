import { AxiosInstance } from 'axios';
import dotenv from 'dotenv';
dotenv.config();

import * as mqtt from "mqtt"

interface DeviceStatePayload {
    timestamp: number,
    temperature: number,
    status: string,
    upTime: number,
    deviceId: string,
    memoryUsage: number,
    wifiState:
    {

        ssid: string,
        rssi: number,
        bssid: string

    },
    wifiMac: string,
    factoryBurnTime: string,
    hardware: string,
    hwRevRadar: string,
    model: string,
    serialProduct: string,
    serialRadar: string,
    versionName: string,
    loggerStats:
    {

        bytesLogged: number,
        flashBadSectors: number,
        flashEraseErrors: number,
        flashSectorsErased: number,
        flashWriteErrors: number,
        msgsLogged: number

    }
}
interface DevicePresenceEvent {

    type: 4,
    payload: {
        presenceDetected: Boolean,
        presenceTargetType: number,
        roomPresenceIndication: number,
        timestamp: number,
        eventId: string,
        timestampStr: string,
        deviceId: string,
        extra: string,
        timestampMillis: number,
        trackerTargets: [DevicePresencetrackerTarget],
        presenceRegionMap: [{}]

    }

}
interface DeviceFallEvent {
    type: 5,
    payload: {
        timestamp: number,
        statusUpdateTimestamp: number,
        status: string,
        type: string,
        deviceId: string,
        endTimestamp: number,
        isSimulated: boolean,
        exitReason: string,
        isLearning: boolean,
        extra: string,
        isSilent: boolean,
        fallLocX_cm: number,
        fallLocY_cm: number,
        fallLocZ_cm: number,
        tarHeightEst: number,
        idOfTrigger: string

    }
}
interface DevicePresencetrackerTarget {
    id: number,
    xPosCm: number,
    yPosCm: number,
    zPosCm: number,
    amplitude: number,
    posture: number
}

interface AggregatorDeviceStatePayload {
    status: string,
    timestamp: number,
    upTime: number,
    memoryUsage: number,
    temperature: number,
    wifiState?: {
        rssi: number,
        ssid: string
    }

}
interface AggregatorDevicePresenceEvent {
    type: 4,
    payload: {
        presenceDetected: Boolean,
        presenceTargetType: number,
        roomPresenceIndication: number,
        timestamp: number,
        timestampStr: string,
        trackerTargets: [DevicePresencetrackerTarget],
        presenceRegionMap: [{}]

    }
}
interface AggregatorDeviceFallEvent {
    type: 5,
    payload: {
        timestamp: number,
        statusUpdateTimestamp: number,
        status: string,
        type: string,
        deviceId: string,
        endTimestamp: number,
        isSimulated: boolean,
        isLearning: boolean,
        extra: string,
        isSilent: boolean,
    }
}

export class MqttController {

    private MQTT_URL: string = `mqtt://${process.env.MQTT_HOST}:${process.env.MQTT_PORT}`
    private MQTT_OPTIONS = { clientId: process.env.MQTT_CLIENTID }
    private STATE_ENDPOINT = `${process.env.AGGREGATOR_URL}/state/${process.env.AGGREGATOR_CLIENTID}`
    private EVENT_ENDPOINT = `${process.env.AGGREGATOR_URL}/events/${process.env.AGGREGATOR_CLIENTID}`
    private ANALYTICS_ENDPOINT = `${process.env.AGGREGATOR_URL}/analytics/${process.env.AGGREGATOR_CLIENTID}`

    private mqttClient?: mqtt.MqttClient

    constructor(private axios: AxiosInstance) {
    }

    public init() {
        const client = mqtt.connect(this.MQTT_URL, this.MQTT_OPTIONS)
        this.mqttClient = client

        this.mqttClient.on("connect", () => {
            console.log("connected to mqtt broker")
            this.mqttClient!.subscribe([
                "/devices/+/events/#",
                "/devices/+/state",


            ],
                (err) => {
                    if (err) {
                        console.log("error while trying to subscribe topics");
                    }
                    console.log("subscribed successfully to all topics");
                })
        })

        this.mqttClient.on("close", () => {
            console.log("close");
        });
        this.mqttClient.on("reconnect", () => {
            console.log("reconnect");
        });
        this.mqttClient.on("disconenct", () => {
            console.log("disconenct");
        });
        this.mqttClient.on("offline", () => {
            console.log("offline");
        });
        this.mqttClient.on("error", (err) => {
            console.log(err);
        });
        this.mqttClient.on("end", () => {
            console.log("end");
        });
        /* this.mqttClient.on('message', async (topic, message) => {

            const topicInfo = this.parseTopic(topic);
            const messageInfo = this.parseMessage(message)
            if (topicInfo.topic === "state") {
                await this.handleDeviceState(messageInfo, topicInfo.deviceId)
            }
            if (topicInfo.topic === "events" && !topicInfo.subTopic) {

                if (messageInfo.payload.type === 4) {
                    this.handleDevicePresenceEvent(messageInfo, topicInfo.deviceId)

                }
                if (messageInfo.payload.type === 5) {
                    this.handleDeviceFallEvent(messageInfo, topicInfo.deviceId)

                }

            }
            if (topicInfo.topic === "events" && topicInfo.subTopic === "analytics") {

                this.handleDeviceAnalytics(messageInfo, topicInfo.deviceId)


            }


        }) */


    }

    private parseTopic(topic: string) {
        const parsed = topic.split('/')
        const topicInfo: { deviceId: string, topic: string, subTopic?: string } = { deviceId: '', topic: '', subTopic: undefined };
        if (parsed && parsed.length > 3) {
            topicInfo.deviceId = parsed[2];
            topicInfo.topic = parsed[3];
            if (parsed.length > 4) {
                topicInfo.subTopic = parsed[4];
            }
        }
        return topicInfo;
    }

    private parseMessage(message: Buffer) {
        return JSON.parse(message.toString())
    }
    private extractStatePayload(message: DeviceStatePayload): AggregatorDeviceStatePayload {
        return {
            status: message.status,
            timestamp: message.timestamp,
            upTime: message.upTime,
            memoryUsage: message.memoryUsage,
            temperature: message.temperature,
            wifiState: {
                rssi: message.wifiState?.rssi,
                ssid: message.wifiState?.ssid
            }
        }
    }
    private extractPresenceEventPayload(message: DevicePresenceEvent): AggregatorDevicePresenceEvent {
        let { payload } = message
        return {
            type: 4,
            payload: {
                presenceDetected: payload.presenceDetected,
                presenceTargetType: payload.presenceTargetType,
                roomPresenceIndication: payload.roomPresenceIndication,
                timestamp: payload.timestamp,
                timestampStr: payload.timestamp.toString(),
                trackerTargets: payload.trackerTargets,
                presenceRegionMap: payload.presenceRegionMap

            }
        }
    }
    private extractFallEventPayload(message: DeviceFallEvent): AggregatorDeviceFallEvent {
        let { payload } = message
        return {
            type: 5,
            payload: {
                timestamp: payload.timestamp,
                statusUpdateTimestamp: payload.statusUpdateTimestamp,
                status: payload.status,
                type: payload.type,
                deviceId: payload.deviceId,
                endTimestamp: payload.endTimestamp,
                isSimulated: payload.isSimulated,
                isLearning: payload.isLearning,
                extra: payload.extra,
                isSilent: payload.isSilent,
            }
        }
    }

    private async sendMessage(topic: string, msg: any): Promise<any> {
        return new Promise(async (resolve, reject) => {
            await this.axios.post(topic, msg)
                .then(res => {
                    resolve(res)
                })
                .catch(err => {
                    reject(err)
                })
        })
    }
    private async handleDeviceState(messageInfo: DeviceStatePayload, deviceId: string) {
        let payload = this.extractStatePayload(messageInfo)
        let stateEndpoint = this.STATE_ENDPOINT + "/" + deviceId
        await this.sendMessage(stateEndpoint, payload).then(res => {
            console.log(res);
        })
            .catch(err => {
                console.log(err);

            })
    }
    private async handleDevicePresenceEvent(messageInfo: DevicePresenceEvent, deviceId: string) {
        let eventEndpoint = this.EVENT_ENDPOINT + "/" + deviceId
        let payload: AggregatorDevicePresenceEvent = this.extractPresenceEventPayload(messageInfo)
        this.sendMessage(eventEndpoint, payload).then(res => {
            console.log(res);
        })
            .catch(err => {
                console.log(err);

            })
    }
    private async handleDeviceFallEvent(messageInfo: DeviceFallEvent, deviceId: string) {
        let eventEndpoint = this.EVENT_ENDPOINT + "/" + deviceId
        let payload: AggregatorDeviceFallEvent = this.extractFallEventPayload(messageInfo)

        this.sendMessage(eventEndpoint, payload).then(res => {
            console.log(res);
        })
            .catch(err => {
                console.log(err);

            })
    }
    private async handleDeviceAnalytics(messageInfo: any, deviceId: string) {
        let analyticsEndpoint = this.ANALYTICS_ENDPOINT + "/" + deviceId

        this.sendMessage(analyticsEndpoint, messageInfo).then(res => {
            console.log(res);
        })
            .catch(err => {
                console.log(err);

            })
    }


}