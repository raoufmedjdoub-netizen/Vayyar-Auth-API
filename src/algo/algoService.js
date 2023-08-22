"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlgoService = void 0;
var AlgoService = /** @class */ (function () {
    //private algoBucket = `${process.env.GCLOUD_PROJECT}-algo`
    //private subscription: Subscription;
    //private LINK_EXPIRATION_MILLIS = 1000 * 60 * 60;
    function AlgoService(storage) {
        this.storage = storage;
    }
    return AlgoService;
}());
exports.AlgoService = AlgoService;
