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
__exportStar(require("./getAvgHeartRate.js"), exports);
__exportStar(require("./getEndingAvgHeartRate.js"), exports);
__exportStar(require("./getExtendedHeartRateMonitor.js"), exports);
__exportStar(require("./getHeartRate.js"), exports);
__exportStar(require("./getHeartRateMonitor.js"), exports);
__exportStar(require("./getHeartRateState.js"), exports);
__exportStar(require("./getHeartbeatData.js"), exports);
__exportStar(require("./getRestAvgHeartRate.js"), exports);
__exportStar(require("./setExtendedHeartRateMonitor.js"), exports);
