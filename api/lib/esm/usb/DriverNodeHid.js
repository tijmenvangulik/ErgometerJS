import * as defs from "../csafe/typedefinitions.js";
import { CONCEPT2_VENDOR_ID, REPORT_TYPE, USB_CSAVE_SIZE, WRITE_BUF_SIZE } from "./CSaveHidUtils.js";
export class DeviceNodeHid {
    constructor(deviceInfo) {
        this._deviceInfo = deviceInfo;
    }
    callError(err) {
        if (this._onError)
            this._onError(err);
    }
    open(disconnect, error, receiveData) {
        this._hid = new nodehid.HID(this._deviceInfo.path);
        this._receiveData = receiveData;
        //there is no disconnect in hid api?
        //shoud fix this another way
        this._onError = error;
        this._hid.on('error', (err) => {
            //should do some error handling
            this.callError(err);
        });
        this._hid.readTimeout(500); //csafe should be returned directly, do not wait too long
        this._disconnect = disconnect;
        this._deviceInfo.productId;
        return Promise.resolve();
    }
    close() {
        this._hid.close();
        return Promise.resolve();
    }
    sendData(data) {
        return new Promise((resolve, reject) => {
            try {
                if (data.byteLength > USB_CSAVE_SIZE)
                    throw `Trying to send to much data, the buffer must be smaller or equal to ${USB_CSAVE_SIZE} and is ${data.byteLength}`;
                var buf = new ArrayBuffer(WRITE_BUF_SIZE);
                var view = new Int8Array(buf);
                view.set([REPORT_TYPE], 0);
                view.set(new Int8Array(data), 1);
                var written = this._hid.write(Array.from(view));
                if (written != WRITE_BUF_SIZE)
                    throw `Only ${written} bytes written to usb device. it should be ${WRITE_BUF_SIZE}`;
                //resolve the send
                resolve();
                //start listening to the result
                this.readData();
            }
            catch (error) {
                this.callError(error);
                reject(error);
            }
        });
    }
    readData() {
        try {
            this._hid.read((err, inputData) => {
                if (err)
                    this.callError(err);
                else {
                    if (inputData && inputData.length >= WRITE_BUF_SIZE && inputData[0] == REPORT_TYPE) {
                        //copy all results into a buffer of 121
                        var endByte = WRITE_BUF_SIZE - 1;
                        while (endByte >= 0 && inputData[endByte] == 0)
                            endByte--;
                        if (endByte >= 0 && inputData[endByte] == defs.FRAME_END_BYTE) {
                            var buf = new ArrayBuffer(WRITE_BUF_SIZE);
                            var ar = new Int8Array(buf);
                            ar.set(inputData, 0);
                            //return the the data except for the first byte
                            var view = new DataView(ar.buffer, 1, endByte);
                            this._receiveData(view);
                        }
                        else
                            this.callError("end csafe frame not found");
                    }
                    else
                        this.callError("nothing read");
                }
            });
        }
        catch (error) {
            this.callError(error);
        }
    }
}
export class DriverNodeHid {
    requestDevics() {
        try {
            var result = [];
            var devices = nodehid.devices();
            devices.forEach((device) => {
                //add all concept 2 devices
                if (device.vendorId == CONCEPT2_VENDOR_ID) {
                    var deviceInfo = new DeviceNodeHid(device);
                    deviceInfo.serialNumber = device.serialNumber;
                    deviceInfo.productId = device.productId;
                    deviceInfo.vendorId = device.vendorId;
                    deviceInfo.productName = device.product;
                    result.push(deviceInfo);
                }
            });
        }
        catch (error) {
            return Promise.reject(error);
        }
        return Promise.resolve(result);
    }
}
//# sourceMappingURL=DriverNodeHid.js.map