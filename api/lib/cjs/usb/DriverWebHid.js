"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DriverWebHid = exports.DeviceWebHid = void 0;
const defs = require("../csafe/typedefinitions.js");
const CSaveHidUtils_js_1 = require("./CSaveHidUtils.js");
class DeviceWebHid {
    constructor(deviceInfo) {
        this._deviceInfo = deviceInfo;
    }
    callError(err) {
        if (this._onError)
            this._onError(err);
    }
    disconnected(device) {
        if (device == this._deviceInfo) {
            this.detachDisconnect();
            if (this._disconnect) {
                this._disconnect();
            }
        }
    }
    open(disconnect, error, receiveData) {
        if (!this._deviceInfo.opened) {
            this._disconnect = disconnect;
            this._receiveData = receiveData;
            this._deviceInfo.oninputreport = this.receivedReport.bind(this);
            //this._deviceInfo.addEventListener('oninputreport', this.receivedReportd.bind(this));
            //navigator.hid.ondisconnect=this.disconnected.bind(this);
            //navigator.hid.addEventListener('ondisconnect', this.disconnected.bind(this));
            this._deviceInfo.productId;
        }
        return this._deviceInfo.open();
    }
    detachDisconnect() {
        navigator.hid.removeEventListener('disconnect', this.disconnected);
    }
    close() {
        this.detachDisconnect();
        return this._deviceInfo.close();
    }
    sendData(data) {
        if (data.byteLength > CSaveHidUtils_js_1.USB_CSAVE_SIZE)
            return Promise.reject(`Trying to send to much data, the buffer must be smaller or equal to ${CSaveHidUtils_js_1.USB_CSAVE_SIZE} and is ${data.byteLength}`);
        var buf = new ArrayBuffer(CSaveHidUtils_js_1.USB_CSAVE_SIZE);
        var view = new Int8Array(buf);
        view.set(new Int8Array(data), 0);
        return this._deviceInfo.sendReport(CSaveHidUtils_js_1.REPORT_TYPE, buf);
    }
    receivedReport(ev) {
        var inputData = ev.data;
        //todo chack on ev.reportId==REPORT_TYPE
        if (inputData && inputData.byteLength >= CSaveHidUtils_js_1.USB_CSAVE_SIZE) {
            //copy all results into a buffer of 120
            var endByte = CSaveHidUtils_js_1.USB_CSAVE_SIZE - 1;
            while (endByte >= 0 && inputData.getUint8(endByte) == 0)
                endByte--;
            if (endByte >= 0 && inputData.getUint8(endByte) == defs.FRAME_END_BYTE) {
                //return the the data 
                var view = new DataView(inputData.buffer, 0, endByte);
                this._receiveData(view);
            }
            else
                this.callError("end csafe frame not found");
        }
        else
            this.callError("nothing read");
    }
}
exports.DeviceWebHid = DeviceWebHid;
class DriverWebHid {
    requestDevics() {
        return new Promise((resolve, reject) => {
            try {
                navigator.hid.requestDevice({ filters: [{
                            vendorId: CSaveHidUtils_js_1.CONCEPT2_VENDOR_ID,
                        }] }).then((devices) => {
                    if (devices.length > 0) {
                        var device = devices[0];
                        var deviceInfo = new DeviceWebHid(device);
                        //deviceInfo.serialNumber=device.;
                        deviceInfo.productId = device.productId;
                        deviceInfo.vendorId = device.vendorId;
                        deviceInfo.productName = device.productName;
                        resolve([deviceInfo]);
                    }
                    else
                        reject("device not found");
                }).catch(reject);
            }
            catch (error) {
                return Promise.reject(error);
            }
        });
    }
}
exports.DriverWebHid = DriverWebHid;
