import axios, { AxiosInstance } from "axios"
export class Axios{
    //private baseUrl:string = `${process.env.HOST_IP}`
    private baseUrl:string = "https://adp.ohmcare.tech:3030"
    public axiosInstance:AxiosInstance
    constructor(){
        this.axiosInstance = axios.create({
            baseURL:this.baseUrl
        })
    }

}