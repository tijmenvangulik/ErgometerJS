"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bleCentral = exports.usb = exports.ble = exports.csafe = exports.pubSub = exports.utils = void 0;
/**
 * Entry point of the library.
 *
 * Every "export * as name" is a namespace of the global version (ergometer.js): ergometer.csafe, ergometer.ble ...
 * When you add a namespace, also add it to NAMESPACES in api/scripts/buildGlobalTypes.js
 */
__exportStar(require("./typedefinitions.js"), exports);
__exportStar(require("./monitorBase.js"), exports);
__exportStar(require("./performancemonitorBase.js"), exports);
__exportStar(require("./performancemonitorUsb.js"), exports);
__exportStar(require("./performancemonitorBle.js"), exports);
__exportStar(require("./heartratemonitorBle.js"), exports);
exports.utils = require("./utils.js");
exports.pubSub = require("./pubsub.js");
exports.csafe = require("./csafe/index.js");
exports.ble = require("./ble/index.js");
exports.usb = require("./usb/index.js");
exports.bleCentral = require("./ble/DriverBleCentral.js");
