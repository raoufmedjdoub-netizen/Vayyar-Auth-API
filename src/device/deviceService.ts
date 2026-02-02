import { AuthHelper } from "../auth/authHelper";
import { AppError } from "../error";
import { DeviceInfo } from "./entities";
import { DeviceRepository } from "./deviceRepository";

interface DeviceRegistration {
  publicKey: string;
  deviceInfo: DeviceInfo;
}
interface RegistartionResponse2 {
  deviceInfo: Partial<DeviceInfo>;
}


interface RegistrationResponse{
  connectionDetails: {
    type: string,
    mqttHost: string,
    mqttPort: number,
    productKey: string,
    deviceName:string,
    deviceSecret:string,
  },
  geoApiKey: string,
  timezoneApiKey: string,
  authApiKey: string,
  registryId: string,
  mqttDetails: {
    clientId: string,
    mqttPort: number,
    mqttUrl: string,
    registryId:string,
    registryRegion:string,
    auth: {
        type: string,
        username: string,
        password:string
    }
},
  mqttHook: {
    host: string,
    port:  number,
    username: string,
    password: string
  }
}

interface RegistrationResponse__37 {
  registryId: string;
  mqttDetails: {
    clientId: string;
    mqttPort: number;
    mqttUrl: string;
    registryId: string;
    registryRegion: string;
    auth: {
      type: string;
      username: string;
      password: string;
    };
  };
}

export class DeviceService {
  constructor(
    private auth: AuthHelper,
    private deviceRepository: DeviceRepository
  ) {}

  public async handleRegister(
    deviceId: string,
    registrationRequest: DeviceRegistration
  ): Promise<RegistrationResponse__37> {
    //console.log(`handleRegister ${deviceId} ${JSON.stringify(registrationRequest)}`);
    if (
      !registrationRequest ||
      !deviceId ||
      deviceId !== registrationRequest.deviceInfo.deviceId
    ) {
      return Promise.reject(AppError(403, "Unauthorized"));
    }

    //SAVE device Data in database (pubkey; mqtt auth)
    await this.auth.setDeviceKey(deviceId, registrationRequest.publicKey);
    await this.auth.setDeviceMqttPass(deviceId);
    // Device info is now managed by Ohmguard service in 'sensors' collection
    // await this.deviceRepository.updateDevice(
    //   deviceId,
    //   registrationRequest.deviceInfo
    // );

    const response: RegistrationResponse= {
      connectionDetails: {
        type: "alibaba-iot-platform",
        mqttHost: `mqtt://38.242.254.49`,
        mqttPort: parseInt(process.env.MQTT_PORT!),
        productKey:"",
        deviceName:deviceId,
        deviceSecret:""
      },
      geoApiKey: "",
      timezoneApiKey: "",
      authApiKey: "",
      registryId: "",
      mqttDetails: {
        clientId: deviceId,
        mqttPort: parseInt(process.env.MQTT_PORT!),
        mqttUrl: `mqtt://${process.env.MQTT_HOST!}`,
        registryId:"walabot_home_gen2",
        registryRegion:"",
        auth: {
            type: "userpass",
            username: "client-dev",
            password:"ohmcare"
        }
    },
      mqttHook: {
        host: `mqtt://${process.env.MQTT_HOST!}`,
        port:  parseInt(process.env.MQTT_PORT!),
        username: "client-dev",
        password:"ohmcare"
      }
    } 

    const response__37: RegistrationResponse__37 = {

      registryId: "ohmcare",
      mqttDetails: {
        clientId: deviceId,
        mqttPort: 1883,
        mqttUrl: `mqtt://${process.env.MQTT_HOST}`,
        registryId: "ohmcare",
        registryRegion: "",
        auth: {
          type: "userpass",
          username: "client-dev",
          password: "ohmcare",
        },
      },
   
    };
    return response__37;
  }
}
