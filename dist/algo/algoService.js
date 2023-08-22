"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlgoService = void 0;
class AlgoService {
    //private algoBucket = `${process.env.GCLOUD_PROJECT}-algo`
    //private subscription: Subscription;
    //private LINK_EXPIRATION_MILLIS = 1000 * 60 * 60;
    constructor(storage) {
        this.storage = storage;
    }
}
exports.AlgoService = AlgoService;
