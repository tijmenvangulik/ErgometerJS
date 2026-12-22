"use strict";
/**
 * Created by tijmen on 16-02-16.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecordingDriver = exports.RecordingEventType = void 0;
const utils = require("../utils.js");
var RecordingEventType;
(function (RecordingEventType) {
    RecordingEventType[RecordingEventType["startScan"] = 0] = "startScan";
    RecordingEventType[RecordingEventType["scanFoundFn"] = 1] = "scanFoundFn";
    RecordingEventType[RecordingEventType["stopScan"] = 2] = "stopScan";
    RecordingEventType[RecordingEventType["connect"] = 3] = "connect";
    RecordingEventType[RecordingEventType["disconnectFn"] = 4] = "disconnectFn";
    RecordingEventType[RecordingEventType["disconnect"] = 5] = "disconnect";
    RecordingEventType[RecordingEventType["writeCharacteristic"] = 6] = "writeCharacteristic";
    RecordingEventType[RecordingEventType["readCharacteristic"] = 7] = "readCharacteristic";
    RecordingEventType[RecordingEventType["enableNotification"] = 8] = "enableNotification";
    RecordingEventType[RecordingEventType["notificationReceived"] = 9] = "notificationReceived";
    RecordingEventType[RecordingEventType["disableNotification"] = 10] = "disableNotification";
})(RecordingEventType || (exports.RecordingEventType = RecordingEventType = {}));
class RecordingDriver {
    constructor(performanceMonitor, realDriver) {
        this._events = [];
        this._performanceMonitor = performanceMonitor;
        this._realDriver = realDriver;
    }
    getRelativeTime() {
        return utils.getTime() - this._startTime;
    }
    addRecording(eventType, data) {
        var newRec = {
            timeStamp: this.getRelativeTime(),
            eventType: RecordingEventType[eventType]
        };
        if (data) {
            newRec.data = data;
        }
        this._events.push(newRec);
        return newRec;
    }
    get events() {
        return this._events;
    }
    set events(value) {
        this._events = value;
    }
    clear() {
        this._events = [];
    }
    startRecording() {
        this.clear();
        this._startTime = utils.getTime();
    }
    recordResolveFunc(resolve, rec) {
        return () => {
            rec.timeStampReturn = this.getRelativeTime();
            resolve();
        };
    }
    recordResolveBufferFunc(resolve, rec) {
        return (data) => {
            rec.timeStampReturn = this.getRelativeTime();
            rec.data.data = utils.typedArrayToHexString(data);
            resolve(data);
        };
    }
    recordErrorFunc(reject, rec) {
        return (e) => {
            rec.timeStampReturn = this.getRelativeTime();
            rec.error = e;
            reject(e);
        };
    }
    startScan(foundFn) {
        return new Promise((resolve, reject) => {
            var rec = this.addRecording(RecordingEventType.startScan);
            this._realDriver.startScan((device) => {
                this.addRecording(RecordingEventType.scanFoundFn, {
                    address: device.address,
                    name: device.name,
                    rssi: device.rssi
                });
                foundFn(device);
            })
                .then(this.recordResolveFunc(resolve, rec), this.recordErrorFunc(reject, rec));
        });
    }
    stopScan() {
        this.addRecording(RecordingEventType.stopScan);
        this._realDriver.stopScan();
    }
    connect(device, disconnectFn) {
        return new Promise((resolve, reject) => {
            var rec = this.addRecording(RecordingEventType.connect);
            this._realDriver.connect(device, () => {
                this.addRecording(RecordingEventType.disconnectFn);
                disconnectFn();
            }).then(this.recordResolveFunc(resolve, rec), this.recordErrorFunc(reject, rec));
        });
    }
    disconnect() {
        this.addRecording(RecordingEventType.disconnect);
        this._realDriver.disconnect();
    }
    writeCharacteristic(serviceUIID, characteristicUUID, data) {
        return new Promise((resolve, reject) => {
            var rec = this.addRecording(RecordingEventType.writeCharacteristic, {
                serviceUIID: serviceUIID,
                characteristicUUID: characteristicUUID,
                data: utils.typedArrayToHexString(data.buffer)
            });
            this._realDriver.writeCharacteristic(serviceUIID, characteristicUUID, data)
                .then(this.recordResolveFunc(resolve, rec), this.recordErrorFunc(reject, rec));
        });
    }
    readCharacteristic(serviceUIID, characteristicUUID) {
        return new Promise((resolve, reject) => {
            var rec = this.addRecording(RecordingEventType.readCharacteristic, {
                serviceUIID: serviceUIID,
                characteristicUUID: characteristicUUID
            });
            this._realDriver.readCharacteristic(serviceUIID, characteristicUUID)
                .then(this.recordResolveBufferFunc(resolve, rec), this.recordErrorFunc(reject, rec));
        });
    }
    enableNotification(serviceUIID, characteristicUUID, receive) {
        /*
        //make a wrapper for each call otherwise it returns the
        class ReturnWrapper {
    
            constructor (private serviceUIID,private characteristicUUID,private receive,private driver)  {
    
            }
            public getReturnFunc() {
                return (data:ArrayBuffer) => {
                this.driver.addRecording(RecordingEventType.notificationReceived,{
                    serviceUIID:this.serviceUIID,
                    characteristicUUID:this.characteristicUUID,
                    data:utils.typedArrayToHexString(data)});
                this.receive(data);
            }
        }
        }
        var receivedWrapper = new ReturnWrapper(serviceUIID,characteristicUUID,receive,this);
        */
        return new Promise((resolve, reject) => {
            var rec = this.addRecording(RecordingEventType.enableNotification, {
                serviceUIID: serviceUIID,
                characteristicUUID: characteristicUUID
            });
            this._realDriver.enableNotification(serviceUIID, characteristicUUID, (data) => {
                this.addRecording(RecordingEventType.notificationReceived, {
                    serviceUIID: serviceUIID,
                    characteristicUUID: characteristicUUID,
                    data: utils.typedArrayToHexString(data)
                });
                receive(data);
            })
                .then(this.recordResolveFunc(resolve, rec), this.recordErrorFunc(reject, rec));
        });
    }
    disableNotification(serviceUIID, characteristicUUID) {
        return new Promise((resolve, reject) => {
            var rec = this.addRecording(RecordingEventType.disableNotification, {
                serviceUIID: serviceUIID,
                characteristicUUID: characteristicUUID
            });
            this._realDriver.disableNotification(serviceUIID, characteristicUUID)
                .then(this.recordResolveFunc(resolve, rec), this.recordErrorFunc(reject, rec));
        });
    }
}
exports.RecordingDriver = RecordingDriver;
