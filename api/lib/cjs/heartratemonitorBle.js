"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HeartRateMonitorBle = void 0;
const ble = require("./ble/index.js");
const pubSub = require("./pubsub.js");
const bleCentral = require("./ble/DriverBleCentral.js");
const monitorBase_js_1 = require("./monitorBase.js");
class HeartRateMonitorBle extends monitorBase_js_1.MonitorBase {
    constructor() {
        super(...arguments);
        this._devices = [];
        this._heartRateDataEvent = new pubSub.Event();
        this._registeredGuids = {};
    }
    get driver() {
        return this._driver;
    }
    get heartRateDataEvent() {
        return this._heartRateDataEvent;
    }
    initialize() {
        super.initialize();
        this.initDriver();
    }
    checkInitDriver() {
        if (!this._driver)
            this.initDriver();
        if (!this._driver)
            throw "No suitable driver found";
    }
    initDriver() {
        if (bleCentral.available())
            this._driver = new bleCentral.DriverBleCentral([ble.HEART_RATE_DEVICE_SERVICE]);
        else if ((typeof bleat !== 'undefined') && bleat)
            this._driver = new ble.DriverBleat();
        else if ((typeof simpleBLE !== 'undefined') && simpleBLE)
            this._driver = new ble.DriverSimpleBLE();
        else if (ble.hasWebBlueTooth())
            this._driver = new ble.DriverWebBlueTooth(this, [ble.HEART_RATE_DEVICE_SERVICE], []);
        else
            this.handleError("No suitable blue tooth driver found to connect to the ergometer. You need to load bleat on native platforms and a browser with web blue tooth capability.");
    }
    disconnect() {
        if (this.connectionState >= monitorBase_js_1.MonitorConnectionState.deviceReady) {
            this.driver.disconnect();
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.deviceReady);
        }
    }
    get deviceInfo() {
        return this._deviceInfo;
    }
    currentDriverIsWebBlueTooth() {
        return this._driver instanceof ble.DriverWebBlueTooth;
    }
    /**
         *
         * @param device
         */
    removeDevice(device) {
        this._devices = this._devices.splice(this._devices.indexOf(device), 1);
    }
    /**
     *
     * @param device
     */
    addDevice(device) {
        var existing = this.findDevice(device.name);
        if (existing)
            this.removeDevice(existing);
        this._devices.push(device);
        //sort on hightest quality above
        this._devices.sort((device1, device2) => { return device2.quality - device1.quality; });
    }
    /**
     *
     * @param name
     * @returns {DeviceInfo}
     */
    findDevice(name) {
        var result = null;
        this._devices.forEach((device) => {
            if (device.name == name)
                result = device;
        });
        return result;
    }
    /**
     *
     */
    stopScan() {
        if (this.connectionState == monitorBase_js_1.MonitorConnectionState.scanning) {
            this.driver.stopScan();
        }
    }
    /**
     * Scan for device use the deviceFound to connect .
     * @param deviceFound
     */
    startScan(deviceFound, errorFn) {
        try {
            this.checkInitDriver();
            this._devices = [];
            // Save it for next time we use the this.
            //localStorage.setItem('deviceName', this._deviceName);
            // Call stop before you start, just in case something else is running.
            this.stopScan();
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.scanning);
            // Only report s once.
            //evothings.easyble.reportDeviceOnce(true);
            return this.driver.startScan((device) => {
                // Do not show un-named devices.
                /*var deviceName = device.advertisementData ?
                device.advertisementData.kCBAdvDataLocalName : null;
                */
                if (!device.name) {
                    return;
                }
                // Print "name : mac address" for every device found.
                this.debugInfo(device.name + ' : ' + device.address.toString().split(':').join(''));
                // If my device is found connect to it.
                //find any thing starting with PM and then a number a space and a serial number
                this.showInfo('Status: DeviceInfo found: ' + device.name);
                var deviceInfo = {
                    connected: false,
                    _internalDevice: device,
                    name: device.name,
                    address: device.address,
                    quality: 2 * (device.rssi + 100)
                };
                this.addDevice(deviceInfo);
                if (deviceFound && deviceFound(deviceInfo)) {
                    this.connectToDevice(deviceInfo.name);
                }
            }).then(() => {
                this.showInfo('Status: Scanning...');
            }).catch(this.getErrorHandlerFunc("Scan error", errorFn));
        }
        catch (e) {
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.inactive);
            this.getErrorHandlerFunc("Scan error", errorFn)(e);
            return Promise.reject(e);
        }
    }
    /**
     * connect to a specific device. This should be a PM5 device which is found by the startScan. You can
     * only call this function after startScan is called. Connection to a device will stop the scan.
     * @param deviceName
     */
    connectToDevice(deviceName) {
        this.showInfo('Status: Connecting...');
        this.stopScan();
        this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.connecting);
        var deviceInfo = this.findDevice(deviceName);
        if (!deviceInfo)
            throw `Device ${deviceName} not found`;
        this._deviceInfo = deviceInfo;
        return this.driver.connect(deviceInfo._internalDevice, () => {
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.deviceReady);
            this.showInfo('Disconnected');
        }).then(() => {
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.connected);
            this.showInfo('Status: Connected');
        }).then(() => {
            // Debug logging of all services, characteristics and descriptors
            // reported by the BLE board.
            this.deviceConnected();
        }).catch((errorCode) => {
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.deviceReady);
            this.handleError(errorCode);
        });
    }
    deviceConnected() {
        this.debugInfo("readServices success");
        this.debugInfo('Status: notifications are activated');
        //handle to the notification
        this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.servicesFound);
        //first enable all notifications and wait till they are active
        //and then set the connection state to ready           
        this.driver.enableNotification(ble.HEART_RATE_DEVICE_SERVICE, ble.HEART_RATE_MEASUREMENT, this.handleDataHeartRate.bind(this)).then(() => {
            //fix problem of notifications not completaly ready yet
            this.changeConnectionState(monitorBase_js_1.MonitorConnectionState.readyForCommunication);
        }).catch(this.handleError);
    }
    handleDataHeartRate(data) {
        var value = new DataView(data);
        let flags = value.getUint8(0);
        let rate16Bits = flags & 0x1;
        let result = {};
        let index = 1;
        if (rate16Bits) {
            result.heartRate = value.getUint16(index, /*littleEndian=*/ true);
            index += 2;
        }
        else {
            result.heartRate = value.getUint8(index);
            index += 1;
        }
        let contactDetected = flags & 0x2;
        let contactSensorPresent = flags & 0x4;
        if (contactSensorPresent) {
            result.contactDetected = !!contactDetected;
        }
        let energyPresent = flags & 0x8;
        if (energyPresent) {
            result.energyExpended = value.getUint16(index, /*littleEndian=*/ true);
            index += 2;
        }
        let rrIntervalPresent = flags & 0x10;
        if (rrIntervalPresent) {
            let rrIntervals = [];
            for (; index + 1 < value.byteLength; index += 2) {
                rrIntervals.push(value.getUint16(index, /*littleEndian=*/ true));
            }
            result.rrIntervals = rrIntervals;
        }
        this.heartRateDataEvent.pub(result);
    }
}
exports.HeartRateMonitorBle = HeartRateMonitorBle;
