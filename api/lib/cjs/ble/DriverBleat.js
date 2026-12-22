"use strict";
/**
 * Created by tijmen on 01-02-16.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.DriverBleat = void 0;
class DriverBleat {
    //simple wrapper for bleat characteristic functions
    getCharacteristic(serviceUid, characteristicUid) {
        var service = this._device.services[serviceUid];
        if (service) {
            var found = service.characteristics[characteristicUid];
            if (found)
                return found;
            else
                throw `characteristics ${characteristicUid} not found in service ${serviceUid}`;
        }
        else
            throw `service ${serviceUid} not found`;
    }
    connect(device, disconnectFn) {
        return new Promise((resolve, reject) => {
            try {
                var newDevice = device._internalDevice;
                newDevice.connect(() => {
                    this._device = newDevice;
                    resolve();
                }, disconnectFn, false, (e) => {
                    reject(e);
                });
            }
            catch (e) {
                reject(e);
            }
        });
    }
    disconnect() {
        if (this._device)
            this._device.disconnect();
    }
    startScan(foundFn) {
        return new Promise((resolve, reject) => {
            try {
                bleat.startScan((device) => {
                    foundFn({
                        address: device.address,
                        name: device.name,
                        rssi: device.adData.rssi,
                        _internalDevice: device
                    });
                }, reject);
                resolve();
            }
            catch (e) {
                reject(e);
            }
        });
    }
    stopScan() {
        return new Promise((resolve, reject) => {
            try {
                bleat.stopScan(reject);
                resolve();
            }
            catch (e) {
                reject(e);
            }
        });
    }
    writeCharacteristic(serviceUIID, characteristicUUID, data) {
        return new Promise((resolve, reject) => {
            try {
                var dataView = new DataView(data.buffer);
                this.getCharacteristic(serviceUIID, characteristicUUID).write(dataView, resolve, reject);
                resolve();
            }
            catch (e) {
                reject(e);
            }
        });
    }
    readCharacteristic(serviceUIID, characteristicUUID) {
        return new Promise((resolve, reject) => {
            try {
                this.getCharacteristic(serviceUIID, characteristicUUID).read((data) => { resolve(data.buffer); }, reject);
            }
            catch (e) {
                reject(e);
            }
        });
    }
    enableNotification(serviceUIID, characteristicUUID, receive) {
        return new Promise((resolve, reject) => {
            try {
                this.getCharacteristic(serviceUIID, characteristicUUID).enableNotify((data) => { receive(data.buffer); }, resolve, reject);
            }
            catch (e) {
                reject(e);
            }
        });
    }
    disableNotification(serviceUIID, characteristicUUID) {
        return new Promise((resolve, reject) => {
            try {
                this.getCharacteristic(serviceUIID, characteristicUUID).disableNotify(resolve, reject);
            }
            catch (e) {
                reject(e);
            }
        });
    }
}
exports.DriverBleat = DriverBleat;
