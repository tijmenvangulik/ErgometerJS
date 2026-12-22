"use strict";
/**
 * Created by tijmen on 17-07-16.
 */
/**
 * Created by tijmen on 01-02-16.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.DriverWebBlueTooth = void 0;
exports.hasWebBlueTooth = hasWebBlueTooth;
const utils = require("../utils.js");
const monitorBase_js_1 = require("../monitorBase.js");
function hasWebBlueTooth() {
    return (navigator && typeof navigator.bluetooth !== 'undefined');
}
class DriverWebBlueTooth {
    //should queue the read and writes, this may be the cause of the blocking issues, this is a work arround for the chrome web blue tooth problem
    //private _functionQueue : utils.FunctionQueue = new utils.FunctionQueue(1); //1 means one at a time
    constructor(_performanceMonitor, _scanServices, _scanOptionalServices) {
        this._performanceMonitor = _performanceMonitor;
        this._scanServices = _scanServices;
        this._scanOptionalServices = _scanOptionalServices;
        this._listenerMap = {};
        //needed to prevent early free of the characteristic
        this._listerCharacteristicMap = {};
    }
    //simple wrapper for bleat characteristic functions
    getCharacteristic(serviceUid, characteristicUid) {
        if (this._performanceMonitor.logLevel == monitorBase_js_1.LogLevel.trace)
            this._performanceMonitor.traceInfo(`getCharacteristic ${characteristicUid} `);
        return new Promise((resolve, reject) => {
            if (!this._server || !this._server.connected)
                reject("server not connected");
            else
                this._server.getPrimaryService(serviceUid)
                    .then((service) => {
                    return service.getCharacteristic(characteristicUid);
                })
                    .then(resolve, reject);
        });
    }
    onDisconnected(event) {
        if (this._performanceMonitor.logLevel == monitorBase_js_1.LogLevel.trace)
            this._performanceMonitor.traceInfo(`onDisconnected `);
        if (this._disconnectFn)
            this._disconnectFn();
        this.clearConnectionVars();
    }
    clearConnectionVars() {
        if (this._performanceMonitor.logLevel == monitorBase_js_1.LogLevel.trace)
            this._performanceMonitor.traceInfo(`clearConnectionVars `);
        if (this._device)
            this._device.removeEventListener('ongattserverdisconnected', this.onDisconnected);
        this._device = null;
        this._server = null;
        this._disconnectFn = null;
        this._listenerMap = {};
        this._listerCharacteristicMap = {};
    }
    connect(device, disconnectFn) {
        if (this._performanceMonitor.logLevel == monitorBase_js_1.LogLevel.trace)
            this._performanceMonitor.traceInfo(`connect `);
        return new Promise((resolve, reject) => {
            try {
                var newDevice = device._internalDevice;
                newDevice.addEventListener('gattserverdisconnected', this.onDisconnected.bind(this));
                newDevice.ongattserverdisconnected = this.onDisconnected.bind(this);
                newDevice.gatt.connect().then((server) => {
                    this._device = newDevice;
                    this._server = server;
                    this._disconnectFn = disconnectFn;
                    resolve();
                }, reject);
            }
            catch (e) {
                reject(e);
            }
        });
    }
    disconnect() {
        if (this._performanceMonitor.logLevel == monitorBase_js_1.LogLevel.trace)
            this._performanceMonitor.traceInfo(`disconnect `);
        if (this._server && this._server.connected)
            this._server.disconnect();
        else
            this.clearConnectionVars();
    }
    startScan(foundFn) {
        if (this._performanceMonitor.logLevel == monitorBase_js_1.LogLevel.trace)
            this._performanceMonitor.traceInfo(`startScan `);
        return new Promise((resolve, reject) => {
            try {
                navigator.bluetooth.requestDevice({
                    filters: [
                        { services: this._scanServices
                        }
                    ],
                    optionalServices: this._scanOptionalServices
                }).then(device => {
                    foundFn({
                        address: device.id,
                        name: device.name,
                        rssi: ((typeof device.adData !== 'undefined') && device.adData.rssi) ? device.adData.rssi : 0,
                        _internalDevice: device
                    });
                }).then(resolve, reject);
            }
            catch (e) {
                reject(e);
            }
        });
    }
    stopScan() {
        if (this._performanceMonitor.logLevel == monitorBase_js_1.LogLevel.trace)
            this._performanceMonitor.traceInfo(`stopScan `);
        if (typeof navigator.bluetooth.cancelRequest !== 'undefined')
            return navigator.bluetooth.cancelRequest();
        else
            return new Promise((resolve, reject) => {
                resolve();
            });
    }
    /*
    public writeCharacteristic(serviceUIID : string,characteristicUUID:string, data:ArrayBufferView) : Promise<void> {
      if (this._performanceMonitor.logLevel==LogLevel.trace)
        this._performanceMonitor.traceInfo(`writeCharacteristic ${characteristicUUID} : ${data} `);
  
      //run read and write one at a time , wait for the result and then call the next
      //this is a workaround for a problem of web blue tooth
      //not yet tested!
      return this._functionQueue.add(
          this.doWriteCharacteristic,
          this,serviceUIID,characteristicUUID,data);
    }
    */
    writeCharacteristic(serviceUIID, characteristicUUID, data) {
        if (this._performanceMonitor.logLevel == monitorBase_js_1.LogLevel.trace)
            this._performanceMonitor.traceInfo(`writeCharacteristic ${characteristicUUID} : ${data} `);
        if (!this._device || !this._device.gatt || !this._device.gatt.connected) {
            this.onDisconnected(null);
            return Promise.reject("Not connected");
        }
        return new Promise((resolve, reject) => {
            try {
                this.getCharacteristic(serviceUIID, characteristicUUID)
                    .then((characteristic) => {
                    return characteristic.writeValue(data.buffer);
                })
                    .then(resolve)
                    .catch(e => {
                    reject(e);
                    //when an write gives an error asume that we are disconnected
                    if (!this._device.gatt.connected)
                        this.onDisconnected(null);
                });
            }
            catch (e) {
                reject(e);
            }
        });
    }
    /*
    public readCharacteristic(serviceUIID : string,characteristicUUID:string) : Promise<ArrayBuffer> {
      if (this._performanceMonitor.logLevel==LogLevel.trace)
        this._performanceMonitor.traceInfo(`readCharacteristic ${characteristicUUID}  `);
  
      //run read and write one at a time , wait for the result and then call the next
      //this is a workaround for a problem of web blue tooth
      //not yet tested!
      return this._functionQueue.add(
          this.doReadCharacteristic,
          this,serviceUIID,characteristicUUID);
    }
    */
    readCharacteristic(serviceUIID, characteristicUUID) {
        if (this._performanceMonitor.logLevel == monitorBase_js_1.LogLevel.trace)
            this._performanceMonitor.traceInfo(`readCharacteristic ${characteristicUUID}  `);
        if (!this._device || !this._device.gatt || !this._device.gatt.connected) {
            this.onDisconnected(null);
            return Promise.reject("Not connected");
        }
        return new Promise((resolve, reject) => {
            try {
                this.getCharacteristic(serviceUIID, characteristicUUID)
                    .then((characteristic) => {
                    return characteristic.readValue();
                })
                    .then((data) => {
                    if (this._performanceMonitor.logLevel == monitorBase_js_1.LogLevel.trace)
                        this._performanceMonitor.traceInfo(`doReadCharacteristic ${characteristicUUID} : ${utils.typedArrayToHexString(data.buffer, true)} `);
                    resolve(data.buffer);
                })
                    .catch(e => {
                    reject(e);
                    //when an write gives an error asume that we are disconnected
                    if (!this._device.gatt.connected)
                        this.onDisconnected(null);
                });
                ;
            }
            catch (e) {
                reject(e);
            }
        });
    }
    onCharacteristicValueChanged(event) {
        if (this._performanceMonitor.logLevel == monitorBase_js_1.LogLevel.trace)
            this._performanceMonitor.traceInfo(`onCharacteristicValueChanged ${event.target.uuid} : ${utils.typedArrayToHexString(event.target.value.buffer, true)} `);
        try {
            if (!this._device.gatt.connected) {
                this.onDisconnected(null);
                throw "Not connected";
            }
            let func = this._listenerMap[event.target.uuid];
            if (func)
                func(event.target.value.buffer);
        }
        catch (e) {
            if (this._performanceMonitor)
                this._performanceMonitor.handleError(e.toString());
            else
                throw e;
        }
    }
    /*private onCharacteristicValueChanged(uuid,buffer) : Promise<void> {
      return new Promise<void>((resolve, reject) => {
        try {
          let func=this._listerMap[uuid];
          if (func) {
              func(buffer);
              resolve();
          }
          else throw "characteristics uuid "+uuid.toString()+" not found in map";
        }
        catch(e) {
          if (this._performanceMonitor)
            this._performanceMonitor.handleError(e.toString());
          reject(e);
        }
  
      });
    }
    
    private onCharacteristicValueChanged(event:webbluetooth.CharacteristicsValueChangedEvent) {
      if (this._performanceMonitor.logLevel==LogLevel.trace)
        this._performanceMonitor.traceInfo(`onCharacteristicValueChanged ${event.target.uuid} : ${utils.typedArrayToHexString(event.target.value.buffer)} `);
      //this may prevent hanging, just a test
        //process one at a time to prevent dead locks
      this._functionQueue.add(
            this.doOnCharacteristicValueChanged,this,event.target.uuid,event.target.value.buffer);
  
      return true;
    }
    */
    enableNotification(serviceUIID, characteristicUUID, receive) {
        if (this._performanceMonitor.logLevel == monitorBase_js_1.LogLevel.trace)
            this._performanceMonitor.traceInfo(`enableNotification ${characteristicUUID}  `);
        if (!this._device.gatt.connected) {
            this.onDisconnected(null);
            return Promise.reject("Not connected");
        }
        return new Promise((resolve, reject) => {
            try {
                this.getCharacteristic(serviceUIID, characteristicUUID)
                    .then((characteristic) => {
                    return characteristic.startNotifications().then(_ => {
                        this._listenerMap[characteristicUUID] = receive;
                        //bug fix: this prevents the chracteristic from being free-ed
                        this._listerCharacteristicMap[characteristicUUID] = characteristic;
                        characteristic.addEventListener('characteristicvaluechanged', this.onCharacteristicValueChanged.bind(this));
                        resolve();
                    }, reject);
                }).then(resolve, reject);
            }
            catch (e) {
                reject(e);
            }
        });
    }
    disableNotification(serviceUIID, characteristicUUID) {
        //only disable when receive is
        if (this._performanceMonitor.logLevel == monitorBase_js_1.LogLevel.trace)
            this._performanceMonitor.traceInfo(`disableNotification ${characteristicUUID}  `);
        return new Promise((resolve, reject) => {
            try {
                if (typeof this._listenerMap[characteristicUUID] !== 'undefined' && this._listenerMap[characteristicUUID]) {
                    this.getCharacteristic(serviceUIID, characteristicUUID)
                        .then((characteristic) => {
                        characteristic.stopNotifications().then(() => {
                            this._listenerMap[characteristic.uuid] = null;
                            this._listerCharacteristicMap[characteristic.uuid] = null;
                            characteristic.removeEventListener('characteristicvaluechanged', this.onCharacteristicValueChanged);
                            resolve();
                        }, reject);
                    });
                }
                else
                    resolve(); //just resolve nothing to do
            }
            catch (e) {
                reject(e);
            }
        });
    }
}
exports.DriverWebBlueTooth = DriverWebBlueTooth;
