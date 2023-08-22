import dotenv from 'dotenv';
dotenv.config();

import express, { Request, Response } from 'express';
import cors from 'cors';
import {DbClient} from "./database/mongodbClient.js"
import { DeviceController } from './device/deviceController.js';
import { AuthService } from './auth/authService';
import { AuthHelper } from './auth/authHelper.js';
import { DeviceRepository } from './device/deviceRepository.js';
import {AuthController} from "./auth/authController.js"
import { OTAController } from './ota/otaController.js';
import { Storage } from './storage/storageController.js';
import { DiagnosticController } from './diagnostics/diagnosticsController.js';
import { AlgoController } from './algo/algoController.js';
import { DeviceAssetController } from './asset/deviceAssetController.js';
import { MqttController } from './mqtt/mqttController.js';
import { Axios } from './axios/axios.js';


DbClient.create().then(async dbConnection=>{
  const corsOptions = {
    origin: "*",
    credentials: true,
    optionSuccessStatus: 200,
  };
  const port = process.env.PORT || 5051;

  const app = express();
  const db = dbConnection
  //const axios = new Axios()
  const auth = new AuthHelper(db)
  const storage = new Storage();
  await storage.init();
  //const mqtt = new MqttController(axios.axiosInstance) 
  //mqtt.init()


  const deviceRepository = new DeviceRepository(db)
  const deviceController = new DeviceController(auth,deviceRepository) 
  const authController =new AuthController(db,auth)
  const otaController = new OTAController(auth, storage);
  const diagnosticController = new DiagnosticController(auth,storage)
  const algoController = new AlgoController(auth,storage)

  const deviceAssetController = new DeviceAssetController(auth,storage)

  
  app.use(express.json());
  app.use(cors(corsOptions));

  app.use("/device",deviceController.router)
  app.use("/token",authController.router)
  app.use("/ota", otaController.router);
  app.use("/diagnostics",diagnosticController.router)
  app.use("/algo",algoController.router)

  app.use("/device-asset",deviceAssetController.router)

  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}).catch(error=>{
  console.log(error);
  
})






