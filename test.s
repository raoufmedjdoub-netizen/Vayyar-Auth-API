import { ObjectId } from "mongodb";
import { FallEvent, DeviceEvent, DeviceEvents, createFallEventFrom, IncrementalFallEVent, PresenceEvent, createPresenceEventFrom, AnalyticsEvent } from './entities';
import { MqttService, MsgInfo } from "../mqtt/mqttService";
import { DbClient } from "../db/dbClient";
import { StorageService } from "../storage/storage";
import * as http from "http";
import * as https from "https";

export class DeviceEventsService
{

    private telemetryMap: { [deviceId: string]: Buffer | null } = {};
    constructor(private db: DbClient, private mqttService: MqttService, private storage: StorageService)
    {
        this.mqttService.stateObservable.subscribe((stateMsg =>
        {
            return this.handleDeviceState(stateMsg.deviceId, stateMsg.state);
        }))
        this.mqttService.eventsObservable.subscribe(eventMsg =>
        {
            try
            {
                if (eventMsg.msgInfo.subTopic === 'telemetry')
                {
                    return this.handleDeviceTelemetry(eventMsg.msgInfo.deviceId, eventMsg.payload);
                }
                if (eventMsg.msgInfo.subTopic === 'analytics')
                {
                    const analyticsEvents = JSON.parse(eventMsg.payload.toString());
                    return this.handleDeviceAnalytics(eventMsg.msgInfo.deviceId, analyticsEvents);
                }
                const parsedPayload = JSON.parse(eventMsg.payload.toString());
                return this.handleDeviceEvent(eventMsg.msgInfo, parsedPayload);

            } catch (err)
            {
                console.error(`Failed to parse msg ${JSON.stringify(eventMsg.msgInfo)}`);
                console.error(err);
            }
            return;
        })
    }

    private async send<T extends Record<string, any>>(
        protocol: "http" | "https",
        httpMethod: string,
        hostName: string,
        path: string,
        headers: { [key: string]: string } | undefined,
        data: T,
        port?: number,
      ): Promise<string> {
        if (protocol === "http") {
          return this.sendhttp({
            method: httpMethod,
            host: hostName,
            path,
            port,
            headers,
            data,
          });
        } else
          return this.sendhttps({
            method: httpMethod,
            host: hostName,
            path,
            port,
            headers,
            data,
          });
      }

    private async sendhttps<T extends Record<string, any>>(options: {
    method: string;
    host: string;
    path: string;
    port?: number;
    headers: { [key: string]: string } | undefined;
    data: T;
    }): Promise<string> 
    {
    return new Promise((resolve, reject) => {
        var headers: http.OutgoingHttpHeaders;
        var dataStr: string = "";
        if (options.headers && options.headers["Content-Type"] == "application/octet-stream"){
            headers = {
                "Content-Type": "application/octet-stream",
                "Content-Length": options.data.length,
            };
        }
        else{
            dataStr = JSON.stringify(options.data);
            console.log("sending request", dataStr);
            headers = {
                "Content-Type": "application/json",
                "Content-Length": dataStr.length,
            };
        }
        if (options.headers) {
        Object.keys(options.headers).forEach(
            (key) => (headers[key] = (options.headers as any)[key]),
        );
        }
        console.log("sending request", options.data);
        console.log("sending request", headers);
        const req = https.request(
        {
            hostname: options.host,
            path: options.path,
            port: options.port ? options.port : 443,
            method: options.method,
            headers: headers,
        },
        (res) => {
            let body = "";
            res.setEncoding("utf8");
            res.on("data", (resData: any) => {
            body += resData;
            console.log("datacb", body);
            });
            res.on("error", (e: any) => {
            console.warn("failed to send https ", e);
            reject(e);
            });
            res.on("end", () => {
            console.log("end", res.statusCode);
            if (
                res.statusCode &&
                res.statusCode >= 200 &&
                res.statusCode <= 300
            ) {
                console.log("External request finished", res.statusCode);
                resolve(body);
            } else {
                console.log("External request failed", res.statusCode);
                reject(res);
            }
            });
        },
        );
        // })
        if (options.headers && options.headers["Content-Type"] == "application/octet-stream"){
            req.write(options.data);
        }
        else {
            req.write(dataStr);
        }
        req.end();
    });
    }

    private async sendhttp<T extends Record<string, any>>(options: {
    method: string;
    host: string;
    path: string;
    port?: number;
    headers: { [key: string]: string } | undefined;
    data: T;
    }): Promise<string> 
    {
    return new Promise((resolve, reject) => {
        var headers: http.OutgoingHttpHeaders;
        var dataStr: string = "";
        if (options.headers && options.headers["Content-Type"] == "application/octet-stream"){
            headers = {
                "Content-Type": "application/octet-stream",
                "Content-Length": options.data.length,
            };
        }
        else{
            dataStr = JSON.stringify(options.data);
            console.log("sending request", dataStr);
            headers = {
                "Content-Type": "application/json",
                "Content-Length": dataStr.length,
            };
        }
        
        if (options.headers) {
        Object.keys(options.headers).forEach(
            (key) => (headers[key] = (options.headers as any)[key]),
        );
        }
        const req = http.request(
        {
            hostname: options.host,
            port: options.port ? options.port : 80,
            path: options.path,
            method: options.method,
            headers: headers,
        },
        (res: any) => {
            let body = "";
            res.setEncoding("utf8");
            res.on("data", (resData: any) => {
            body += resData;
            console.log("datacb", body);
            });
            res.on("error", (e: any) => {
            console.warn("failed to send https ", e);
            reject(e);
            });
            res.on("end", () => {
            console.log("end", res.statusCode);
            if (res.statusCode >= 200 && res.statusCode <= 300) {
                resolve(body);
            } else reject(res);
            });
        },
        );
        if (options.headers && options.headers["Content-Type"] == "application/octet-stream"){
            req.write(options.data);
        }
        else {
            req.write(dataStr);
        }
        req.end();
    });
    }
    
