"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DbClient = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const mongoose_1 = __importDefault(require("mongoose"));
const device_1 = require("../database/models/device");
class DbClient {
    constructor(client) {
        //console.log(DbClient.DB_URL);
        this.client = client;
        this.DeviceUser = client.model("User", device_1.deviceUserSchema);
        this.DeviceInfo = client.model("Device", device_1.deviceInfoSchema);
        this.DeviceMqttAuth = client.model("vmq_acl_auth", device_1.deviceMqttAuthSchema, "vmq_acl_auth");
    }
    static create() {
        return __awaiter(this, void 0, void 0, function* () {
            var connection;
            connection = mongoose_1.default.createConnection(this.DB_URL, {
                useNewUrlParser: true,
            });
            connection.on("connected", () => {
                console.log("connected to Mongodb !");
            });
            connection.on("error", (err) => {
                console.log(err);
                console.log("error while connecting to database ***************");
            });
            return new DbClient(connection);
        });
    }
}
//public static DB_URL = `mongodb://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.HOST}:${process.env.DB_PORT_NUMBER}/${process.env.DB}`;
DbClient.DB_URL = `mongodb://ohmcare-user:ohmcare2021adp@localhost:27017/ohmcare`;
exports.DbClient = DbClient;
