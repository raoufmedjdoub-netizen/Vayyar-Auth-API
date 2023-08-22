"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Axios = void 0;
var axios_1 = require("axios");
var Axios = /** @class */ (function () {
    function Axios() {
        //private baseUrl:string = `${process.env.HOST_IP}`
        this.baseUrl = "https://adp.ohmcare.tech:3030";
        this.axiosInstance = axios_1.default.create({
            baseURL: this.baseUrl
        });
    }
    return Axios;
}());
exports.Axios = Axios;