    private async handleDeviceAnalytics(deviceId: string, analyticsEvents: AnalyticsEvent[])
    {
        console.log(DeviceEventsService.name, `handleDeviceAnalytics ${JSON.stringify(analyticsEvents)}`);
        const events = analyticsEvents.map(event => { return { deviceId, ...event } })
        await this.send(
            "https",
            "POST",
            "home.vayyarhomeapisdev.com",
            `/aggregator/analytics/noa-test-2108/${deviceId}`,
            {"Content-Type": "application/json"},
            analyticsEvents
        );        
        return this.db.collection('analytics').insertMany(events);
    }

    //TODO: Don't handle Telemetry here - it might be too much for this server
    private async handleDeviceTelemetry(deviceId: string, payload: Buffer)
    {
        console.log("handling telemetry");
        let buffer = this.telemetryMap[deviceId];
        if (buffer)
        {
            buffer = Buffer.concat([buffer, payload]);
        }
        else
        {
            buffer = payload;
        }
        if (buffer.length > 1024 * 300)
        {
            await this.storage.uploadObject('telemetry', `${deviceId}/${Date.now()}.bin`, buffer);
            this.telemetryMap[deviceId] = null;
            console.log('sending telemetries');
            await this.send(
                "https",
                "POST",
                "home.vayyarhomeapisdev.com",
                `/aggregator/telemetry/noa-test-2108/${deviceId}`,
                {'Content-Type':'application/octet-stream'},
                buffer
            );
        }
        else
        {
            this.telemetryMap[deviceId] = buffer;
        }
    }



    private async handlePresenceEvent(deviceId: string, payload: PresenceEvent)
    {

        if (true)//payload.presenceRegionMap && Object.keys(payload.presenceRegionMap).length > 0)
        {
            const docId = new ObjectId().toHexString();
            const event = createPresenceEventFrom(deviceId, docId, payload);
            try
            {
                await this.db.collection('events').insertOne(event);
            }
            catch (err)
            {
                console.log(DeviceEventsService.name, 'Failed to insert presence event to bigquery', err + '');
            }
        }
        return payload;

    }

    private async handleFallEvent(deviceId: string, payload: FallEvent)
    {
        console.log(`handleFallEvent ${deviceId} ${JSON.stringify(payload)}`);
        try
        {
            const oldFallEvent = await this.db.collection('events').findOne({ deviceId: deviceId, timestamp: payload.timestamp });
            if (oldFallEvent)
            {
                console.log(oldFallEvent);
                const fallEvent: IncrementalFallEVent = { lastStatus: oldFallEvent.status, lastStatusUpdateTimestamp: oldFallEvent.statusUpdateTimestamp, ...payload, };
                fallEvent.eventId = oldFallEvent.eventId;
                await this.db.collection('events').updateOne({ _id: fallEvent.eventId }, { $set: { _id: fallEvent.eventId, ...fallEvent } });

            }
            else
            {
                const fallEvent = createFallEventFrom(payload);
                fallEvent.deviceId = deviceId;
                fallEvent.eventId = new ObjectId().toHexString();
                await this.db.collection('events').insertOne({ _id: fallEvent.eventId, ...fallEvent });
            }
        } catch (err)
        {
            console.warn('handleDeviceState', 'failed to update DB', err);
        }
        return;
    }

    private async handleDeviceEvent(msgInfo: MsgInfo, payload: DeviceEvent<any>)
    {
        await this.send(
            "https",
            "POST",
            "home.vayyarhomeapisdev.com",
            `/aggregator/events/noa-test-2108/${msgInfo.deviceId}`,
            {"Content-Type": "application/json"},
            payload
        );
        console.log(`handleDeviceEvent ${JSON.stringify(msgInfo)} ${JSON.stringify(payload)}`);
        payload
        if (payload.type === DeviceEvents.Fall)
        {
            return this.handleFallEvent(msgInfo.deviceId, payload.payload);
        }
        if (payload.type === DeviceEvents.Presence)
        {
            return this.handlePresenceEvent(msgInfo.deviceId, payload.payload);
        }
        return;
    }

    private async handleDeviceState(deviceId: string, payload: any)
    {
        await this.send(
            "https",
            "POST",
            "home.vayyarhomeapisdev.com",
            `/aggregator/state/noa-test-2108/${deviceId}`,
            {"Content-Type": "application/json"},
            payload
        );
        try
        {
            console.log(`handleDeviceState ${deviceId} ${payload}`);
            await this.db.collection('state').updateOne({ _id: deviceId }, { '$set': { _id: deviceId, ...payload } }, { upsert: true });
        } catch (err)
        {
            console.warn('handleDeviceState', 'failed to update DB', err);
        }
    }

    public async handleHttpFallEvent(deviceId: string, body: any)
    {
        console.log(DeviceEventsService.name, `handleHttpFallEvent ${deviceId} ${body}`);
        const fallEvent: FallEvent = createFallEventFrom(body) as FallEvent;
        fallEvent.eventId = 'not_used';
        return body;
    }

}