"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DriverCordovaHid = exports.DeviceCordovaHid = void 0;
const defs = require("../csafe/typedefinitions.js");
const CSaveHidUtils_js_1 = require("./CSaveHidUtils.js");
class DeviceCordovaHid {
    constructor(device) {
        this._device = device;
    }
    callError(err) {
        if (this._onError)
            this._onError(err);
    }
    disconnected(device) {
        if (this._disconnect) {
            this._disconnect();
        }
    }
    open(disconnect, error, receiveData) {
        this._disconnect = disconnect;
        this._receiveData = receiveData;
        return new Promise((resolve, reject) => {
            //cordova.plugins.UsbHid.registerReadCallback(this.receivedData.bind(this)).then(() => {
            cordova.plugins.UsbHid.requestPermission(this._device)
                .then(() => {
                return cordova.plugins.UsbHid.open({
                    packetSize: CSaveHidUtils_js_1.WRITE_BUF_SIZE,
                    timeout: 1000,
                    skippFirstByteZero: true
                });
            }).then(resolve, reject);
            //   }).catch(reject);
        });
    }
    close() {
        return cordova.plugins.UsbHid.close();
    }
    sendData(data) {
        if (data.byteLength > CSaveHidUtils_js_1.USB_CSAVE_SIZE)
            return Promise.reject(`Trying to send to much data, the buffer must be smaller or equal to ${CSaveHidUtils_js_1.USB_CSAVE_SIZE} and is ${data.byteLength}`);
        return new Promise((resolve, reject) => {
            try {
                var buf = new ArrayBuffer(CSaveHidUtils_js_1.WRITE_BUF_SIZE);
                var view = new Int8Array(buf);
                view.set([CSaveHidUtils_js_1.REPORT_TYPE], 0);
                view.set(new Int8Array(data), 1);
                cordova.plugins.UsbHid.writeRead(buf).then((data) => {
                    resolve();
                    //handle the resolve later
                    setTimeout(() => {
                        if (data && data.byteLength >= CSaveHidUtils_js_1.WRITE_BUF_SIZE) {
                            var inputData = new DataView(data);
                            var endByte = CSaveHidUtils_js_1.WRITE_BUF_SIZE - 1;
                            while (endByte >= 1 && inputData.getUint8(endByte) == 0)
                                endByte--;
                            if (endByte >= 1 && inputData.getUint8(endByte) == defs.FRAME_END_BYTE) {
                                //return the the data except for the first byte
                                var view = new DataView(inputData.buffer, 1, endByte);
                                this._receiveData(view);
                            }
                            else
                                this.callError("end csafe frame not found");
                        }
                    }), 0;
                }).catch(reject);
            }
            catch (e) {
                reject(e);
            }
        });
    }
}
exports.DeviceCordovaHid = DeviceCordovaHid;
class DriverCordovaHid {
    requestDevics() {
        return new Promise((resolve, reject) => {
            try {
                cordova.plugins.UsbHid.enumerateDevices().then((cordovaDevices) => {
                    var result = [];
                    cordovaDevices.forEach((device) => {
                        //add all concept 2 devices
                        if (device.vendorId == CSaveHidUtils_js_1.CONCEPT2_VENDOR_ID.toString()) {
                            var deviceInfo = new DeviceCordovaHid(device);
                            deviceInfo.serialNumber = device.serialNumber;
                            deviceInfo.productId = parseInt(device.productId);
                            deviceInfo.vendorId = parseInt(device.vendorId);
                            deviceInfo.productName = device.productName;
                            result.push(deviceInfo);
                        }
                    });
                    resolve(result);
                }, reject);
            }
            catch (e) {
                reject(e);
            }
        });
    }
}
exports.DriverCordovaHid = DriverCordovaHid;
