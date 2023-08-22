"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Axios = void 0;
const axios_1 = __importDefault(require("axios"));
class Axios {
    constructor() {
        //private baseUrl:string = `${process.env.HOST_IP}`
        this.baseUrl = "https://adp.ohmcare.tech:3030";
        this.axiosInstance = axios_1.default.create({
            baseURL: this.baseUrl
        });
    }
}
exports.Axios = Axios;
