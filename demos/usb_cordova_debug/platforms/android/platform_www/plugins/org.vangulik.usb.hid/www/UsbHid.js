cordova.define("org.vangulik.usb.hid.UsbHid", function(require, exports, module) {
var cordova_usb_hid;
(function (cordova_usb_hid) {
    /** @internal */
    function buf2hex(buffer) {
        return Array.prototype.map.call(new Uint8Array(buffer), x => ('00' + x.toString(16)).slice(-2)).join('');
    }
    class UsbHidPlugin {
        enumerateDevices() {
            return new Promise((successCallback, errorCallback) => {
                cordova.exec(successCallback, errorCallback, 'UsbHid', 'enumerateDevices', []);
            });
        }
        requestPermission(device) {
            return new Promise((successCallback, errorCallback) => {
                cordova.exec(successCallback, errorCallback, 'UsbHid', 'requestPermission', [{ 'opts': device }]);
            });
        }
        open(opts) {
            if (!opts)
                opts = {};
            return new Promise((successCallback, errorCallback) => {
                cordova.exec(successCallback, errorCallback, 'UsbHid', 'open', [{ 'opts': opts }]);
            });
        }
        write(data, opts) {
            var writeOpts = opts;
            if (!writeOpts)
                writeOpts = {};
            writeOpts.data = buf2hex(data);
            return new Promise((successCallback, errorCallback) => {
                cordova.exec(successCallback, errorCallback, 'UsbHid', 'writeHex', [{ 'opts': writeOpts }]);
            });
        }
        writeRead(data, opts) {
            var writeOpts = opts;
            if (!writeOpts)
                writeOpts = {};
            writeOpts.data = buf2hex(data);
            return new Promise((successCallback, errorCallback) => {
                cordova.exec(successCallback, errorCallback, 'UsbHid', 'writeReadHex', [{ 'opts': writeOpts }]);
            });
        }
        close() {
            return new Promise((successCallback, errorCallback) => {
                cordova.exec(successCallback, errorCallback, 'UsbHid', 'close', []);
            });
        }
        registerReadCallback(readCallback) {
            return new Promise((successCallback, errorCallback) => {
                cordova.exec((value) => {
                    if (typeof value == "object" && value.registerReadCallback)
                        successCallback();
                    else
                        readCallback(value);
                }, errorCallback, 'UsbHid', 'registerReadCallback', []);
            });
        }
        getFeatureReport(opts) {
            return new Promise((successCallback, errorCallback) => {
                cordova.exec(successCallback, errorCallback, 'UsbHid', 'getFeatureReport', [{ 'opts': opts }]);
            });
        }
        setFeatureReport(data, opts) {
            var writeOpts = opts;
            if (!writeOpts)
                writeOpts = {};
            writeOpts.data = buf2hex(data);
            return new Promise((successCallback, errorCallback) => {
                cordova.exec(successCallback, errorCallback, 'UsbHid', 'setFeatureReport', [{ 'opts': writeOpts }]);
            });
        }
    }
    cordova_usb_hid.UsbHidPlugin = UsbHidPlugin;
})(cordova_usb_hid || (cordova_usb_hid = {}));
/** @internal */
var exec = require('cordova/exec');
/** @internal */
var usbhid = new cordova_usb_hid.UsbHidPlugin();
/** @internal */
module.exports = usbhid;

});
