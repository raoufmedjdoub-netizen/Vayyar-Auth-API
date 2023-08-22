"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Authentication = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
/* const registerRouter:Router = express.Router()

registerRouter.post('/device',(req:Request,res:Response)=>{

}) */
class Authentication {
    constructor(db) {
        this.db = db;
    }
}
Authentication.KEY = '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAol2+sYQPHCEUzOiMkPwk\npvOAMELjKGd7tUh5six+INLtddkM8bg1UfioRRH2guk2cNq1+xhj1nsN1bPUK+2g\nL0rz1715ld/BtFwn4TDCk4NDMpRvBFTL7l+SL+MHEwcllP+ELVxfbKXSJmSQ4vX7\ndDfX+Tr83AQ6D3rEfx6zltrHaQvkp7tM6QxzZ4nxaxt/muusP/ziN/VKZL2bZRVv\nWtHStaXH+cg8j9Y+ziq8PO4jn2gns0P2hUewfLOcAB9NeoQztMIyLdZVq8VbEIt5\nM6WhZqguzvkoAdxtGSvlp/9RbMdCjcHeNrSoGolfFIFINdC6oib0i1Uv92DzfM32\nswIDAQAB\n-----END PUBLIC KEY-----';
exports.Authentication = Authentication;
