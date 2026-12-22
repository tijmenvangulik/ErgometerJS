"use strict";
/**
 * Created by tijmen on 03/04/2017.
 */
/**
 * Created by tijmen on 01-02-16.
 *
 * see simpleBLE.d.ts for the definitions of the simpleBLE
 * It assumes that there simple ble is already imported as a var named simpleBLE
 *
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.DriverSimpleBLE = void 0;
class DriverSimpleBLE {
    connect(device, disconnectFn) {
        return new Promise((resolve, reject) => {
            //  simpleBLE.connect("");
        });
    }
    disconnect() {
        simpleBLE.disconnect();
    }
    startScan(foundFn) {
        return new Promise((resolve, reject) => {
            //  simpleBLE.scan();
        });
    }
    stopScan() {
        return new Promise((resolve, reject) => {
        });
    }
    writeCharacteristic(serviceUIID, characteristicUUID, data) {
        return new Promise((resolve, reject) => {
        });
    }
    readCharacteristic(serviceUIID, characteristicUUID) {
        return new Promise((resolve, reject) => {
        });
    }
    enableNotification(serviceUIID, characteristicUUID, receive) {
        return new Promise((resolve, reject) => {
        });
    }
    disableNotification(serviceUIID, characteristicUUID) {
        return new Promise((resolve, reject) => {
        });
    }
}
exports.DriverSimpleBLE = DriverSimpleBLE;
