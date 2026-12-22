"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DriverBleCentral = exports.NOTIFICATION_REGISTER_TIMEOUT = void 0;
exports.available = available;
function available() {
    return typeof ble !== 'undefined' && typeof ble.connectedPeripheralsWithServices == "function";
}
/** @internal how long enableNotification waits for the plugin to confirm the notification, then it goes on as before */
exports.NOTIFICATION_REGISTER_TIMEOUT = 2000;
class DriverBleCentral {
    connect(device, disconnectFn) {
        return new Promise((resolve, reject) => {
            ble.connect(device.address, (periferalData) => {
                this._device = periferalData;
                resolve();
            }, disconnectFn);
        });
    }
    constructor(_scanServices) {
        this._scanServices = _scanServices;
    }
    disconnect() {
        ble.disconnect(this._device.id);
    }
    startScan(foundFn, retry = true) {
        return new Promise((resolve, reject) => {
            //work around ios problem that ble is not yet active
            //when the start scan is called, so wait a bit when an error happens 
            //and then retry, give an error when it ble is not enabled
            ble.isEnabled(() => {
                ble.startScan(this._scanServices, (foundData) => {
                    if (foundFn)
                        foundFn({
                            address: foundData.id,
                            name: foundData.name,
                            rssi: foundData.rssi,
                            _internalDevice: foundData
                        });
                }, reject);
                resolve();
            }, (err) => {
                if (retry) {
                    setTimeout(() => {
                        this.startScan(foundFn, false).then(resolve).catch(reject);
                    }, 1000);
                }
                else
                    reject("Can not start scan, Bluetooth is not enabled. Please activate blue tooth.  (" + err + ")");
            });
        });
    }
    stopScan() {
        return ble.withPromises.stopScan();
    }
    writeCharacteristic(serviceUIID, characteristicUUID, data) {
        return ble.withPromises.write(this._device.id, serviceUIID, characteristicUUID, data.buffer);
    }
    readCharacteristic(serviceUIID, characteristicUUID) {
        return ble.withPromises.read(this._device.id, serviceUIID, characteristicUUID);
    }
    enableNotification(serviceUIID, characteristicUUID, receive) {
        //plugin 1.5.0 and later have a 6th parameter (options): with emitOnRegistered it tells when the notification is on
        if (ble.startNotification.length < 6) {
            //older plugins can not tell when the notification is on, so resolve directly (as it always did)
            return new Promise((resolve, reject) => {
                console.trace("enableNotification " + characteristicUUID);
                ble.startNotification(this._device.id, serviceUIID, characteristicUUID, receive, reject);
                //console.log("resolved enableNotification"+characteristicUUID);
                resolve();
            });
        }
        return new Promise((resolve, reject) => {
            console.trace("enableNotification " + characteristicUUID);
            var done = false;
            var finish = (error) => {
                if (done)
                    return;
                done = true;
                clearTimeout(timer);
                if (typeof error !== "undefined")
                    reject(error);
                else
                    resolve();
            };
            //when the plugin does not confirm in time, go on as before: resolve (an error after this is ignored)
            var timer = setTimeout(() => finish(), exports.NOTIFICATION_REGISTER_TIMEOUT);
            ble.startNotification(this._device.id, serviceUIID, characteristicUUID, (data) => {
                finish(); //registered, or data which also proves it
                if (data !== "registered")
                    receive(data);
            }, (error) => finish(typeof error === "undefined" ? "enableNotification failed for " + characteristicUUID : error), { emitOnRegistered: true });
        });
    }
    disableNotification(serviceUIID, characteristicUUID) {
        //console.trace("disableNotification "+characteristicUUID);
        return ble.withPromises.stopNotification(this._device.id, serviceUIID, characteristicUUID);
    }
}
exports.DriverBleCentral = DriverBleCentral;
